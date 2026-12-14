import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * Шрифти з кирилицею для next/og (стандартний шрифт ImageResponse її не має).
 * Кириличні файли мають окремі назви: satori бере лише перший файл з однаковою назвою.
 * Використовуйте fontFamily: "Piazzolla Cyr, Piazzolla" / "Manrope Cyr, Manrope".
 */
export async function loadOgFonts() {
  const dir = join(process.cwd(), "assets/fonts");
  const [pLat, pCyr, piLat, piCyr, mLat, mCyr] = await Promise.all([
    readFile(join(dir, "piazzolla-latin-500-normal.woff")),
    readFile(join(dir, "piazzolla-cyrillic-500-normal.woff")),
    readFile(join(dir, "piazzolla-latin-500-italic.woff")),
    readFile(join(dir, "piazzolla-cyrillic-500-italic.woff")),
    readFile(join(dir, "manrope-latin-500-normal.woff")),
    readFile(join(dir, "manrope-cyrillic-500-normal.woff")),
  ]);
  return [
    { name: "Piazzolla", data: pLat, weight: 500 as const, style: "normal" as const },
    { name: "Piazzolla Cyr", data: pCyr, weight: 500 as const, style: "normal" as const },
    { name: "Piazzolla", data: piLat, weight: 500 as const, style: "italic" as const },
    { name: "Piazzolla Cyr", data: piCyr, weight: 500 as const, style: "italic" as const },
    { name: "Manrope", data: mLat, weight: 500 as const, style: "normal" as const },
    { name: "Manrope Cyr", data: mCyr, weight: 500 as const, style: "normal" as const },
  ];
}

/** Знак логотипа як data-URI для <img> у ImageResponse */
export async function loadMarkDataUri() {
  const svg = await readFile(join(process.cwd(), "public/brand/logo-mark.svg"), "utf8");
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}
