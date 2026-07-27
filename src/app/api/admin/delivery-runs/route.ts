import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

import { cookies } from "next/headers";

export async function GET(request: Request) {
  const isMock = cookies().get("mock_session")?.value === "true" && process.env.NODE_ENV === "development";

  if (isMock) {
    const isRun1Optimized = cookies().get("mock_optimized_run_run-1")?.value === "true";

    return NextResponse.json([
      {
        id: "run-1",
        run_date: new Date().toISOString().split("T")[0],
        zone: "nellore",
        slot: "morning",
        status: isRun1Optimized ? "assigned" : "pending",
        partner_id: "partner-1",
        total_stops: isRun1Optimized ? 4 : 0,
        total_distance_km: isRun1Optimized ? 3.42 : null,
        estimated_duration_min: isRun1Optimized ? 15 : null,
        optimized_route: isRun1Optimized
          ? JSON.stringify([
              { orderId: "order-1", lat: 14.4450, lng: 79.9880, address: "Flat 302, Green Meadows, Nellore (Stop A)" },
              { orderId: "order-4", lat: 14.4480, lng: 79.9860, address: "Flat 202, Mini Bypass Road, Nellore (Stop C)" },
              { orderId: "order-3", lat: 14.4390, lng: 79.9820, address: "Flat 101, FarmHour Heights, Nellore (Stop B)" },
              { orderId: "order-5", lat: 14.4320, lng: 79.9750, address: "Door 3-12, Dargamitta, Nellore (Stop D)" }
            ])
          : null,
        delivery_partners: {
          partner_name: "Kiran Dev",
          phone: "9988776655"
        }
      },
      {
        id: "run-2",
        run_date: new Date().toISOString().split("T")[0],
        zone: "kavali",
        slot: "morning",
        status: "completed",
        partner_id: "partner-2",
        total_stops: 1,
        total_distance_km: 1.2,
        estimated_duration_min: 8,
        optimized_route: JSON.stringify([
          { orderId: "order-2", lat: 14.9120, lng: 79.9940, address: "Door No 4-22, Kavali bypass, Kavali" }
        ]),
        delivery_partners: {
          partner_name: "Srinivas Rao",
          phone: "8877665544"
        }
      }
    ]);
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

  const { searchParams } = new URL(request.url);
  const run_date = searchParams.get("date");
  const zone = searchParams.get("zone");

  const adminSupabase = createAdminClient();
  let query = adminSupabase
    .from("delivery_runs")
    .select("*, delivery_partners(partner_name, phone)");

  if (run_date) {
    query = query.eq("run_date", run_date);
  }
  if (zone) {
    query = query.eq("zone", zone);
  }

  query = query.order("created_at", { ascending: false });

  const { data: runs, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(runs);
}

export async function POST(request: Request) {
  const isMock = cookies().get("mock_session")?.value === "true" && process.env.NODE_ENV === "development";

  if (isMock) {
    const body = await request.json();
    return NextResponse.json({
      id: "run-3",
      run_date: body.run_date || new Date().toISOString().split("T")[0],
      zone: body.zone || "nellore",
      slot: body.slot || "morning",
      partner_id: body.partner_id || null,
      status: "pending"
    });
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
    const { run_date, zone, slot, partner_id } = body;

    const adminSupabase = createAdminClient();
    const { data: run, error } = await adminSupabase
      .from("delivery_runs")
      .insert({
        run_date: run_date || new Date().toISOString().split("T")[0],
        zone: zone || "nellore",
        slot: slot || "morning",
        partner_id: partner_id || null,
        status: "pending",
      } as any)
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(run);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
