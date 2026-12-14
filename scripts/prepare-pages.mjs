/**
 * Готує проєкт до статичного експорту для GitHub Pages (запускається лише в CI,
 * див. .github/workflows/pages.yml). Локально НЕ запускайте — скрипт змінює файли.
 *
 *  1. Видаляє app/api (POST-роут заявок потребує сервера).
 *  2. Додає `export const dynamic = "force-static"` у метадані-роути (OG, іконки, sitemap…):
 *     статичний експорт цього вимагає, а в серверній збірці з Cache Components цей експорт заборонений.
 */
import { appendFile, readFile, rm } from "node:fs/promises";

if (process.env.GITHUB_PAGES !== "true") {
  console.error("prepare-pages: запускайте лише з GITHUB_PAGES=true (у CI).");
  process.exit(1);
}

await rm("app/api", { recursive: true, force: true });

const routes = [
  "app/opengraph-image.tsx",
  "app/twitter-image.tsx",
  "app/apple-icon.tsx",
  "app/manifest.ts",
  "app/robots.ts",
  "app/sitemap.ts",
];
for (const file of routes) {
  const src = await readFile(file, "utf8");
  if (!src.includes("force-static")) {
    await appendFile(file, '\nexport const dynamic = "force-static";\n');
  }
}
console.log("✓ prepare-pages: app/api видалено, метадані-роути позначено як статичні");
