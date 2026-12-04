type Bucket = { count: number; reset: number };

const buckets = new Map<string, Bucket>();

/**
 * Límite simple en memoria: `limit` peticiones cada `windowMs` por clave.
 * Sirve en un solo servidor. En Vercel/serverless usa Upstash Redis.
 */
export function rateLimit(key: string, limit = 5, windowMs = 10 * 60_000) {
  const now = Date.now();

  if (buckets.size > 5000) {
    for (const [k, b] of buckets) if (b.reset < now) buckets.delete(k);
  }

  const b = buckets.get(key);
  if (!b || b.reset < now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return { ok: true, retryAfter: 0 };
  }
  if (b.count >= limit) return { ok: false, retryAfter: Math.ceil((b.reset - now) / 1000) };
  b.count++;
  return { ok: true, retryAfter: 0 };
}

export function clientIp(headers: Headers) {
  return (
    headers.get("cf-connecting-ip") ??
    headers.get("x-real-ip") ??
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}
