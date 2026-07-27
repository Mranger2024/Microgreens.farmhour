import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  const supabase = createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { status, delivery_days, preferred_slot } = body;

    // Validate update parameters
    const updateData: any = {};
    
    if (status) {
      if (!["active", "paused", "cancelled"].includes(status)) {
        return NextResponse.json({ error: "Invalid status state transition" }, { status: 400 });
      }
      updateData.status = status;
    }

    if (delivery_days) {
      if (!Array.isArray(delivery_days) || delivery_days.length === 0) {
        return NextResponse.json({ error: "delivery_days must be a non-empty array" }, { status: 400 });
      }
      updateData.delivery_days = delivery_days;
    }

    if (preferred_slot) {
      if (!["morning", "evening"].includes(preferred_slot)) {
        return NextResponse.json({ error: "Invalid preferred slot name" }, { status: 400 });
      }
      updateData.preferred_slot = preferred_slot;
    }

    const { data: sub, error } = await supabase
      .from("subscriptions")
      .update(updateData)
      .eq("id", params.id)
      .eq("customer_id", user.id)
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(sub);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
