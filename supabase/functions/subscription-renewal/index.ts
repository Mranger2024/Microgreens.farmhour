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
    const todayStr = new Date().toISOString().split('T')[0];

    // 1. Fetch subscriptions where next billing date is today or has passed, and status is active/expired
    const { data: subs, error: subsErr } = await supabase
      .from('subscriptions')
      .select('*')
      .lte('next_billing_date', todayStr)
      .neq('status', 'cancelled');

    if (subsErr) throw subsErr;

    const renewedList = [];

    // 2. Loop and renew
    for (const sub of (subs || [])) {
      // Calculate next billing date (+30 days)
      const nextBilling = new Date();
      nextBilling.setDate(nextBilling.getDate() + 30);
      const nextBillingStr = nextBilling.toISOString().split('T')[0];

      // Update subscription quota and billing dates
      const { data: updated, error: updateErr } = await supabase
        .from('subscriptions')
        .update({
          status: 'active',
          deliveries_remaining: sub.deliveries_per_month,
          next_billing_date: nextBillingStr,
        })
        .eq('id', sub.id)
        .select('*')
        .single();

      if (updateErr) {
        console.error(`Failed to renew subscription ${sub.id}:`, updateErr.message);
        continue;
      }

      renewedList.push(updated);
    }

    return new Response(
      JSON.stringify({ message: `Successfully renewed ${renewedList.length} subscriptions`, renewed: renewedList }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
    )
  } catch (err: any) {
    return new Response(
      JSON.stringify({ error: err.message }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
    )
  }
})
