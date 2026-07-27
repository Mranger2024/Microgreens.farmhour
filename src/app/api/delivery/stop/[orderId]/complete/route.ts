import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(
  request: Request,
  { params }: { params: { orderId: string } }
) {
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

  if (!profile || ((profile as any).role !== "delivery_partner" && (profile as any).role !== "admin")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const body = await request.json();
    const { status, delivery_notes, delivery_photo_url } = body; // status is either 'delivered' or 'failed'

    if (!["delivered", "failed"].includes(status)) {
      return NextResponse.json({ error: "Status must be either 'delivered' or 'failed'" }, { status: 400 });
    }

    const adminSupabase = createAdminClient();

    // 1. Fetch order
    const { data: order, error: orderErr } = await (adminSupabase
      .from("orders")
      .select("*")
      .eq("id", params.orderId)
      .single() as any);

    if (orderErr || !order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    if (!order.delivery_run_id) {
      return NextResponse.json({ error: "Order is not assigned to any active delivery run" }, { status: 400 });
    }

    // 2. Perform updates
    const updateFields: any = {
      status,
      delivery_notes: delivery_notes || null,
      delivery_photo_url: delivery_photo_url || null,
    };

    if (status === "delivered") {
      updateFields.delivered_at = new Date().toISOString();
      updateFields.payment_status = "paid"; // Auto-marked as paid (COD received or online completed)
    }

    const { data: updatedOrder, error: updateErr } = await adminSupabase
      .from("orders")
      .update(updateFields)
      .eq("id", order.id)
      .select("*")
      .single();

    if (updateErr) {
      return NextResponse.json({ error: updateErr.message }, { status: 500 });
    }

    // 3. Check if all other stops on this delivery run are completed
    const { data: remainingOrders } = await adminSupabase
      .from("orders")
      .select("id")
      .eq("delivery_run_id", order.delivery_run_id)
      .in("status", ["confirmed", "preparing", "assigned", "out_for_delivery"]);

    if (!remainingOrders || remainingOrders.length === 0) {
      // Mark delivery run as completed
      await adminSupabase
        .from("delivery_runs")
        .update({
          status: "completed",
          completed_at: new Date().toISOString(),
        })
        .eq("id", order.delivery_run_id);
        
      // Increment total deliveries for partner
      if (order.assigned_partner_id) {
        const { data: partner } = await adminSupabase
          .from("delivery_partners")
          .select("total_deliveries")
          .eq("id", order.assigned_partner_id)
          .single();
          
        await adminSupabase
          .from("delivery_partners")
          .update({
            total_deliveries: (partner?.total_deliveries || 0) + 1,
            is_available: true, // Make driver available again
          })
          .eq("id", order.assigned_partner_id);
      }
    }

    return NextResponse.json(updatedOrder);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
