import { NextResponse } from "next/server";
import crypto from "crypto";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  const bodyText = await request.text();
  const signature = request.headers.get("x-razorpay-signature");

  const secret = process.env.RAZORPAY_KEY_SECRET || "YOUR_RAZORPAY_SECRET";

  // Validate Razorpay Webhook Signature
  if (signature) {
    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(bodyText)
      .digest("hex");

    if (expectedSignature !== signature) {
      console.warn("⚠️ Warning: Invalid Razorpay webhook signature");
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }
  }

  try {
    const payload = JSON.parse(bodyText);
    const event = payload.event;
    const adminSupabase = createAdminClient();

    if (event === "order.paid") {
      const rpOrderId = payload.payload.payment.entity.order_id;
      const rpPaymentId = payload.payload.payment.entity.id;

      // Update Order Status to Confirmed & Paid
      const { data: order, error } = await adminSupabase
        .from("orders")
        .update({
          status: "confirmed",
          payment_status: "paid",
          razorpay_payment_id: rpPaymentId,
        })
        .eq("razorpay_order_id", rpOrderId)
        .select("*")
        .single();

      if (error) {
        console.error("Failed to confirm order status via webhook:", error.message);
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      console.log(`✅ Order ${order?.order_number} confirmed & marked as paid via webhook.`);
    }

    if (event === "subscription.charged") {
      const rpSubId = payload.payload.subscription.entity.id;
      
      // Update subscription status to active and refresh billing period
      const { data: sub, error } = await adminSupabase
        .from("subscriptions")
        .update({
          status: "active",
          total_deliveries_made: 0, // reset count or incremental
        })
        .eq("razorpay_subscription_id", rpSubId)
        .select("*")
        .single();

      if (error) {
        console.error("Failed to update subscription via webhook:", error.message);
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      console.log(`✅ Subscription ${sub?.id} charged and activated.`);
    }

    return NextResponse.json({ received: true });
  } catch (err: any) {
    console.error("Webhook processing error:", err);
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
