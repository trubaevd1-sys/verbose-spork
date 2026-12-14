/**
 * Префікс шляху сайту. Порожній на Vercel / власному домені,
 * "/<назва-репозиторію>" на GitHub Pages (задається у .github/workflows/pages.yml).
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Статичний режим (GitHub Pages): немає сервера, тож форма не може надіслати заявку в Telegram-бот.
 * У цьому режимі форма копіює заявку й пропонує надіслати її в Telegram вручну.
 */
export const isStaticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

/** Додає basePath до локальних шляхів (next/image цього не робить автоматично) */
export function withBase(src: string): string {
  return src.startsWith("/") ? `${basePath}${src}` : src;
}
