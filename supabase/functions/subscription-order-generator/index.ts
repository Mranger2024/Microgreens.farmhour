// @ts-nocheck
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
  const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
  const supabase = createClient(supabaseUrl, supabaseServiceKey);

  try {
    // 1. Get current day of week (tuesday, friday, etc.)
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const todayIndex = new Date().getDay();
    const todayName = days[todayIndex];

    // 2. Fetch active subscriptions scheduled for today
    const { data: subs, error: subsErr } = await supabase
      .from('subscriptions')
      .select('*, profiles(*)')
      .eq('status', 'active')
      .contains('delivery_days', [todayName]);

    if (subsErr) throw subsErr;

    const generatedOrders = [];

    // 3. Loop and generate order records
    for (const sub of (subs || [])) {
      if (sub.deliveries_remaining !== null && sub.deliveries_remaining <= 0) {
        // Expire subscription
        await supabase
          .from('subscriptions')
          .update({ status: 'expired' })
          .eq('id', sub.id);
        continue;
      }

      const profile = sub.profiles;
      if (!profile) continue;

      // Calculate total order pricing (represented as part of subscription plan)
      const subtotal_paise = 0; // Pre-paid under subscription
      const total_paise = 0;

      // Insert Order Row
      const { data: order, error: orderErr } = await supabase
        .from('orders')
        .insert({
          customer_id: sub.customer_id,
          status: 'confirmed',
          order_type: 'subscription',
          subtotal_paise,
          total_paise,
          delivery_name: profile.full_name,
          delivery_phone: profile.phone,
          delivery_address: `${profile.address_line1}, ${profile.address_line2 || ''}`,
          delivery_city: profile.city || 'Nellore',
          delivery_pincode: profile.pincode,
          delivery_lat: profile.lat,
          delivery_lng: profile.lng,
          delivery_zone: profile.pincode?.startsWith('5242') ? 'kavali' : 'nellore',
          payment_method: 'wallet', // Mark as settled
          payment_status: 'paid',
          scheduled_delivery_date: new Date().toISOString().split('T')[0],
          scheduled_delivery_slot: sub.preferred_slot || 'morning',
        })
        .select('*')
        .single();

      if (orderErr) {
        console.error(`Failed to generate order for subscription ${sub.id}:`, orderErr.message);
        continue;
      }

      // Decrement deliveries remaining
      const nextRemaining = sub.deliveries_remaining !== null ? sub.deliveries_remaining - 1 : null;
      await supabase
        .from('subscriptions')
        .update({
          deliveries_remaining: nextRemaining,
          total_deliveries_made: sub.total_deliveries_made + 1,
          status: nextRemaining === 0 ? 'expired' : 'active',
        })
        .eq('id', sub.id);

      generatedOrders.push(order);
    }

    return new Response(
      JSON.stringify({ message: `Successfully generated ${generatedOrders.length} subscription orders`, orders: generatedOrders }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
    )
  } catch (err: any) {
    return new Response(
      JSON.stringify({ error: err.message }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
    )
  }
})
