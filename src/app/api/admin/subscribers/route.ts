import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  const isMock = cookies().get("mock_session")?.value === "true" && process.env.NODE_ENV === "development";

  if (isMock) {
    return NextResponse.json([
      {
        id: "suber-1",
        name: "Ramesh Kumar",
        phone: "9876543210",
        email: "ramesh.kumar@gmail.com",
        address: "Flat 302, Green Meadows, Bypass Road, Nellore - 524003",
        plan_name: "FarmHour Essential Pack",
        price_paise: 99900,
        preferred_days: ["tuesday", "friday"],
        preferred_slot: "morning",
        deliveries_completed: 6,
        deliveries_left: 2,
        next_delivery: "2026-06-30",
        customization_notes: "Prefers extra spicy Radish microgreens. Leave at the front gate if call is unanswered.",
        status: "active",
        created_at: "2026-05-15T08:30:00Z"
      },
      {
        id: "suber-2",
        name: "Sita Reddy",
        phone: "8765432109",
        email: "sita.reddy@yahoo.com",
        address: "Door No 4-22, GNT Road, Kavali - 524201",
        plan_name: "FarmHour Premium Pack",
        price_paise: 189900,
        preferred_days: ["monday", "wednesday", "friday"],
        preferred_slot: "evening",
        deliveries_completed: 2,
        deliveries_left: 10,
        next_delivery: "2026-06-29",
        customization_notes: "Rotates weekly between Broccoli and Mustard microgreens. Deliver after 6:30 PM only.",
        status: "active",
        created_at: "2026-06-10T11:45:00Z"
      },
      {
        id: "suber-3",
        name: "John Doe",
        phone: "9988776655",
        email: "john.doe@outlook.com",
        address: "Flat 101, FarmHour Heights, Mini Bypass Road, Nellore - 524003",
        plan_name: "FarmHour Essential Pack",
        price_paise: 99900,
        preferred_days: ["tuesday", "friday"],
        preferred_slot: "morning",
        deliveries_completed: 8,
        deliveries_left: 0,
        next_delivery: "Completed / Needs Renewal",
        customization_notes: "Wants purely Broccoli microgreens. Call before arriving.",
        status: "needs_renewal",
        created_at: "2026-04-20T09:00:00Z"
      },
      {
        id: "suber-4",
        name: "Amit Sharma",
        phone: "7766554433",
        email: "amit.sharma@hotmail.com",
        address: "Flat 202, Mini Bypass Road, Nellore - 524003",
        plan_name: "FarmHour Micro-Chef Special",
        price_paise: 149900,
        preferred_days: ["thursday", "sunday"],
        preferred_slot: "morning",
        deliveries_completed: 0,
        deliveries_left: 8,
        next_delivery: "2026-07-02",
        customization_notes: "Chef order: wants organic cert badge on packaging. Leave in cooler bag on porch.",
        status: "active",
        created_at: "2026-06-27T14:20:00Z"
      }
    ]);
  }

  try {
    const adminSupabase = createAdminClient();

    // Query active subscriptions and join with profile information
    const { data: subscriptions, error } = await (adminSupabase
      .from("subscriptions")
      .select(`
        id,
        plan_id,
        plan_name,
        price_paise,
        deliveries_per_month,
        status,
        next_billing_date,
        delivery_days,
        preferred_slot,
        deliveries_remaining,
        created_at,
        profiles!inner (
          id,
          full_name,
          phone,
          email
        )
      `)
      .order("created_at", { ascending: false }) as any);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Map database result schema to subscribers list schema
    const subscribers = subscriptions.map((sub: any) => {
      const completed = sub.deliveries_per_month - sub.deliveries_remaining;
      return {
        id: sub.id,
        name: sub.profiles?.full_name || "Unknown Customer",
        phone: sub.profiles?.phone || "No Phone",
        email: sub.profiles?.email || "No Email",
        address: sub.profiles?.delivery_address || "No Address Added",
        plan_name: sub.plan_name,
        price_paise: sub.price_paise,
        preferred_days: sub.delivery_days,
        preferred_slot: sub.preferred_slot,
        deliveries_completed: completed >= 0 ? completed : 0,
        deliveries_left: sub.deliveries_remaining,
        next_delivery: sub.status === "active" ? sub.next_billing_date : "Paused",
        customization_notes: "Default plan setup", // Customizations can be added via metadata in future
        status: sub.status,
        created_at: sub.created_at
      };
    });

    return NextResponse.json(subscribers);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
