import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

import { cookies } from "next/headers";

export async function GET() {
  const isMock = cookies().get("mock_session")?.value === "true" && process.env.NODE_ENV === "development";

  if (isMock) {
    return NextResponse.json([
      {
        id: "sub-1",
        plan_name: "FarmHour Essential Pack",
        price_paise: 99900,
        deliveries_per_month: 8,
        status: "active",
        next_billing_date: "2026-07-28",
        delivery_days: ["tuesday", "friday"],
        preferred_slot: "morning",
        deliveries_remaining: 6,
        total_deliveries_made: 2,
        created_at: "2026-06-28T00:00:00.000Z"
      },
      {
        id: "sub-2",
        plan_name: "FarmHour Premium Pack",
        price_paise: 189900,
        deliveries_per_month: 12,
        status: "active",
        next_billing_date: "2026-07-25",
        delivery_days: ["monday", "wednesday", "friday"],
        preferred_slot: "evening",
        deliveries_remaining: 10,
        total_deliveries_made: 2,
        created_at: "2026-06-25T00:00:00.000Z"
      },
      {
        id: "sub-3",
        plan_name: "FarmHour Micro-Chef Special",
        price_paise: 149900,
        deliveries_per_month: 8,
        status: "active",
        next_billing_date: "2026-07-27",
        delivery_days: ["thursday", "sunday"],
        preferred_slot: "morning",
        deliveries_remaining: 8,
        total_deliveries_made: 0,
        created_at: "2026-06-27T00:00:00.000Z"
      }
    ]);
  }

  const supabase = createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: subs, error } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("customer_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(subs);
}

export async function POST(request: Request) {
  const supabase = createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const {
      plan_id, // 'farmhour-essential' | 'farmhour-premium'
      plan_name,
      price, // in rupees e.g., 999
      deliveries_per_month,
      delivery_days, // array e.g., ['tuesday', 'friday']
      preferred_slot, // 'morning' | 'evening'
      razorpay_subscription_id,
    } = body;

    const price_paise = price * 100;
    
    // Set billing cycle dates (starting today, ending 30 days from now)
    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(startDate.getDate() + 30);

    const { data: sub, error } = await (supabase
      .from("subscriptions")
      .insert({
        customer_id: user.id,
        plan_id,
        plan_name,
        price_paise,
        deliveries_per_month,
        status: "active", // active on COD or when payment callback verifies it
        current_period_start: startDate.toISOString().split("T")[0],
        current_period_end: endDate.toISOString().split("T")[0],
        next_billing_date: endDate.toISOString().split("T")[0],
        delivery_days: delivery_days || ["tuesday", "friday"],
        preferred_slot: preferred_slot || "morning",
        deliveries_remaining: deliveries_per_month,
        razorpay_subscription_id: razorpay_subscription_id || null,
      } as any)
      .select("*")
      .single() as any);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(sub);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
