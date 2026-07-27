import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(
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
    const { product_rating, delivery_rating, comment } = body;

    // Verify order exists, belongs to user, and is delivered
    const { data: order, error: orderError } = await (supabase
      .from("orders")
      .select("status")
      .eq("id", params.id)
      .eq("customer_id", user.id)
      .single() as any);

    if (orderError || !order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    if (order.status !== "delivered") {
      return NextResponse.json(
        { error: "You can only leave feedback on successfully delivered orders" },
        { status: 400 }
      );
    }

    const { data: feedback, error: feedbackError } = await (supabase
      .from("feedback")
      .insert({
        order_id: params.id,
        customer_id: user.id,
        product_rating,
        delivery_rating,
        comment,
      } as any)
      .select("*")
      .single() as any);

    if (feedbackError) {
      return NextResponse.json({ error: feedbackError.message }, { status: 500 });
    }

    return NextResponse.json(feedback);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
