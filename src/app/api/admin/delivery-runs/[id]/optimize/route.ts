import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getOptimizedRoute } from "@/lib/routeOptimizer";

import { cookies } from "next/headers";

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  const isMock = cookies().get("mock_session")?.value === "true" && process.env.NODE_ENV === "development";

  if (isMock) {
    const mockStops = [
      { orderId: "order-1", lat: 14.4450, lng: 79.9880, address: "Flat 302, Green Meadows, Nellore (Stop A)" },
      { orderId: "order-3", lat: 14.4390, lng: 79.9820, address: "Flat 101, FarmHour Heights, Nellore (Stop B)" },
      { orderId: "order-4", lat: 14.4480, lng: 79.9860, address: "Flat 202, Mini Bypass Road, Nellore (Stop C)" },
      { orderId: "order-5", lat: 14.4320, lng: 79.9750, address: "Door 3-12, Dargamitta, Nellore (Stop D)" }
    ];

    const { orderedStops, totalDistanceKm, estimatedMinutes } = getOptimizedRoute(mockStops);

    const response = NextResponse.json({
      message: "Route optimization completed successfully",
      delivery_run: {
        id: params.id,
        run_date: new Date().toISOString().split("T")[0],
        zone: "nellore",
        slot: "morning",
        status: "assigned",
        partner_id: "partner-1",
        total_stops: orderedStops.length,
        total_distance_km: parseFloat(totalDistanceKm.toFixed(2)),
        estimated_duration_min: Math.round(estimatedMinutes),
        optimized_route: JSON.stringify(orderedStops)
      },
      stops_count: orderedStops.length,
    });

    response.cookies.set("mock_optimized_run_" + params.id, "true", { path: "/" });
    return response;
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

  if (!profile || profile.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const adminSupabase = createAdminClient();

  // 1. Fetch the target delivery run
  const { data: run, error: runError } = await adminSupabase
    .from("delivery_runs")
    .select("*")
    .eq("id", params.id)
    .single();

  if (runError || !run) {
    return NextResponse.json({ error: "Delivery run not found" }, { status: 404 });
  }

  // 2. Fetch all orders scheduled for today in this zone and slot that are either confirmed or already assigned
  const { data: orders, error: ordersError } = await adminSupabase
    .from("orders")
    .select("id, delivery_address, delivery_lat, delivery_lng, status")
    .eq("delivery_zone", run.zone)
    .eq("scheduled_delivery_slot", run.slot)
    .eq("scheduled_delivery_date", run.run_date)
    .in("status", ["confirmed", "preparing", "assigned"]);

  if (ordersError) {
    return NextResponse.json({ error: ordersError.message }, { status: 500 });
  }

  if (!orders || orders.length === 0) {
    return NextResponse.json({ error: "No orders found to optimize for this run schedule" }, { status: 400 });
  }

  // 3. Map orders to stops (filter out any that are missing lat/lng to prevent script crash)
  const stops = orders
    .filter(o => o.delivery_lat !== null && o.delivery_lng !== null)
    .map(o => ({
      orderId: o.id,
      lat: o.delivery_lat!,
      lng: o.delivery_lng!,
      address: o.delivery_address || "",
    }));

  if (stops.length === 0) {
    return NextResponse.json({ error: "All eligible orders are missing GPS coordinates for routing" }, { status: 400 });
  }

  // 4. Run TSP route optimizer
  const { orderedStops, totalDistanceKm, estimatedMinutes } = getOptimizedRoute(stops);

  // 5. Update individual order records with their sequence index and status
  for (let idx = 0; idx < orderedStops.length; idx++) {
    const stop = orderedStops[idx];
    const { error: orderUpdateErr } = await adminSupabase
      .from("orders")
      .update({
        delivery_run_id: run.id,
        sequence_in_run: idx + 1, // 1-indexed stop number
        status: "assigned",
        assigned_partner_id: run.partner_id,
      })
      .eq("id", stop.orderId);

    if (orderUpdateErr) {
      console.error(`Failed to assign order ${stop.orderId} in run:`, orderUpdateErr.message);
    }
  }

  // 6. Update delivery run with metrics and optimized route sequence
  const { data: updatedRun, error: updateRunErr } = await adminSupabase
    .from("delivery_runs")
    .update({
      total_stops: orderedStops.length,
      total_distance_km: totalDistanceKm,
      estimated_duration_min: estimatedMinutes,
      optimized_route: JSON.stringify(orderedStops),
      status: run.partner_id ? "assigned" : "pending",
    })
    .eq("id", run.id)
    .select("*")
    .single();

  if (updateRunErr) {
    return NextResponse.json({ error: updateRunErr.message }, { status: 500 });
  }

  return NextResponse.json({
    message: "Route optimization completed successfully",
    delivery_run: updatedRun,
    stops_count: orderedStops.length,
  });
}
