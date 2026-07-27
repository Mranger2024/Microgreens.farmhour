import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const supabase = createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { amount_paise, order_id } = body;

    if (!amount_paise || !order_id) {
      return NextResponse.json({ error: "Missing amount or order reference" }, { status: 400 });
    }

    // Verify order belongs to user and is pending
    const { data: order, error: orderError } = await (supabase
      .from("orders")
      .select("total_paise, status")
      .eq("id", order_id)
      .eq("customer_id", user.id)
      .single() as any);

    if (orderError || !order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    if (order.status !== "pending") {
      return NextResponse.json({ error: "Order already processed" }, { status: 400 });
    }

    // Dynamically import Razorpay
    const Razorpay = (await import("razorpay")).default;
    const razorpayInstance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID || "rzp_test_MOCK_KEY",
      key_secret: process.env.RAZORPAY_KEY_SECRET || "MOCK_SECRET",
    });

    const rpOrder = await razorpayInstance.orders.create({
      amount: order.total_paise,
      currency: "INR",
      receipt: order_id,
    });

    // Update order record with Razorpay ID
    await supabase
      .from("orders")
      .update({
        razorpay_order_id: rpOrder.id,
      })
      .eq("id", order_id);

    return NextResponse.json({
      razorpay_order_id: rpOrder.id,
      key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_MOCK_KEY",
      amount: order.total_paise,
      currency: "INR",
    });
  } catch (err: any) {
    console.error("Payment Order Creation Failed:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
