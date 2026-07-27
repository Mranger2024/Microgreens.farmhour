import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getZoneByPincode } from "@/lib/zones";

export async function GET() {
  const supabase = createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: orders, error } = await supabase
    .from("orders")
    .select("*, order_items(*)")
    .eq("customer_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(orders);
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
      items, // array of { id, name, price, quantity, size }
      delivery_name,
      delivery_phone,
      delivery_address,
      delivery_pincode,
      delivery_lat,
      delivery_lng,
      payment_method, // 'razorpay' | 'cod'
      special_instructions,
      scheduled_delivery_date,
      scheduled_delivery_slot, // 'morning' | 'evening'
    } = body;

    if (!items || items.length === 0) {
      return NextResponse.json({ error: "Empty cart" }, { status: 400 });
    }

    // Determine zone from pincode
    const { zone } = getZoneByPincode(delivery_pincode);

    // Calculate subtotal and total in paise
    let subtotal_paise = 0;
    const validatedItems = items.map((item: any) => {
      const itemTotal = item.price * 100 * item.quantity;
      subtotal_paise += itemTotal;
      return {
        product_id: item.id,
        product_name: item.name,
        quantity: item.quantity,
        unit_price_paise: item.price * 100,
        total_price_paise: itemTotal,
      };
    });

    const delivery_fee_paise = subtotal_paise > 49900 ? 0 : 4900; // Free delivery above ₹499
    const total_paise = subtotal_paise + delivery_fee_paise;

    // Create Order Record
    const { data: order, error: orderError } = await (supabase
      .from("orders")
      .insert({
        customer_id: user.id,
        status: payment_method === "cod" ? "confirmed" : "pending",
        order_type: "one_time",
        subtotal_paise,
        delivery_fee_paise,
        total_paise,
        delivery_name,
        delivery_phone,
        delivery_address,
        delivery_city: "Nellore",
        delivery_pincode,
        delivery_lat: delivery_lat || null,
        delivery_lng: delivery_lng || null,
        delivery_zone: zone,
        payment_method,
        payment_status: payment_method === "cod" ? "pending" : "pending",
        scheduled_delivery_date: scheduled_delivery_date || null,
        scheduled_delivery_slot: scheduled_delivery_slot || "morning",
        special_instructions,
      } as any)
      .select("*")
      .single() as any);

    if (orderError || !order) {
      return NextResponse.json({ error: orderError?.message || "Failed to create order" }, { status: 500 });
    }

    // Insert order items
    const itemsToInsert = validatedItems.map((item: any) => ({
      ...item,
      order_id: order.id,
    }));

    const { error: itemsError } = await supabase
      .from("order_items")
      .insert(itemsToInsert as any);

    if (itemsError) {
      // Revert/Delete the order if items fail to insert
      await supabase.from("orders").delete().eq("id", order.id);
      return NextResponse.json({ error: itemsError.message }, { status: 500 });
    }

    // If Razorpay, integrate order generation
    if (payment_method === "razorpay") {
      try {
        // Dynamically import Razorpay to avoid compile-time failure if package is absent
        const Razorpay = (await import("razorpay")).default;
        const razorpayInstance = new Razorpay({
          key_id: process.env.RAZORPAY_KEY_ID || "",
          key_secret: process.env.RAZORPAY_KEY_SECRET || "",
        });

        const rpOrder = await razorpayInstance.orders.create({
          amount: total_paise,
          currency: "INR",
          receipt: order.id,
        });

        // Update order with razorpay ID
        await supabase
          .from("orders")
          .update({ razorpay_order_id: rpOrder.id })
          .eq("id", order.id);

        return NextResponse.json({
          order_id: order.id,
          order_number: order.order_number,
          razorpay_order_id: rpOrder.id,
          total_paise,
          payment_method,
        });
      } catch (err: any) {
        console.error("Razorpay order creation error:", err);
        return NextResponse.json({
          order_id: order.id,
          order_number: order.order_number,
          total_paise,
          payment_method,
          razorpay_error: "Razorpay initialization failed. You can pay on delivery (COD).",
        });
      }
    }

    return NextResponse.json({
      order_id: order.id,
      order_number: order.order_number,
      total_paise,
      payment_method,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
