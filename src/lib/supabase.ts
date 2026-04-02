import {
  createClient as createSupabaseClient,
  type SupabaseClient,
} from "@supabase/supabase-js";

// ─── Browser singleton ────────────────────────────────────────────────────────
// Supabase's GoTrueClient uses a Web Lock to synchronise token refreshes.
// Creating multiple instances from the same storage key causes lock contention
// ("lock was not released within 5000ms").  Keep exactly ONE instance alive per
// browser context by caching it at module scope.
let browserClient: SupabaseClient | null = null;

export const createClient = (): SupabaseClient => {
  // On the server every request is isolated — always create a fresh client.
  if (typeof window === "undefined") {
    return createSupabaseClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
  }

  // In the browser reuse the cached instance.
  if (!browserClient) {
    browserClient = createSupabaseClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
  }

  return browserClient;
};

// ─── Server-side admin client (never cached — service role, no session) ───────
export const createAdminClient = () => {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
};

