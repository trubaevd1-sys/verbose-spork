/**
 * ГОЛОВНИЙ КОНФІГ САЙТУ
 * ─────────────────────
 * Тут — назва, прапорці функцій, навігація, соцмережі, документи й SEO.
 * Усе, що позначено TODO, треба заповнити реальними даними.
 * Порожній рядок ("") = дані ще не надані → елемент не показується
 * або замінюється плейсхолдером.
 */

export const siteConfig = {
  name: "Logo.Craft",
  version: "BETA v0.1",
  tagline: "Створюй • Розвивай • Зростай",
  /** Рік для копірайту у футері: береться автоматично в момент збірки сайту. */
  copyrightYear: new Date().getFullYear(),
  locale: "uk_UA",

  /** Прапорці функцій */
  features: {
    /** Блок відгуків. Вмикайте лише коли з'являться РЕАЛЬНІ відгуки (content/testimonials.ts). */
    showTestimonials: false,
    /** Кнопка «Увійти» в header — для етапу 2 (кабінети). */
    showAuth: false,
  },

  seo: {
    defaultTitle: "Logo.Craft — логотипи й фірмовий стиль для малого бізнесу",
    titleTemplate: "%s — Logo.Craft",
    description:
      "Українська диджитал-студія: логотипи, фірмовий стиль, дизайн для соцмереж і сайти-візитки для малого бізнесу, ФОПів, кав'ярень, салонів і блогерів. Перший концепт — за 3 дні.",
    keywords: [
      "логотип",
      "розробка логотипу",
      "фірмовий стиль",
      "брендинг",
      "дизайн для Instagram",
      "сайт-візитка",
      "дизайн-студія Україна",
    ],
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

/**
 * Соцмережі й контакти.
 * TODO: вкажіть реальні посилання. Поки що стоять загальні адреси без акаунта.
 */
export const contacts = {
  telegram: {
    label: "Telegram",
    /** TODO: https://t.me/<ваш_нік> */
    url: "https://t.me/",
    /** TODO: @нік для відображення, напр. "@logocraft". Порожньо = показуємо «Telegram». */
    handle: "",
  },
  instagram: {
    label: "Instagram",
    /** TODO: https://instagram.com/<ваш_нік> */
    url: "https://instagram.com/",
    /** TODO: @нік */
    handle: "",
  },
  /** TODO: email студії, напр. hello@logocraft.com.ua. Порожньо = не показується. */
  email: "",
  /** TODO: телефон у форматі +380…; порожньо = не показується. */
  phone: "",
  /** Графік відповіді (використовується в екрані «Дякуємо»). */
  responseTime: "Ми відповімо протягом 2 годин у робочий час",
  /** TODO: уточніть робочі години. */
  workingHours: "Пн–Пт, 10:00–19:00",
} as const;

/**
 * Юридичні документи.
 * TODO: створіть сторінки/файли й замініть "#" на реальні посилання.
 */
export const legalLinks = [
  { label: "Публічна оферта", href: "#" /* TODO */ },
  { label: "Політика конфіденційності", href: "#" /* TODO */ },
  { label: "Умови використання", href: "#" /* TODO */ },
] as const;

export const privacyPolicyHref = legalLinks[1].href;
