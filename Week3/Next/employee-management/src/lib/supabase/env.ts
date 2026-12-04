/**
 * Reads and validates the public Supabase environment variables.
 *
 * Uses static `process.env.NEXT_PUBLIC_*` lookups so Next.js can inline them
 * safely into client bundles without exposing any secret or service-role keys.
 */
export function getSupabaseEnv(): { url: string; publishableKey: string } {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

    if (!url || !publishableKey) {
        throw new Error(
            "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY environment variables."
        );
    }

    return { url, publishableKey };
}
