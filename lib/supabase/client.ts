import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export const REQUEST_TIMEOUT = 10_000;

let client: SupabaseClient | undefined;

export function getSupabase(): SupabaseClient {
  if (!client) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    if (!url || !key) {
      throw new Error("Supabase variables are missing. See .env.example.");
    }
    client = createClient(url, key, {
      auth: { persistSession: false },
      // Browsers slow down timers in background tabs, which would drop the connection
      realtime: { worker: true },
    });
  }
  return client;
}
