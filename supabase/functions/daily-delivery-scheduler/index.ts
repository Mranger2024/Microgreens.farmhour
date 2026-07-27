// @ts-nocheck
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

// TSP Nearest Neighbor + 2-opt implementation for Edge Environment
function haversineDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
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

    // 1. Fetch all confirmed orders scheduled for today
    const { data: orders, error: ordersErr } = await supabase
      .from('orders')
      .select('*')
      .eq('scheduled_delivery_date', todayStr)
      .eq('status', 'confirmed');

    if (ordersErr) throw ordersErr;

    if (!orders || orders.length === 0) {
      return new Response(JSON.stringify({ message: "No confirmed orders scheduled for today." }), { status: 200 });
    }

    // 2. Group orders by Zone and Slot
    const groups: { [key: string]: typeof orders } = {};
    orders.forEach((order: any) => {
      const key = `${order.delivery_zone || 'nellore'}-${order.scheduled_delivery_slot || 'morning'}`;
      if (!groups[key]) groups[key] = [];
      groups[key].push(order);
    });

    const createdRuns = [];

    // 3. For each group, allocate partners and optimize routes
    for (const [groupKey, groupOrders] of Object.entries(groups)) {
      const [zone, slot] = groupKey.split('-');

      // Find an available active partner in this zone
      const { data: partner } = await supabase
        .from('delivery_partners')
        .select('*')
        .eq('zone', zone)
        .eq('is_active', true)
        .eq('is_available', true)
        .limit(1)
        .maybeSingle();

      // Create delivery run record
      const { data: run, error: runErr } = await supabase
        .from('delivery_runs')
        .insert({
          run_date: todayStr,
          zone,
          slot,
          partner_id: partner?.id || null,
          status: partner ? 'assigned' : 'pending',
        })
        .select('*')
        .single();

      if (runErr || !run) {
        console.error(`Failed to create delivery run for ${groupKey}:`, runErr?.message);
        continue;
      }

      // Map orders to stops
      const stops = groupOrders
        .filter((o: any) => o.delivery_lat !== null && o.delivery_lng !== null)
        .map((o: any) => ({
          orderId: o.id,
          lat: o.delivery_lat!,
          lng: o.delivery_lng!,
          address: o.delivery_address || "",
        }));

      if (stops.length > 0) {
        // Nearest-neighbor route planning
        const unvisited = [...stops];
        const tour = [];
        let currentLat = 14.4426; // Default Farm origin lat
        let currentLng = 79.9865; // Default Farm origin lng

        while (unvisited.length > 0) {
          let nearestIndex = 0;
          let minDistance = Infinity;

          for (let i = 0; i < unvisited.length; i++) {
            const dist = haversineDistance(currentLat, currentLng, unvisited[i].lat, unvisited[i].lng);
            if (dist < minDistance) {
              minDistance = dist;
              nearestIndex = i;
            }
          }

          const nextStop = unvisited[nearestIndex];
          tour.push(nextStop);
          unvisited.splice(nearestIndex, 1);
          currentLat = nextStop.lat;
          currentLng = nextStop.lng;
        }

        // Calculate travel metrics
        let totalKm = 0;
        if (tour.length > 0) {
          totalKm = haversineDistance(14.4426, 79.9865, tour[0].lat, tour[0].lng);
          for (let i = 0; i < tour.length - 1; i++) {
            totalKm += haversineDistance(tour[i].lat, tour[i].lng, tour[i + 1].lat, tour[i + 1].lng);
          }
        }

        const estDurationMin = Math.ceil((totalKm / 22) * 60 + tour.length * 4);

        // Update run with optimization data
        await supabase
          .from('delivery_runs')
          .update({
            total_stops: tour.length,
            total_distance_km: parseFloat(totalKm.toFixed(2)),
            estimated_duration_min: estDurationMin,
            optimized_route: JSON.stringify(tour),
          })
          .eq('id', run.id);

        // Update individual order records
        for (let idx = 0; idx < tour.length; idx++) {
          const stop = tour[idx];
          await supabase
            .from('orders')
            .update({
              delivery_run_id: run.id,
              sequence_in_run: idx + 1,
              status: partner ? 'assigned' : 'confirmed',
              assigned_partner_id: partner?.id || null,
            })
            .eq('id', stop.orderId);
        }

        // Set partner availability to busy
        if (partner) {
          await supabase
            .from('delivery_partners')
            .update({ is_available: false })
            .eq('id', partner.id);
        }
      }

      createdRuns.push(run.id);
    }

    return new Response(
      JSON.stringify({ message: `Successfully scheduled and optimized ${createdRuns.length} delivery runs`, runs: createdRuns }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
    )
  } catch (err: any) {
    return new Response(
      JSON.stringify({ error: err.message }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
    )
  }
})
