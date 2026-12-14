/**
 * Виводить усі незаповнені місця: fill("…") / decide("…") і "[ЗАПОВНИТИ: …]" / "[ВИРІШИТИ: …]".
 * Запуск: npm run placeholders
 */
import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";

const root = process.cwd();
const dirs = ["content", "app", "components", "lib"];
const patterns = [
  /\b(fill|decide)\(\s*["'`]([^"'`]+)["'`]/g,
  /\[(ЗАПОВНИТИ|ВИРІШИТИ):\s*([^\]]+)\]/g,
];

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (/\.(ts|tsx|mjs)$/.test(e.name)) yield p;
  }
}

const found = [];
for (const d of dirs) {
  for await (const file of walk(join(root, d))) {
    if (file.endsWith("placeholders.ts")) continue;
    const text = await readFile(file, "utf8");
    for (const re of patterns) {
      for (const m of text.matchAll(re)) {
        const what = m[2].replace(/\s+/g, " ").trim();
        if (what === "…") continue; // приклади в коментарях
        const line = text.slice(0, m.index).split("\n").length;
        const kind = m[1] === "decide" || m[1] === "ВИРІШИТИ" ? "ВИРІШИТИ" : "ЗАПОВНИТИ";
        found.push(`${relative(root, file)}:${line}  [${kind}] ${what}`);
      }
    }
  }
}

if (found.length === 0) console.log("✓ Плейсхолдерів немає");
else {
  console.log(`Незаповнено: ${found.length}\n`);
  console.log(found.join("\n"));
}
