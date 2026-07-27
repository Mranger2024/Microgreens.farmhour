import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/types";

// Admin client that bypasses RLS. Only use in secure server environments.
export function createAdminClient() {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceKey || serviceKey === "YOUR_SERVICE_ROLE_KEY_HERE") {
    console.warn("⚠️ Warning: SUPABASE_SERVICE_ROLE_KEY is not set. Falling back to anon key (RLS active).");
    return createClient<any>(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
  }
  return createClient<any>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    serviceKey,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    }
  );
}
