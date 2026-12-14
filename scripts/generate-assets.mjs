/**
 * Генерує статичні ассети:
 *  — PNG-іконки для manifest (public/icons/*)
 *  — SVG-мокапи концептів портфоліо (public/portfolio/<slug>/{cover,mark,palette}.svg)
 *
 * Запуск: npm run gen:assets
 * Коли з'являться реальні роботи — просто покладіть свої зображення в public/portfolio/
 * і оновіть content/portfolio.ts (цей скрипт тоді не потрібен).
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const root = process.cwd();
const pub = join(root, "public");

/* ── 1. Іконки ─────────────────────────────────────────────── */
async function icons() {
  const mark = await readFile(join(pub, "brand/logo-mark.svg"));
  await mkdir(join(pub, "icons"), { recursive: true });
  const make = async (size, padRatio, file) => {
    const inner = Math.round(size * (1 - padRatio * 2));
    const markPng = await sharp(mark, { density: 600 }).resize({ width: inner }).png().toBuffer();
    await sharp({ create: { width: size, height: size, channels: 4, background: "#0A0A0F" } })
      .composite([{ input: markPng, gravity: "center" }])
      .png()
      .toFile(join(pub, "icons", file));
  };
  await make(192, 0.1, "icon-192.png");
  await make(512, 0.1, "icon-512.png");
  await make(512, 0.2, "icon-maskable-512.png"); // safe-zone для maskable
  console.log("✓ icons");
}

/* ── 2. Концепти портфоліо ─────────────────────────────────── */
const FONT = "Unbounded, Manrope, 'Segoe UI', Arial, sans-serif";

/** Знаки вигаданих брендів (центр 0,0; розмір ≈ 200) */
const marks = {
  zerno: (c) => `
    <ellipse cx="0" cy="0" rx="70" ry="98" transform="rotate(-28)" fill="${c}"/>
    <path d="M-30 -78 C 30 -40 -40 20 25 82" transform="rotate(-28)" stroke="BG" stroke-width="12" fill="none" stroke-linecap="round"/>`,
  lavanda: (c) => `
    <path d="M-60 90 L 0 -95 L 60 90" stroke="${c}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${[-60, -30, 0, 30].map((y, i) => `<ellipse cx="${i % 2 ? 22 : -22}" cy="${y}" rx="14" ry="24" transform="rotate(${i % 2 ? 30 : -30} ${i % 2 ? 22 : -22} ${y})" fill="${c}" opacity="0.75"/>`).join("")}`,
  petlia: (c) => `
    <path d="M-90 40 C -90 -60 0 -60 0 0 C 0 60 90 60 90 -40 C 90 -100 10 -100 0 0 C -10 100 -90 100 -90 40 Z" stroke="${c}" stroke-width="16" fill="none" stroke-linejoin="round"/>`,
  "khlibna-khata": (c) => `
    <path d="M-100 10 L 0 -80 L 100 10" stroke="${c}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M0 95 L 0 -30" stroke="${c}" stroke-width="10" stroke-linecap="round"/>
    ${[-10, 20, 50].map((y) => `<ellipse cx="-18" cy="${y}" rx="11" ry="22" transform="rotate(-35 -18 ${y})" fill="${c}"/><ellipse cx="18" cy="${y}" rx="11" ry="22" transform="rotate(35 18 ${y})" fill="${c}"/>`).join("")}`,
  rytm: (c) => `
    <circle r="100" stroke="${c}" stroke-width="12" fill="none"/>
    <path d="M-80 0 L -40 0 L -20 -55 L 10 60 L 30 -20 L 45 0 L 80 0" stroke="${c}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  "maister-kliuch": (c) => `
    <circle cx="0" cy="-55" r="42" stroke="${c}" stroke-width="16" fill="none"/>
    <path d="M0 -13 L 0 95 M0 45 L 30 45 M0 75 L 24 75" stroke="${c}" stroke-width="16" stroke-linecap="round"/>
    <path d="M-70 95 L -70 10 L -35 50" stroke="${c}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.6"/>`,
  kviten: (c) => `
    ${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-48" rx="26" ry="48" transform="rotate(${a})" stroke="${c}" stroke-width="10" fill="none"/>`).join("")}
    <circle r="16" fill="${c}"/>`,
  "medova-pasika": (c) => `
    <path d="M0 -100 L 87 -50 L 87 50 L 0 100 L -87 50 L -87 -50 Z" stroke="${c}" stroke-width="14" fill="none" stroke-linejoin="round"/>
    <ellipse cx="0" cy="8" rx="30" ry="40" fill="${c}"/>
    <path d="M-30 0 H 30 M-28 22 H 28" stroke="BG" stroke-width="8"/>
    <ellipse cx="-30" cy="-30" rx="22" ry="14" fill="${c}" opacity="0.5"/>
    <ellipse cx="30" cy="-30" rx="22" ry="14" fill="${c}" opacity="0.5"/>`,
};

function watermark(color) {
  return `<text x="1170" y="872" text-anchor="end" font-family="${FONT}" font-size="20" fill="${color}" opacity="0.45" letter-spacing="2">Logo.Craft · КОНЦЕПТ</text>`;
}

function markSvg(slug, color, bg) {
  return marks[slug](color).replaceAll("BG", bg);
}

function cover({ slug, title, industry, palette: [dark, accent, light] }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900">
  <defs>
    <radialGradient id="g" cx="0.3" cy="0.2" r="0.9">
      <stop offset="0" stop-color="${accent}" stop-opacity="0.55"/>
      <stop offset="1" stop-color="${dark}" stop-opacity="0"/>
    </radialGradient>
    <filter id="s" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="30" stdDeviation="30" flood-opacity="0.35"/></filter>
  </defs>
  <rect width="1200" height="900" fill="${dark}"/>
  <rect width="1200" height="900" fill="url(#g)"/>
  <g transform="translate(810 500) rotate(9)" filter="url(#s)">
    <rect x="-260" y="-160" width="520" height="320" rx="22" fill="${accent}"/>
    <g transform="translate(-150 0) scale(0.6)">${markSvg(slug, light, accent)}</g>
    <text x="-50" y="-10" font-family="${FONT}" font-size="34" font-weight="700" fill="${light}">${title}</text>
    <text x="-50" y="30" font-family="${FONT}" font-size="18" fill="${light}" opacity="0.8">${industry}</text>
  </g>
  <g transform="translate(400 410) rotate(-7)" filter="url(#s)">
    <rect x="-260" y="-160" width="520" height="320" rx="22" fill="${light}"/>
    <g transform="translate(0 -25) scale(0.7)">${markSvg(slug, dark, light)}</g>
    <text x="0" y="125" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="700" fill="${dark}">${title}</text>
  </g>
  ${watermark(light)}
</svg>`;
}

function mark({ slug, title, industry, palette: [dark, , light] }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900">
  <rect width="1200" height="900" fill="${light}"/>
  <g transform="translate(600 380) scale(1.25)">${markSvg(slug, dark, light)}</g>
  <text x="600" y="690" text-anchor="middle" font-family="${FONT}" font-size="64" font-weight="700" fill="${dark}">${title}</text>
  <text x="600" y="740" text-anchor="middle" font-family="${FONT}" font-size="24" fill="${dark}" opacity="0.6">${industry}</text>
  ${watermark(dark)}
</svg>`;
}

function palette({ slug, title, palette: colors }) {
  const [dark, , light] = colors;
  const w = 1200 / colors.length;
  const textColor = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    const l = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
    return l > 0.6 ? dark : light;
  };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900">
  ${colors
    .map(
      (c, i) => `<rect x="${i * w}" y="0" width="${w}" height="900" fill="${c}"/>
  <text x="${i * w + 40}" y="840" font-family="${FONT}" font-size="30" font-weight="700" fill="${textColor(c)}">${c.toUpperCase()}</text>
  <text x="${i * w + 40}" y="800" font-family="${FONT}" font-size="18" fill="${textColor(c)}" opacity="0.7">${["Основний", "Акцент", "Фон"][i] ?? ""}</text>`,
    )
    .join("\n  ")}
  <g transform="translate(${w / 2} 200) scale(0.55)">${markSvg(slug, light, dark)}</g>
  <text x="40" y="70" font-family="${FONT}" font-size="22" fill="${light}" opacity="0.8">${title} — палітра</text>
  ${watermark(textColor(colors[colors.length - 1]))}
</svg>`;
}

async function portfolioMockups() {
  // Дані дублюються з content/portfolio.ts навмисно, щоб скрипт працював без TS-компіляції
  const items = [
    {
      slug: "zerno",
      title: "Зерно",
      industry: "кав'ярня",
      palette: ["#3B2418", "#C8875A", "#F3E6D3"],
    },
    {
      slug: "lavanda",
      title: "Лаванда",
      industry: "салон краси",
      palette: ["#4B3A6B", "#B9A3E3", "#F4EFFA"],
    },
    {
      slug: "petlia",
      title: "Петля",
      industry: "в'язані речі",
      palette: ["#7A2E3A", "#E8A0A8", "#FFF4EC"],
    },
    {
      slug: "khlibna-khata",
      title: "Хлібна хата",
      industry: "пекарня",
      palette: ["#5A3A12", "#E0A43A", "#FBF1DE"],
    },
    {
      slug: "rytm",
      title: "Ритм",
      industry: "фітнес-блог",
      palette: ["#0E0E10", "#C6F432", "#F2F2F2"],
    },
    {
      slug: "maister-kliuch",
      title: "Майстер Ключ",
      industry: "ремонт на виклик",
      palette: ["#0F2A4A", "#2F7DF6", "#EAF2FF"],
    },
    {
      slug: "kviten",
      title: "Квітень",
      industry: "квіткова крамниця",
      palette: ["#1F4D3A", "#F28DA8", "#FDF3F5"],
    },
    {
      slug: "medova-pasika",
      title: "Медова пасіка",
      industry: "сімейна пасіка",
      palette: ["#3D2A05", "#F2B705", "#FFF8E1"],
    },
  ];
  for (const item of items) {
    const dir = join(pub, "portfolio", item.slug);
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, "cover.svg"), cover(item));
    await writeFile(join(dir, "mark.svg"), mark(item));
    await writeFile(join(dir, "palette.svg"), palette(item));
  }
  console.log(`✓ portfolio (${items.length} концептів)`);
}

await icons();
await portfolioMockups();
