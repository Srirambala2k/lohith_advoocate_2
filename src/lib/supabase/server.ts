import { createClient as createSupabaseClient } from "@supabase/supabase-js";

/**
 * Server-side Supabase client for public write operations (contact form,
 * consultation requests). Uses the anon key — inserts must be allowed by
 * row-level security policies on the target tables.
 *
 * Returns null when the project isn't connected yet, so callers can degrade
 * gracefully instead of throwing on every form submission.
 */
export function getSupabaseServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) return null;

  return createSupabaseClient(url, key, {
    auth: { persistSession: false },
  });
}
