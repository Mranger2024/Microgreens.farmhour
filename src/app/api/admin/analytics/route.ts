import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

import { cookies } from "next/headers";

export async function GET() {
  const isMock = cookies().get("mock_session")?.value === "true" && process.env.NODE_ENV === "development";

  if (isMock) {
    return NextResponse.json({
      revenue: 45320,
      orders: {
        pending: 3,
        confirmed: 5,
        preparing: 4,
        assigned: 2,
        out_for_delivery: 2,
        delivered: 28,
        cancelled: 1,
      },
      total_orders: 45,
      active_subscriptions: 12,
      partners: {
        total: 4,
        active: 3,
        available: 2,
      },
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

  const adminSupabase = createAdminClient();

  // 1. Fetch total sales from paid orders
  const { data: salesData, error: salesErr } = await (adminSupabase
    .from("orders")
    .select("total_paise")
    .eq("payment_status", "paid") as any);

  if (salesErr) {
    return NextResponse.json({ error: salesErr.message }, { status: 500 });
  }

  const totalSalesPaise = salesData?.reduce((sum: number, o: any) => sum + o.total_paise, 0) || 0;
  const totalSalesInr = totalSalesPaise / 100;

  // 2. Fetch order counts by status
  const { data: statusData, error: statusErr } = await (adminSupabase
    .from("orders")
    .select("status") as any);

  if (statusErr) {
    return NextResponse.json({ error: statusErr.message }, { status: 500 });
  }

  const orderCounts: any = {
    pending: 0,
    confirmed: 0,
    preparing: 0,
    assigned: 0,
    out_for_delivery: 0,
    delivered: 0,
    cancelled: 0,
  };

  (statusData as any[])?.forEach((o: any) => {
    if (orderCounts[o.status] !== undefined) {
      orderCounts[o.status]++;
    }
  });

  // 3. Fetch active subscriptions count
  const { count: activeSubs, error: subsErr } = await adminSupabase
    .from("subscriptions")
    .select("*", { count: "exact", head: true })
    .eq("status", "active");

  if (subsErr) {
    return NextResponse.json({ error: subsErr.message }, { status: 500 });
  }

  // 4. Fetch delivery partners availability
  const { data: partnersData, error: partnersErr } = await (adminSupabase
    .from("delivery_partners")
    .select("is_active, is_available") as any);

  if (partnersErr) {
    return NextResponse.json({ error: partnersErr.message }, { status: 500 });
  }

  const partnersStats = {
    total: partnersData?.length || 0,
    active: (partnersData as any[])?.filter((p: any) => p.is_active).length || 0,
    available: (partnersData as any[])?.filter((p: any) => p.is_active && p.is_available).length || 0,
  };

  return NextResponse.json({
    revenue: totalSalesInr,
    orders: orderCounts,
    total_orders: statusData?.length || 0,
    active_subscriptions: activeSubs || 0,
    partners: partnersStats,
  });
}
