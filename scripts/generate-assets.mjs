/**
 * Генерує статичні ассети:
 *  — PNG-іконки для manifest (public/icons/*)
 *  — SVG-мокапи концептів портфоліо (public/portfolio/<slug>/{cover,mark,palette}.svg)
 *  — «примірку» кожного концепту: стаканчик, вивіска, візитка, сторіс (public/portfolio/<slug>/mock-*.svg)
 *  — сторінку-кейс концепту «Зерно»: напрями, обраний варіант, макети (public/portfolio/zerno/case-*.svg)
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
const FONT = "Manrope, 'Segoe UI', Arial, sans-serif";
const SERIF = "Piazzolla, Georgia, 'Times New Roman', serif";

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

/**
 * «Примірка»: знак на стаканчику, вивісці, візитці й у сторіс.
 * Файли: public/portfolio/<slug>/mock-{cup,sign,card,story}.svg
 */
function lifeMockups({ slug, title, industry, palette: [dark, accent, light] }) {
  const sub = industry.charAt(0).toLowerCase() + industry.slice(1);
  const long = title.length > 8;
  const wrap = (body, bg) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900">
  <rect width="1200" height="900" fill="${bg}"/>
  ${body}
  <text x="1170" y="872" text-anchor="end" font-family="${FONT}" font-size="20" fill="#000" opacity="0.35" letter-spacing="2">Logo.Craft · КОНЦЕПТ</text>
</svg>`;
  const m = (color, bg, x, y, scale) =>
    `<g transform="translate(${x} ${y}) scale(${scale})">${markSvg(slug, color, bg)}</g>`;
  const shadow = (id, dy = 26) =>
    `<filter id="${id}" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="${dy}" stdDeviation="24" flood-opacity="0.28"/></filter>`;
  return {
    "mock-cup.svg": wrap(
      `<defs>${shadow("sh")}</defs>
  <ellipse cx="600" cy="800" rx="230" ry="26" fill="#000" opacity="0.12"/>
  <g filter="url(#sh)">
    <path d="M 420 210 L 780 210 L 735 790 Q 600 812 465 790 Z" fill="${light}"/>
    <path d="M 420 210 L 780 210 L 775 270 L 425 270 Z" fill="${dark}"/>
    <rect x="400" y="170" width="400" height="48" rx="14" fill="${dark}"/>
  </g>
  ${m(dark, light, 600, 470, 0.62)}
  <text x="600" y="600" text-anchor="middle" font-family="${FONT}" font-size="${long ? 30 : 40}" font-weight="700" fill="${dark}">${title}</text>`,
      "#E7E2DA",
    ),
    "mock-sign.svg": wrap(
      `<rect width="1200" height="900" fill="#D9D3C8"/>
  ${Array.from({ length: 14 }, (_, i) => `<path d="M0 ${i * 64 + 20} H1200" stroke="#C6BFB2" stroke-width="3"/>`).join("")}
  <rect x="230" y="210" width="740" height="250" rx="18" fill="${dark}"/>
  ${m(light, dark, 390, 335, 0.72)}
  <text x="500" y="335" font-family="${FONT}" font-size="${long ? 52 : 78}" font-weight="700" fill="${light}">${title}</text>
  <text x="504" y="385" font-family="${FONT}" font-size="28" fill="${light}" opacity="0.75">${sub}</text>
  <path d="M 210 520 H 990 L 950 590 H 250 Z" fill="${accent}"/>
  <rect x="300" y="590" width="600" height="310" fill="#2B2723" opacity="0.85"/>
  <rect x="320" y="610" width="270" height="290" fill="#55504A" opacity="0.6"/>
  <rect x="610" y="610" width="270" height="290" fill="#55504A" opacity="0.6"/>`,
      "#D9D3C8",
    ),
    "mock-card.svg": wrap(
      `<defs>${shadow("cs", 22)}</defs>
  <g transform="translate(450 380) rotate(-8)" filter="url(#cs)">
    <rect x="-260" y="-150" width="520" height="300" rx="14" fill="${dark}"/>
    ${m(light, dark, 0, -20, 0.55)}
    <text x="0" y="105" text-anchor="middle" font-family="${FONT}" font-size="${long ? 28 : 38}" font-weight="700" fill="${light}">${title}</text>
  </g>
  <g transform="translate(760 560) rotate(6)" filter="url(#cs)">
    <rect x="-260" y="-150" width="520" height="300" rx="14" fill="${light}"/>
    <text x="-210" y="-70" font-family="${FONT}" font-size="32" font-weight="700" fill="${dark}">${title}</text>
    <text x="-210" y="-30" font-family="${FONT}" font-size="20" fill="${dark}" opacity="0.7">${sub}</text>
    <rect x="-210" y="40" width="200" height="12" rx="6" fill="${dark}" opacity="0.25"/>
    <rect x="-210" y="72" width="150" height="12" rx="6" fill="${dark}" opacity="0.25"/>
    ${m(dark, light, 170, 40, 0.4)}
  </g>`,
      "#CFC8BC",
    ),
    "mock-story.svg": wrap(
      `<defs>${shadow("ps", 24)}</defs>
  <g filter="url(#ps)">
    <rect x="430" y="40" width="340" height="820" rx="52" fill="#111"/>
  </g>
  <rect x="446" y="56" width="308" height="788" rx="40" fill="${dark}"/>
  ${[0, 1, 2].map((i) => `<rect x="${466 + i * 92}" y="78" width="84" height="5" rx="2.5" fill="${light}" opacity="${i === 0 ? 0.95 : 0.35}"/>`).join("")}
  <circle cx="486" cy="118" r="20" fill="${light}"/>
  ${m(dark, light, 486, 118, 0.14)}
  <text x="516" y="124" font-family="${FONT}" font-size="18" font-weight="700" fill="${light}">${title}</text>
  <circle cx="600" cy="420" r="150" fill="${accent}" opacity="0.35"/>
  ${m(light, dark, 600, 420, 0.9)}
  <text x="600" y="660" text-anchor="middle" font-family="${SERIF}" font-style="italic" font-size="40" fill="${light}">${title}</text>
  <text x="600" y="702" text-anchor="middle" font-family="${FONT}" font-size="20" fill="${light}" opacity="0.75">${sub}</text>
  <rect x="490" y="770" width="220" height="44" rx="22" fill="none" stroke="${light}" stroke-opacity="0.6" stroke-width="2"/>`,
      "#E9E4DC",
    ),
  };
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
    for (const [name, content] of Object.entries(lifeMockups(item))) {
      await writeFile(join(dir, name), content);
    }
  }
  console.log(`✓ portfolio (${items.length} концептів)`);
}

/* ── 3. Кейс «Зерно»: напрями ескізів, правки, макети ───────── */
async function zernoCase() {
  const dark = "#3B2418";
  const accent = "#C8875A";
  const light = "#F3E6D3";
  const paper = "#F3EFE6";
  const dir = join(pub, "portfolio", "zerno");
  const svg = (body, bg = paper, w = 1200, h = 900) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
  <rect width="${w}" height="${h}" fill="${bg}"/>
  ${body}
  <text x="${w - 30}" y="${h - 28}" text-anchor="end" font-family="${FONT}" font-size="20" fill="${dark}" opacity="0.4" letter-spacing="2">Logo.Craft · КОНЦЕПТ</text>
</svg>`;
  // «Олівцевий» штрих: лінія двічі з невеликим зсувом
  const pencil = (d, w = 6) =>
    `<path d="${d}" stroke="${dark}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"/>
    <path d="${d}" transform="translate(3 -2)" stroke="${dark}" stroke-width="${w / 2}" fill="none" stroke-linecap="round" opacity="0.35"/>`;
  const grid = `<g stroke="${dark}" opacity="0.06">${Array.from({ length: 30 }, (_, i) => `<path d="M0 ${i * 32} H1200"/>`).join("")}</g>`;
  const bean = (c, bg) => markSvg("zerno", c, bg);

  const files = {
    // Напрям А: зерно-усмішка
    "case-direction-1.svg": svg(`${grid}
  <g transform="translate(600 430) scale(1.5)">
    ${pencil("M -6 -101 C 60 -95 92 -30 70 40 C 50 100 -30 120 -68 70 C -100 25 -80 -95 -6 -101 Z")}
    ${pencil("M -32 -70 C 28 -40 -36 18 26 78", 5)}
  </g>
  <text x="80" y="110" font-family="${SERIF}" font-style="italic" font-size="48" fill="${dark}">А. Зерно-усмішка</text>`),
    // Напрям Б: чашка-будиночок
    "case-direction-2.svg": svg(`${grid}
  <g transform="translate(600 470) scale(1.4)">
    ${pencil("M -110 -20 L 0 -120 L 110 -20")}
    ${pencil("M -80 -20 L -70 110 C -66 130 66 130 70 110 L 80 -20 Z")}
    ${pencil("M 80 10 C 130 10 130 80 74 80", 5)}
    ${pencil("M -20 -60 C -30 -80 -10 -90 -20 -110 M 20 -60 C 10 -80 30 -90 20 -110", 4)}
  </g>
  <text x="80" y="110" font-family="${SERIF}" font-style="italic" font-size="48" fill="${dark}">Б. Чашка-будиночок</text>`),
    // Напрям В: шрифтовий логотип
    "case-direction-3.svg": svg(`${grid}
  <text x="600" y="500" text-anchor="middle" font-family="${SERIF}" font-size="190" fill="${dark}" opacity="0.88" letter-spacing="6">зерно</text>
  ${pencil("M 330 540 C 500 575 700 575 870 540", 5)}
  <ellipse cx="905" cy="392" rx="16" ry="24" transform="rotate(-28 905 392)" fill="${accent}"/>
  <text x="80" y="110" font-family="${SERIF}" font-style="italic" font-size="48" fill="${dark}">В. Шрифтовий</text>`),
    // Обраний варіант: до і після правок
    "case-chosen.svg": svg(`
  <g transform="translate(300 400) scale(1.05)">
    <ellipse cx="0" cy="0" rx="70" ry="98" transform="rotate(-28)" fill="none" stroke="${dark}" stroke-width="6"/>
    <path d="M-30 -78 C 30 -40 -40 20 25 82" transform="rotate(-28)" stroke="${dark}" stroke-width="5" fill="none" stroke-linecap="round"/>
  </g>
  <text x="300" y="610" text-anchor="middle" font-family="${FONT}" font-size="26" fill="${dark}" opacity="0.7">ескіз</text>
  <path d="M 470 400 H 720" stroke="${accent}" stroke-width="6" stroke-linecap="round"/>
  <path d="M 700 380 L 724 400 L 700 420" stroke="${accent}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="595" y="370" text-anchor="middle" font-family="${FONT}" font-size="22" fill="${dark}" opacity="0.7">2 кола правок</text>
  <g transform="translate(900 400) scale(1.05)">${bean(dark, paper)}</g>
  <text x="900" y="610" text-anchor="middle" font-family="${FONT}" font-size="26" fill="${dark}" opacity="0.7">фінал</text>
  <text x="600" y="760" text-anchor="middle" font-family="${FONT}" font-size="24" fill="${dark}" opacity="0.8">товща лінія для дрібних носіїв · заливка замість контуру · кремовий фон</text>`),
    // Макет: паперовий стаканчик
    "case-mock-cup.svg": svg(
      `
  <defs><filter id="sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="28" stdDeviation="26" flood-opacity="0.25"/></filter></defs>
  <ellipse cx="600" cy="800" rx="230" ry="26" fill="${dark}" opacity="0.15"/>
  <g filter="url(#sh)">
    <path d="M 420 210 L 780 210 L 735 790 Q 600 812 465 790 Z" fill="${light}"/>
    <path d="M 420 210 L 780 210 L 775 270 L 425 270 Z" fill="${dark}"/>
    <rect x="400" y="170" width="400" height="48" rx="14" fill="${dark}"/>
    <rect x="452" y="400" width="296" height="200" fill="${accent}" opacity="0.25"/>
  </g>
  <g transform="translate(600 470) scale(0.62)">${bean(dark, light)}</g>
  <text x="600" y="580" text-anchor="middle" font-family="${FONT}" font-size="40" font-weight="700" fill="${dark}">Зерно</text>`,
      "#E6DCCB",
    ),
    // Макет: вивіска
    "case-mock-sign.svg": svg(
      `
  <rect width="1200" height="900" fill="#D9CFBF"/>
  ${Array.from({ length: 14 }, (_, i) => `<path d="M0 ${i * 64 + 20} H1200" stroke="#C4B8A5" stroke-width="3"/>`).join("")}
  <rect x="250" y="210" width="700" height="250" rx="18" fill="${dark}"/>
  <g transform="translate(420 335) scale(0.75)">${bean(light, dark)}</g>
  <text x="520" y="335" font-family="${FONT}" font-size="86" font-weight="700" fill="${light}">Зерно</text>
  <text x="524" y="385" font-family="${FONT}" font-size="28" fill="${light}" opacity="0.75">кава біля дому</text>
  <path d="M 230 520 H 970 L 930 590 H 270 Z" fill="${accent}"/>
  ${Array.from({ length: 7 }, (_, i) => `<path d="M ${290 + i * 100} 520 L ${280 + i * 100} 590" stroke="${light}" stroke-width="14" opacity="0.6"/>`).join("")}
  <rect x="300" y="590" width="600" height="310" fill="#2A1A12" opacity="0.85"/>
  <rect x="320" y="610" width="270" height="290" fill="#5B4033" opacity="0.6"/>
  <rect x="610" y="610" width="270" height="290" fill="#5B4033" opacity="0.6"/>`,
      "#D9CFBF",
    ),
    // Макет: Instagram (аватарка й пост)
    "case-mock-instagram.svg": svg(
      `
  <rect x="380" y="60" width="440" height="790" rx="56" fill="#121212"/>
  <rect x="398" y="78" width="404" height="754" rx="42" fill="#FAFAFA"/>
  <circle cx="470" cy="190" r="48" fill="${light}" stroke="${accent}" stroke-width="5"/>
  <g transform="translate(470 190) scale(0.3)">${bean(dark, light)}</g>
  <text x="540" y="180" font-family="${FONT}" font-size="24" font-weight="700" fill="#111">zerno.coffee</text>
  <text x="540" y="212" font-family="${FONT}" font-size="18" fill="#555">Кава біля дому</text>
  ${[0, 1, 2]
    .map((r) =>
      [0, 1, 2]
        .map((c) => {
          const x = 410 + c * 128;
          const y = 270 + r * 128;
          const fills = [dark, light, accent, light, dark, light, accent, dark, light];
          const f = fills[r * 3 + c];
          const inner =
            (r * 3 + c) % 4 === 0
              ? `<g transform="translate(${x + 62} ${y + 62}) scale(0.32)">${bean(f === dark ? light : dark, f)}</g>`
              : (r * 3 + c) % 4 === 2
                ? `<text x="${x + 62}" y="${y + 58}" text-anchor="middle" font-family="${SERIF}" font-style="italic" font-size="20" fill="${f === dark ? light : dark}"><tspan x="${x + 62}">нова</tspan><tspan x="${x + 62}" dy="24">обсмажка</tspan></text>`
                : "";
          return `<rect x="${x}" y="${y}" width="124" height="124" fill="${f}"/>${inner}`;
        })
        .join(""),
    )
    .join("")}
  <text x="600" y="700" text-anchor="middle" font-family="${FONT}" font-size="18" fill="#777">аватарка й шаблони постів</text>`,
      "#EDE6DA",
    ),
    // Макет: візитки
    "case-mock-card.svg": svg(
      `
  <defs><filter id="cs" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="22" stdDeviation="20" flood-opacity="0.3"/></filter></defs>
  <g transform="translate(450 380) rotate(-8)" filter="url(#cs)">
    <rect x="-260" y="-150" width="520" height="300" rx="14" fill="${dark}"/>
    <g transform="translate(0 -20) scale(0.55)">${bean(light, dark)}</g>
    <text x="0" y="100" text-anchor="middle" font-family="${FONT}" font-size="38" font-weight="700" fill="${light}">Зерно</text>
  </g>
  <g transform="translate(760 560) rotate(6)" filter="url(#cs)">
    <rect x="-260" y="-150" width="520" height="300" rx="14" fill="${light}"/>
    <text x="-210" y="-70" font-family="${FONT}" font-size="32" font-weight="700" fill="${dark}">Зерно</text>
    <text x="-210" y="-30" font-family="${FONT}" font-size="20" fill="${dark}" opacity="0.7">кава біля дому</text>
    <text x="-210" y="60" font-family="${FONT}" font-size="20" fill="${dark}">вул. Прикладна, 1</text>
    <text x="-210" y="92" font-family="${FONT}" font-size="20" fill="${dark}">@zerno.coffee</text>
    <g transform="translate(170 40) scale(0.4)">${bean(dark, light)}</g>
  </g>`,
      "#CDBFA9",
    ),
  };
  for (const [name, content] of Object.entries(files)) {
    await writeFile(join(dir, name), content);
  }
  console.log(`✓ кейс «Зерно» (${Object.keys(files).length} файлів)`);
}

await icons();
await portfolioMockups();
await zernoCase();
