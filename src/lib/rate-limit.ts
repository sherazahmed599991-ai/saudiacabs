import { headers } from "next/headers";
import { getSupabaseClient } from "@/lib/supabase";

// checkRateLimit is a cheap per-instance limiter (first layer only: on
// serverless each instance has its own memory).
// checkRateLimitDurable additionally calls the hit_rate_limit() Postgres
// function (supabase/006_financial_integrity.sql), which is shared across
// all instances. If the database call fails it falls back to the in-memory
// result, so a Supabase outage never blocks the booking form or admin login.
const buckets = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(key: string, max: number, windowMs: number): boolean {
  const now = Date.now();

  if (buckets.size > 5000) {
    for (const [k, v] of buckets) if (now > v.resetAt) buckets.delete(k);
  }

  const record = buckets.get(key);
  if (!record || now > record.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (record.count >= max) return false;
  record.count++;
  return true;
}

export async function checkRateLimitDurable(key: string, max: number, windowMs: number): Promise<boolean> {
  if (!checkRateLimit(key, max, windowMs)) return false;
  try {
    const { data, error } = await getSupabaseClient().rpc("hit_rate_limit", {
      p_key: key.slice(0, 200),
      p_max: max,
      p_window_seconds: Math.ceil(windowMs / 1000),
    });
    if (error) {
      console.error("Durable rate limit unavailable:", error.message);
      return true;
    }
    return data !== false;
  } catch (err) {
    console.error("Durable rate limit failed:", err);
    return true;
  }
}

export async function getClientIp(): Promise<string> {
  const h = await headers();
  // On Vercel x-forwarded-for is set by the platform; the first hop is the client.
  return h.get("x-real-ip") || h.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
}
