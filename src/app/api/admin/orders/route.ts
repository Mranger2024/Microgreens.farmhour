import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

import { cookies } from "next/headers";

export async function GET(request: Request) {
  const isMock = cookies().get("mock_session")?.value === "true" && process.env.NODE_ENV === "development";

  if (isMock) {
    return NextResponse.json([
      {
        id: "order-1",
        order_number: "FH-2026-0001",
        status: "pending",
        total_paise: 44700,
        created_at: new Date().toISOString(),
        delivery_name: "Ramesh Kumar",
        delivery_phone: "9876543210",
        delivery_address: "Flat 302, Green Meadows, Nellore",
        delivery_zone: "nellore",
        delivery_lat: 14.4450,
        delivery_lng: 79.9880,
        payment_method: "cod",
        payment_status: "pending",
        assigned_partner_id: null,
        order_items: [
          {
            id: "item-1",
            product_name: "Broccoli Microgreens",
            quantity: 2,
            total_price_paise: 29800
          },
          {
            id: "item-2",
            product_name: "Radish Microgreens",
            quantity: 1,
            total_price_paise: 14900
          }
        ]
      },
      {
        id: "order-2",
        order_number: "FH-2026-0002",
        status: "confirmed",
        total_paise: 29800,
        created_at: new Date().toISOString(),
        delivery_name: "Sita Reddy",
        delivery_phone: "8765432109",
        delivery_address: "Door No 4-22, Kavali bypass, Kavali",
        delivery_zone: "kavali",
        delivery_lat: 14.9120,
        delivery_lng: 79.9940,
        payment_method: "cod",
        payment_status: "pending",
        assigned_partner_id: "partner-2",
        order_items: [
          {
            id: "item-3",
            product_name: "Sunflower Microgreens",
            quantity: 2,
            total_price_paise: 29800
          }
        ]
      },
      {
        id: "order-3",
        order_number: "FH-2026-0003",
        status: "confirmed",
        total_paise: 14900,
        created_at: new Date().toISOString(),
        delivery_name: "John Doe",
        delivery_phone: "9988776655",
        delivery_address: "Flat 101, FarmHour Heights, Nellore",
        delivery_zone: "nellore",
        delivery_lat: 14.4390,
        delivery_lng: 79.9820,
        payment_method: "cod",
        payment_status: "pending",
        assigned_partner_id: null,
        order_items: [
          {
            id: "item-4",
            product_name: "Broccoli Microgreens",
            quantity: 1,
            total_price_paise: 14900
          }
        ]
      },
      {
        id: "order-4",
        order_number: "FH-2026-0004",
        status: "confirmed",
        total_paise: 29800,
        created_at: new Date().toISOString(),
        delivery_name: "Amit Sharma",
        delivery_phone: "7766554433",
        delivery_address: "Flat 202, Mini Bypass Road, Nellore",
        delivery_zone: "nellore",
        delivery_lat: 14.4480,
        delivery_lng: 79.9860,
        payment_method: "cod",
        payment_status: "pending",
        assigned_partner_id: null,
        order_items: [
          {
            id: "item-5",
            product_name: "Radish Microgreens",
            quantity: 2,
            total_price_paise: 29800
          }
        ]
      },
      {
        id: "order-5",
        order_number: "FH-2026-0005",
        status: "confirmed",
        total_paise: 14900,
        created_at: new Date().toISOString(),
        delivery_name: "Lakshmi Prasad",
        delivery_phone: "6655443322",
        delivery_address: "Door 3-12, Dargamitta, Nellore",
        delivery_zone: "nellore",
        delivery_lat: 14.4320,
        delivery_lng: 79.9750,
        payment_method: "cod",
        payment_status: "pending",
        assigned_partner_id: null,
        order_items: [
          {
            id: "item-6",
            product_name: "Broccoli Microgreens",
            quantity: 1,
            total_price_paise: 14900
          }
        ]
      }
    ]);
  }

  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Check admin role
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!profile || (profile as any).role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const zone = searchParams.get("zone");

  const adminSupabase = createAdminClient();
  let query = adminSupabase
    .from("orders")
    .select("*, order_items(*), profiles(full_name, phone)");

  if (status) {
    query = query.eq("status", status);
  }
  if (zone) {
    query = query.eq("delivery_zone", zone);
  }

  // Order by latest
  query = query.order("created_at", { ascending: false });

  const { data: orders, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(orders);
}

export async function PATCH(request: Request) {
  const isMock = cookies().get("mock_session")?.value === "true" && process.env.NODE_ENV === "development";

  if (isMock) {
    try {
      const body = await request.json();
      return NextResponse.json({ success: true, ...body });
    } catch {
      return NextResponse.json({ success: true });
    }
  }

  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!profile || (profile as any).role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const body = await request.json();
    const { order_id, status, assigned_partner_id } = body;

    const updateData: any = {};
    if (status) updateData.status = status;
    if (assigned_partner_id !== undefined) updateData.assigned_partner_id = assigned_partner_id;

    if (status === "delivered") {
      updateData.delivered_at = new Date().toISOString();
      updateData.payment_status = "paid"; // cash collected or online settled
    }

    const adminSupabase = createAdminClient();
    const { data: order, error } = await adminSupabase
      .from("orders")
      .update(updateData)
      .eq("id", order_id)
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(order);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
