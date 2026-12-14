/**
 * ПОСЛУГИ, ПАКЕТИ Й ЦІНИ
 * ──────────────────────
 * Змінюйте ціни й склад пакетів тут — сайт оновиться автоматично
 * (головна, /services, форма заявки).
 */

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
  | "unknown";

export type Package = {
  id: Extract<ServiceId, "start" | "business" | "brand">;
  name: string;
  /** Коротко для картки на головній */
  summary: string;
  /** Що входить */
  includes: string[];
  priceFrom: number;
  /** Терміни (TODO: уточніть під свій процес) */
  timeline: string;
  revisions: string;
  formats: string;
  popular?: boolean;
};

export const currency = "грн";

export const packages: Package[] = [
  {
    id: "start",
    name: "Старт",
    summary: "Логотип для швидкого запуску",
    includes: ["Логотип", "2 концепти на вибір", "2 кола правок", "Файли PNG + SVG"],
    priceFrom: 1500,
    timeline: "від 3 робочих днів", // TODO: уточнити
    revisions: "2 кола правок",
    formats: "PNG, SVG",
  },
  {
    id: "business",
    name: "Бізнес",
    summary: "Логотип і базовий стиль для соцмереж",
    includes: [
      "Логотип (2–3 концепти)",
      "Фірмові кольори",
      "Підбір шрифтів",
      "Аватарка для соцмереж",
      "3 шаблони постів",
    ],
    priceFrom: 4000,
    timeline: "від 5 робочих днів", // TODO: уточнити
    revisions: "2 кола правок",
    formats: "PNG, SVG, PDF + шаблони для Canva/Figma", // TODO: уточнити
    popular: true,
  },
  {
    id: "brand",
    name: "Бренд",
    summary: "Повний фірмовий стиль під ключ",
    includes: [
      "Повний фірмовий стиль",
      "Мінібрендбук (PDF)",
      "Дизайн візиток",
      "Оформлення соцмереж",
    ],
    priceFrom: 8000,
    timeline: "від 10 робочих днів", // TODO: уточнити
    revisions: "2 кола правок",
    formats: "PNG, SVG, PDF, AI/Figma-джерела", // TODO: уточнити
  },
];

export type ExtraService = {
  id: Extract<ServiceId, "posts" | "banners" | "presentations" | "website">;
  name: string;
  description: string;
  icon: IconName;
  /** TODO: уточнити ціни */
  priceFrom: number;
};

export const extraServices: ExtraService[] = [
  {
    id: "posts",
    name: "Дизайн постів",
    description: "Пости й сторіс у вашому стилі",
    icon: "posts",
    priceFrom: 300, // TODO: уточнити
  },
  {
    id: "banners",
    name: "Банери",
    description: "Для реклами, сайту чи маркетплейсу",
    icon: "banner",
    priceFrom: 300, // TODO: уточнити
  },
  {
    id: "presentations",
    name: "Презентації",
    description: "Комерційні пропозиції й пітчі",
    icon: "presentation",
    priceFrom: 300, // TODO: уточнити
  },
  {
    id: "website",
    name: "Сайт-візитка",
    description: "Односторінковий сайт для бізнесу",
    icon: "website",
    priceFrom: 300, // TODO: уточнити
  },
];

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
    description: "Знак, який запам'ятовують. 2–3 концепти, векторні файли й права на логотип.",
    icon: "logo",
    href: "/services#start",
  },
  {
    id: "identity",
    title: "Фірмовий стиль",
    description: "Кольори, шрифти, візитки й мінібрендбук, щоб бренд виглядав цілісно всюди.",
    icon: "identity",
    href: "/services#brand",
  },
  {
    id: "social",
    title: "Дизайн для соцмереж",
    description: "Аватарка, шаблони постів і сторіс, хайлайти: Instagram, що продає.",
    icon: "social",
    href: "/services#business",
  },
  {
    id: "website",
    title: "Сайт-візитка",
    description: "Швидкий адаптивний сайт з формою заявки, щоб клієнти знаходили вас у Google.",
    icon: "website",
    href: "/services#extras",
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
  ...extraServices.map((s) => ({ id: s.id, label: s.name })),
  { id: "unknown", label: "Ще не знаю — потрібна порада" },
];

export function formatPrice(value: number): string {
  // Ручне форматування (1 500) — однакове на сервері й у браузері, без розбіжностей гідрації
  const digits = String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return `${digits} ${currency}`;
}

export function getServiceLabel(id: string): string {
  return serviceOptions.find((o) => o.id === id)?.label ?? "Не вказано";
}
