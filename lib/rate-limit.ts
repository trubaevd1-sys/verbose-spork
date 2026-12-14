/**
 * Простий in-memory rate-limit (MVP).
 * ⚠️ На Vercel кожен серверний інстанс має власну пам'ять, тож ліміт діє «на інстанс».
 * Для етапу 2 замініть на Upstash Redis / Vercel KV.
 */
type Options = { limit: number; windowMs: number };

const buckets = new Map<string, number[]>();

export function rateLimit(key: string, { limit, windowMs }: Options) {
  const now = Date.now();
  const hits = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);

  if (hits.length >= limit) {
    buckets.set(key, hits);
    const retryAfterMs = windowMs - (now - hits[0]);
    return { ok: false as const, retryAfterSec: Math.ceil(retryAfterMs / 1000) };
  }

  hits.push(now);
  buckets.set(key, hits);

  // Прибирання, щоб Map не росла безкінечно
  if (buckets.size > 5000) {
    for (const [k, v] of buckets) {
      if (v.every((t) => now - t >= windowMs)) buckets.delete(k);
    }
  }
  return { ok: true as const, remaining: limit - hits.length };
}
