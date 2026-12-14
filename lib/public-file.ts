import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";

/**
 * Чи є файл у /public. Перевірка йде під час збірки/рендеру на сервері,
 * тож можна показати плейсхолдер, поки фото чи ескізу ще немає.
 */
export function publicFileExists(src: string | undefined | null): src is string {
  if (!src) return false;
  const clean = src.split(/[?#]/)[0].replace(/^\/+/, "");
  const full = path.join(process.cwd(), "public", clean);
  // Не виходимо за межі /public
  if (!full.startsWith(path.join(process.cwd(), "public") + path.sep)) return false;
  return existsSync(full);
}
