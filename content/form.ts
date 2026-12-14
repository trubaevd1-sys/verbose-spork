/**
 * ТЕКСТИ Й ОПЦІЇ ФОРМИ ЗАЯВКИ
 * (список послуг береться з content/services.ts)
 */

export const contactMethods = [
  { id: "telegram", label: "Telegram", placeholder: "@username" },
  { id: "phone", label: "Телефон", placeholder: "+380 XX XXX XX XX" },
  { id: "email", label: "Email", placeholder: "name@example.com" },
] as const;

export type ContactMethod = (typeof contactMethods)[number]["id"];

export const budgetOptions = [
  "До 2 000 грн",
  "2 000 – 5 000 грн",
  "5 000 – 10 000 грн",
  "Понад 10 000 грн",
  "Ще не визначились",
] as const;

export const deadlineOptions = [
  "Терміново (1–3 дні)",
  "Протягом тижня",
  "2–3 тижні",
  "Не поспішаю",
] as const;

export const formCopy = {
  title: "Заявка на проєкт",
  lead: "Три поля, і ми напишемо вам з питаннями й орієнтовною ціною.",
  moreLabel: "Розповісти більше (необов'язково)",
  submit: "Надіслати заявку",
  submitting: "Надсилаємо…",
  successTitle: "Дякуємо!",
  successText: "Алона відповість протягом 2 годин у робочий час.",
  errorTitle: "Не вдалося надіслати заявку",
  errorText: "Схоже, щось пішло не так. Спробуйте ще раз або напишіть нам напряму.",
  rateLimited: "Забагато заявок з цього пристрою. Спробуйте пізніше або напишіть нам напряму.",
};
