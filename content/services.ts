/**
 * ПОСЛУГИ, ПАКЕТИ Й ЦІНИ
 * ──────────────────────
 * Змінюйте ціни й склад пакетів тут — сайт оновиться автоматично
 * (головна, /services, форма заявки).
 * Значення fill("…") — плейсхолдери: на сайті замість них «уточнимо на брифі».
 */

import { decide, fill, isFilled, type Placeholder } from "./placeholders";

export type IconName =
  "logo" | "identity" | "social" | "website" | "posts" | "banner" | "presentation";

/** Ідентифікатори всього, що можна вибрати у формі заявки */
export type ServiceId =
  | "start"
  | "business"
  | "brand"
  | "logo"
  | "identity"
  | "social"
  | "website"
  | "posts"
  | "banners"
  | "presentations"
  | "animated-logo"
  | "unknown";

/** Скільки робочих днів від брифу й передоплати до перших концептів (однаково для всіх пакетів) */
export const firstConceptsDays = 3;
export const firstConceptsText = `Перші концепти — через ${firstConceptsDays} робочі дні після брифу й передоплати`;

export type Package = {
  id: Extract<ServiceId, "start" | "business" | "brand">;
  /** Якір на /services (на нього ведуть картки послуг на головній) */
  anchor: "logo" | "social" | "brand";
  name: string;
  /** Коротко: кому й навіщо */
  summary: string;
  /** Що входить */
  includes: string[];
  concepts: number;
  revisionRounds: number;
  /** Скільки робочих днів займає весь пакет (з правками) */
  totalDays: string;
  formats: string;
  priceFrom: number;
};

export const currency = "грн";

/** Що клієнт отримує з логотипом у будь-якому пакеті */
export const logoDeliverables = [
  "SVG і PDF — вектор для друку й вивіски",
  "PNG з прозорим фоном у кількох розмірах",
  "Кольорова, чорно-біла й інверсна версії",
  "Коди кольорів (HEX, RGB, CMYK)",
  "Назви шрифтів",
];

export const rightsNote =
  "Шрифти беремо лише з ліцензією для комерційного використання. Майнові права на логотип передаємо письмово, після повної оплати.";

export const packages: Package[] = [
  {
    id: "start",
    anchor: "logo",
    name: "Старт",
    summary: "Тільки логотип: щоб запуститися з нормальним знаком на вивісці й в Instagram.",
    includes: ["Логотип", "2 концепти на вибір", "2 кола правок", "Файли й права на логотип"],
    concepts: 2,
    revisionRounds: 2,
    totalDays: fill("скільки робочих днів займає пакет «Старт»"),
    formats: "SVG, PDF, PNG",
    priceFrom: 1500,
  },
  {
    id: "business",
    anchor: "social",
    name: "Бізнес",
    summary: "Логотип і все, щоб Instagram виглядав в одному стилі з вивіскою.",
    includes: [
      "Логотип: 3 концепти на вибір",
      "Фірмові кольори",
      "Підбір шрифтів",
      "Аватарка для соцмереж",
      "3 шаблони постів",
    ],
    concepts: 3,
    revisionRounds: 2,
    totalDays: fill("скільки робочих днів займає пакет «Бізнес»"),
    // [ЗАПОВНИТИ: перевірте, у якому форматі віддаєте шаблони постів]
    formats: "SVG, PDF, PNG + шаблони для Canva/Figma",
    priceFrom: 4000,
  },
  {
    id: "brand",
    anchor: "brand",
    name: "Бренд",
    summary: "Повний фірмовий стиль: логотип, візитки й правила в мінібрендбуку.",
    includes: [
      "Логотип: 3 концепти на вибір",
      "Повний фірмовий стиль",
      "Мінібрендбук (PDF)",
      "Дизайн візиток",
      "Оформлення соцмереж",
    ],
    concepts: 3,
    revisionRounds: 2,
    totalDays: fill("скільки робочих днів займає пакет «Бренд»"),
    // [ЗАПОВНИТИ: перевірте, які джерела віддаєте]
    formats: "SVG, PDF, PNG + джерела AI/Figma",
    priceFrom: 8000,
  },
];

/** Що не входить у жоден пакет (скоригуйте, якщо щось із цього робите) */
export const notIncluded = "друк, реєстрація торговельної марки, фото й тексти";

/** Що таке коло правок */
export const revisionRules = {
  title: "Що таке коло правок",
  can: "Одне коло — це один список змін до обраного концепту: колір, шрифт, розміщення елементів, пропорції, дрібні деталі знака.",
  cannot: "Новий концепт з нуля — це вже не правка.",
};

/**
 * Гарантія біля цін і у FAQ. Плейсхолдер = не показується.
 * Приклад: «Якщо жоден концепт не підійде, зробимо ще одне коло концептів безкоштовно.»
 */
export const guarantee: string = decide(
  "чи даємо гарантію «ще одне коло концептів безкоштовно, якщо жоден не підійде»",
);

export type ExtraService = {
  id: Extract<ServiceId, "posts" | "banners" | "presentations" | "animated-logo">;
  name: string;
  description: string;
  icon: IconName;
  /** Число = «від N грн»; плейсхолдер = «ціну назвемо після брифу» */
  priceFrom: number | Placeholder;
};

export const extraServices: ExtraService[] = [
  {
    id: "posts",
    name: "Дизайн постів",
    description: "Пости й сторіс у вашому стилі",
    icon: "posts",
    priceFrom: 300, // [ЗАПОВНИТИ: перевірте ціну дизайну постів]
  },
  {
    id: "banners",
    name: "Банери",
    description: "Для реклами, сайту чи маркетплейсу",
    icon: "banner",
    priceFrom: 300, // [ЗАПОВНИТИ: перевірте ціну банерів]
  },
  {
    id: "presentations",
    name: "Презентації",
    description: "Комерційні пропозиції й пітчі",
    icon: "presentation",
    priceFrom: 300, // [ЗАПОВНИТИ: перевірте ціну презентацій]
  },
  {
    id: "animated-logo",
    name: "Анімований логотип",
    description: "Короткий рух знака для сторіс і reels",
    icon: "logo",
    priceFrom: fill("ціна анімованого логотипа"),
  },
];

/** Термінове виконання: текст доплати. Плейсхолдер = рядок не показується. */
export const urgentSurcharge: string = fill(
  "доплата за термінове виконання, напр. «+50% до ціни пакета»",
);

/** Сайт-візитка — окрема послуга (не в «Окремо») */
export const websiteService: {
  id: "website";
  name: string;
  summary: string;
  priceFrom: number | Placeholder;
  timeline: string;
} = {
  id: "website",
  name: "Сайт-візитка",
  summary:
    "Одна сторінка: хто ви, що пропонуєте, ціни, як вас знайти й кнопка заявки. Добре працює з телефона.",
  priceFrom: fill("ціна сайту-візитки"),
  timeline: fill("скільки робочих днів займає сайт-візитка"),
};

/** 4 напрями для блоку «Послуги» на головній */
export type ServiceArea = {
  id: Extract<ServiceId, "logo" | "identity" | "social" | "website">;
  title: string;
  description: string;
  icon: IconName;
  href: string;
};

export const serviceAreas: ServiceArea[] = [
  {
    id: "logo",
    title: "Логотип",
    description:
      "Від 1 500 грн. 2–3 різні концепти, два кола правок, вектор для вивіски й права на логотип.",
    icon: "logo",
    href: "/services#logo",
  },
  {
    id: "identity",
    title: "Фірмовий стиль",
    description: "Кольори, шрифти, візитки й мінібрендбук з правилами, як це все використовувати.",
    icon: "identity",
    href: "/services#brand",
  },
  {
    id: "social",
    title: "Дизайн для соцмереж",
    description: "Аватарка й шаблони постів, які ви далі заповнюєте самі.",
    icon: "social",
    href: "/services#social",
  },
  {
    id: "website",
    title: "Сайт-візитка",
    description: "Одна сторінка з послугами, цінами й формою заявки.",
    icon: "website",
    href: "/services#website",
  },
];

/** Опції «Що потрібно» у формі заявки */
export const serviceOptions: { id: ServiceId; label: string }[] = [
  ...packages.map((p) => ({
    id: p.id,
    label: `Пакет «${p.name}» — від ${formatPrice(p.priceFrom)}`,
  })),
  { id: "logo", label: "Лише логотип" },
  { id: "identity", label: "Фірмовий стиль" },
  { id: "social", label: "Дизайн для соцмереж" },
  { id: "website", label: websiteService.name },
  ...extraServices.map((s) => ({ id: s.id, label: s.name })),
  { id: "unknown", label: "Ще не знаю — потрібна порада" },
];

export function formatPrice(value: number): string {
  // Ручне форматування (1 500) — однакове на сервері й у браузері, без розбіжностей гідрації
  const digits = String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return `${digits} ${currency}`;
}

/** «від 1 500 грн» або нейтральний текст, якщо ціни ще немає */
export function priceLabel(value: number | string): string {
  if (typeof value === "number") return `від ${formatPrice(value)}`;
  return isFilled(value) ? value : "ціну назвемо після брифу";
}

/** Термін або нейтральний текст, якщо його ще немає */
export function daysLabel(value: string): string {
  return isFilled(value) ? value : "уточнимо на брифі";
}

export function getServiceLabel(id: string): string {
  return serviceOptions.find((o) => o.id === id)?.label ?? "Не вказано";
}
