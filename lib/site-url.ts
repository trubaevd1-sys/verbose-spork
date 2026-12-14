/**
 * Публічна адреса сайту без слеша в кінці. Одна змінна для canonical, og:url, sitemap і JSON-LD.
 * Власний домен: задайте NEXT_PUBLIC_SITE_URL=https://ваш-домен (на GitHub Pages — змінна
 * репозиторію CUSTOM_DOMAIN, див. README, розділ про домен).
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/+$/, "");

/** Статичний експорт (GitHub Pages) працює з trailingSlash: /about/ */
const trailingSlash = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

/** Канонічний шлях сторінки з урахуванням trailingSlash ("/about" → "/about/") */
export function canonicalPath(path: string): string {
  if (path === "/" || !trailingSlash) return path;
  return path.endsWith("/") ? path : `${path}/`;
}

/** Абсолютна адреса сторінки: https://домен/шлях */
export function absoluteUrl(path: string): string {
  const p = canonicalPath(path);
  return p === "/" ? `${siteUrl}/` : `${siteUrl}${p}`;
}
