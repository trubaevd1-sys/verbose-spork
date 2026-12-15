/**
 * ГОЛОВНИЙ КОНФІГ САЙТУ
 * ─────────────────────
 * Тут — назва, прапорці функцій, навігація, КОНТАКТИ (одне місце для всього сайту),
 * юридичні дані й SEO. Значення fill("…") — плейсхолдери: поки їх не заповнено,
 * відповідні кнопки й посилання на сайті не показуються.
 * Список усіх плейсхолдерів: npm run placeholders
 */

import { fill, isFilled } from "./placeholders";

export const siteConfig = {
  name: "Logo.Craft",
  /** Рік для копірайту у футері: береться автоматично в момент збірки сайту. */
  copyrightYear: new Date().getFullYear(),
  locale: "uk_UA",

  /** Прапорці функцій */
  features: {
    /** Блок відгуків. Показується, лише коли в content/testimonials.ts є хоча б один РЕАЛЬНИЙ відгук. */
    showTestimonials: true,
    /** Кнопка «Увійти» в header — для етапу 2 (кабінети). */
    showAuth: false,
  },

  seo: {
    defaultTitle: "Логотип для кав'ярні, салону чи ФОП — від 1 500 грн | Logo.Craft",
    titleTemplate: "%s | Logo.Craft",
    description:
      "Студія з трьох людей: логотипи, фірмовий стиль, шаблони для Instagram і сайти-візитки для малого бізнесу. Логотип від 1 500 грн, перші концепти через 3 робочі дні після брифу.",
    keywords: [
      "логотип",
      "розробка логотипу",
      "фірмовий стиль",
      "логотип для кав'ярні",
      "логотип для ФОП",
      "дизайн для Instagram",
      "сайт-візитка",
    ],
    /** Діапазон цін для schema.org (priceRange) */
    priceRange: "від 1 500 грн",
  },
} as const;

/** Головне меню */
export const mainNav = [
  { label: "Головна", href: "/" },
  { label: "Послуги", href: "/services" },
  { label: "Портфоліо", href: "/portfolio" },
  { label: "Про нас", href: "/about" },
  { label: "Контакти", href: "/contacts" },
] as const;

/** Нік у Telegram без @ (напр. logocraft_ua). Плейсхолдер = кнопки Telegram не показуються. */
const telegramUsername: string = fill("нік у Telegram без @, напр. logocraft_ua");
/** Нік в Instagram без @. Плейсхолдер = посилання на Instagram не показуються. */
const instagramUsername: string = fill("нік в Instagram без @");

/**
 * Контакти. Використовуються в кнопках, футері, формі заявки, JSON-LD.
 * Порожні або незаповнені значення на сайті не показуються.
 */
export const contacts = {
  telegram: {
    label: "Telegram",
    enabled: isFilled(telegramUsername),
    url: isFilled(telegramUsername) ? `https://t.me/${telegramUsername}` : "",
    handle: isFilled(telegramUsername) ? `@${telegramUsername}` : "",
  },
  instagram: {
    label: "Instagram",
    enabled: isFilled(instagramUsername),
    url: isFilled(instagramUsername) ? `https://instagram.com/${instagramUsername}` : "",
    handle: isFilled(instagramUsername) ? `@${instagramUsername}` : "",
  },
  email: ifFilled(fill("email студії, напр. hello@logocraft.com.ua")),
  /** Телефон у форматі +380…; порожньо = не показується. */
  phone: "",
  /** Хто й коли відповідає (екран «Дякуємо», CTA). */
  responseTime: "Алона відповість протягом 2 годин у робочий час",
  workingHours: ifFilled(fill("робочі години, напр. «Пн–Пт, 10:00–19:00»")),
};

/**
 * Профілі на інших майданчиках (футер, /contacts, JSON-LD sameAs).
 * Повне посилання; плейсхолдер = не показується.
 */
export const profiles: { label: string; url: string }[] = [
  { label: "Behance", url: fill("посилання на профіль Behance") },
  { label: "Freelancehunt", url: fill("посилання на профіль Freelancehunt") },
]
  .filter((p) => isFilled(p.url))
  .map((p) => ({ label: p.label, url: p.url }));

/** Посилання в Telegram на чат з нами; text — готовий текст повідомлення */
export function telegramLink(text?: string): string {
  if (!contacts.telegram.enabled) return "";
  return text ? `${contacts.telegram.url}?text=${encodeURIComponent(text)}` : contacts.telegram.url;
}

/** mailto: з темою й текстом */
export function emailLink(subject?: string, body?: string): string {
  if (!contacts.email) return "";
  const q = new URLSearchParams();
  if (subject) q.set("subject", subject);
  if (body) q.set("body", body);
  const qs = q.toString().replace(/\+/g, "%20");
  return `mailto:${contacts.email}${qs ? `?${qs}` : ""}`;
}

/**
 * Дані ФОП для юридичних сторінок (/offer, /privacy, /terms).
 * Поки fullName і taxId порожні, сторінки показують нейтральне формулювання без реквізитів
 * («Logo.Craft, фізична особа — підприємець; реквізити — у рахунку й договорі»).
 * Коли впишете справжні дані, вони автоматично з'являться в усіх трьох документах.
 */
export const legalEntity = {
  /** ПІБ ФОП, напр. «Іваненко Іван Іванович». Порожньо = нейтральне формулювання. */
  fullName: "",
  /** РНОКПП (ІПН). Порожньо = не показується. */
  taxId: "",
  /** Email для звернень щодо персональних даних. Порожньо = береться email студії (contacts.email). */
  email: "",
  /** Дата, з якої діють документи */
  effectiveDate: "15 грудня 2026 р.",
};

/** Способи оплати: оферта й FAQ */
export const paymentMethods =
  "переказ на банківську картку або на рахунок ФОП за реквізитами з рахунку";

/** Юридичні документи */
export const legalLinks = [
  { label: "Публічна оферта", href: "/offer" },
  { label: "Політика конфіденційності", href: "/privacy" },
  { label: "Умови використання", href: "/terms" },
] as const;

export const privacyPolicyHref = "/privacy";

function ifFilled(value: string): string {
  return isFilled(value) ? value : "";
}
