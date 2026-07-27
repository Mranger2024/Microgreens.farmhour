import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

import { cookies } from "next/headers";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const isMock = cookies().get("mock_session")?.value === "true" && process.env.NODE_ENV === "development";

  if (isMock) {
    return NextResponse.json({
      run: {
        id: params.id,
        run_date: new Date().toISOString().split("T")[0],
        zone: "nellore",
        slot: "morning",
        status: "assigned",
        partner_id: "partner-1"
      },
      orders: [
        {
          id: "order-1",
          order_number: "FH-2026-0001",
          status: "assigned",
          total_paise: 44700,
          delivery_name: "Ramesh Kumar",
          delivery_phone: "9876543210",
          delivery_address: "Flat 302, Green Meadows, Nellore (Stop A)",
          delivery_zone: "nellore",
          delivery_lat: 14.4450,
          delivery_lng: 79.9880,
          payment_method: "cod",
          payment_status: "pending",
          special_instructions: "Prefers extra spicy Radish microgreens. Leave at the front gate if call is unanswered.",
          sequence_in_run: 1,
          order_items: [
            { id: "item-1", product_name: "Broccoli Microgreens", quantity: 2 },
            { id: "item-2", product_name: "Radish Microgreens", quantity: 1 }
          ]
        },
        {
          id: "order-4",
          order_number: "FH-2026-0004",
          status: "assigned",
          total_paise: 29800,
          delivery_name: "Amit Sharma",
          delivery_phone: "7766554433",
          delivery_address: "Flat 202, Mini Bypass Road, Nellore (Stop C)",
          delivery_zone: "nellore",
          delivery_lat: 14.4480,
          delivery_lng: 79.9860,
          payment_method: "cod",
          payment_status: "pending",
          special_instructions: "Chef order: wants organic cert badge on packaging. Leave in cooler bag on porch.",
          sequence_in_run: 2,
          order_items: [
            { id: "item-5", product_name: "Radish Microgreens", quantity: 2 }
          ]
        },
        {
          id: "order-3",
          order_number: "FH-2026-0003",
          status: "assigned",
          total_paise: 14900,
          delivery_name: "John Doe",
          delivery_phone: "9988776655",
          delivery_address: "Flat 101, FarmHour Heights, Nellore (Stop B)",
          delivery_zone: "nellore",
          delivery_lat: 14.4390,
          delivery_lng: 79.9820,
          payment_method: "cod",
          payment_status: "pending",
          special_instructions: "Wants purely Broccoli microgreens. Call before arriving.",
          sequence_in_run: 3,
          order_items: [
            { id: "item-4", product_name: "Broccoli Microgreens", quantity: 1 }
          ]
        },
        {
          id: "order-5",
          order_number: "FH-2026-0005",
          status: "assigned",
          total_paise: 14900,
          delivery_name: "Lakshmi Prasad",
          delivery_phone: "6655443322",
          delivery_address: "Door 3-12, Dargamitta, Nellore (Stop D)",
          delivery_zone: "nellore",
          delivery_lat: 14.4320,
          delivery_lng: 79.9750,
          payment_method: "cod",
          payment_status: "pending",
          special_instructions: "Deliver to back door.",
          sequence_in_run: 4,
          order_items: [
            { id: "item-6", product_name: "Broccoli Microgreens", quantity: 1 }
          ]
        }
      ]
    });
  }

  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Check roles: admin or delivery_partner
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!profile || ((profile as any).role !== "delivery_partner" && (profile as any).role !== "admin")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const adminSupabase = createAdminClient();

  // Fetch the run
  const { data: run, error: runError } = await (adminSupabase
    .from("delivery_runs")
    .select("*")
    .eq("id", params.id)
    .single() as any);

  if (runError || !run) {
    return NextResponse.json({ error: "Delivery run not found" }, { status: 404 });
  }

  // If role is delivery_partner, ensure they are the assigned rider
  if ((profile as any).role === "delivery_partner") {
    const { data: partner } = await (adminSupabase
      .from("delivery_partners")
      .select("id")
      .eq("profile_id", user.id)
      .single() as any);

    if (!partner || (run as any).partner_id !== (partner as any).id) {
      return NextResponse.json({ error: "Unauthorized access to this run schedule" }, { status: 403 });
    }
  }

  // Fetch detailed orders in this run, sorted by sequence index
  const { data: orders, error: ordersError } = await adminSupabase
    .from("orders")
    .select("*, order_items(*)")
    .eq("delivery_run_id", (run as any).id)
    .order("sequence_in_run", { ascending: true });

  if (ordersError) {
    return NextResponse.json({ error: ordersError.message }, { status: 500 });
  }

  return NextResponse.json({
    run,
    orders,
  });
}
