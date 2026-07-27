import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

import { cookies } from "next/headers";

export async function GET() {
  const isMock = cookies().get("mock_session")?.value === "true" && process.env.NODE_ENV === "development";

  if (isMock) {
    return NextResponse.json([
      {
        id: "partner-1",
        partner_name: "Kiran Dev",
        phone: "9988776655",
        vehicle_type: "bike",
        zone: "nellore",
        max_deliveries: 20,
        is_active: true,
        is_available: true,
        total_deliveries: 48
      },
      {
        id: "partner-2",
        partner_name: "Srinivas Rao",
        phone: "8877665544",
        vehicle_type: "scooter",
        zone: "kavali",
        max_deliveries: 15,
        is_active: true,
        is_available: true,
        total_deliveries: 32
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

  const adminSupabase = createAdminClient();
  const { data: partners, error } = await adminSupabase
    .from("delivery_partners")
    .select("*")
    .order("partner_name", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(partners);
}

export async function POST(request: Request) {
  const isMock = cookies().get("mock_session")?.value === "true" && process.env.NODE_ENV === "development";

  if (isMock) {
    const body = await request.json();
    return NextResponse.json({ id: "mock-partner-id", ...body });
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
    const { partner_name, phone, vehicle_type, zone, max_deliveries, profile_id } = body;

    const adminSupabase = createAdminClient();
    
    // Check if profile exists and update its role to delivery_partner if present
    if (profile_id) {
      await adminSupabase
        .from("profiles")
        .update({ role: "delivery_partner" })
        .eq("id", profile_id);
    }

    const { data: partner, error } = await adminSupabase
      .from("delivery_partners")
      .insert({
        partner_name,
        phone,
        vehicle_type: vehicle_type || "bike",
        zone: zone || "nellore",
        max_deliveries: max_deliveries || 20,
        profile_id: profile_id || null,
        is_active: true,
        is_available: true,
      })
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(partner);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  const isMock = cookies().get("mock_session")?.value === "true" && process.env.NODE_ENV === "development";

  if (isMock) {
    const body = await request.json();
    return NextResponse.json({ success: true, ...body });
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
    const { id, partner_name, phone, vehicle_type, zone, max_deliveries, is_active, is_available } = body;

    const updateData: any = {};
    if (partner_name) updateData.partner_name = partner_name;
    if (phone) updateData.phone = phone;
    if (vehicle_type) updateData.vehicle_type = vehicle_type;
    if (zone) updateData.zone = zone;
    if (max_deliveries !== undefined) updateData.max_deliveries = max_deliveries;
    if (is_active !== undefined) updateData.is_active = is_active;
    if (is_available !== undefined) updateData.is_available = is_available;

    const adminSupabase = createAdminClient();
    const { data: partner, error } = await adminSupabase
      .from("delivery_partners")
      .update(updateData)
      .eq("id", id)
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(partner);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
