import { z } from "zod";
import { budgetOptions, contactMethods, deadlineOptions } from "@/content/form";
import { serviceOptions } from "@/content/services";

/** Ліміти довжини полів (і в браузері, і на сервері) */
export const LIMITS = {
  name: 80,
  contact: 120,
  business: 160,
  comment: 1500,
} as const;

const contactMethodIds = contactMethods.map((m) => m.id) as [string, ...string[]];
const serviceIds = serviceOptions.map((s) => s.id) as [string, ...string[]];

const optionalEnum = (values: readonly string[]) =>
  z
    .string()
    .trim()
    .refine((v) => v === "" || values.includes(v), { message: "Оберіть варіант зі списку" });

export const leadSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Вкажіть ім'я (мінімум 2 символи)")
      .max(LIMITS.name, `Не більше ${LIMITS.name} символів`),
    contactMethod: z.enum(contactMethodIds, { message: "Оберіть спосіб зв'язку" }),
    contact: z
      .string()
      .trim()
      .min(3, "Вкажіть, як з вами зв'язатися")
      .max(LIMITS.contact, `Не більше ${LIMITS.contact} символів`),
    service: z.enum(serviceIds, { message: "Оберіть послугу" }),
    business: z.string().trim().max(LIMITS.business, `Не більше ${LIMITS.business} символів`),
    budget: optionalEnum(budgetOptions),
    deadline: optionalEnum(deadlineOptions),
    comment: z.string().trim().max(LIMITS.comment, `Не більше ${LIMITS.comment} символів`),
    consent: z.literal(true, { message: "Потрібна згода з політикою конфіденційності" }),
    /** Сторінка, з якої надіслано (заповнюється автоматично) */
    page: z.string().trim().max(200).default("/"),
    /** Honeypot: люди це поле не бачать, боти — заповнюють */
    website: z.string().max(200).optional(),
  })
  .superRefine((data, ctx) => {
    const value = data.contact;
    const fail = (message: string) => ctx.addIssue({ code: "custom", path: ["contact"], message });
    if (data.contactMethod === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      fail("Схоже, email введено з помилкою");
    }
    if (data.contactMethod === "phone" && !/^\+?[\d\s()-]{9,20}$/.test(value)) {
      fail("Вкажіть номер у форматі +380 XX XXX XX XX");
    }
    if (
      data.contactMethod === "telegram" &&
      !/^(@?[A-Za-z0-9_]{4,32}|\+?[\d\s()-]{9,20}|https?:\/\/t\.me\/\S+)$/.test(value)
    ) {
      fail("Вкажіть @username або номер телефону");
    }
  });

export type LeadInput = z.input<typeof leadSchema>;
export type Lead = z.output<typeof leadSchema>;

/** Перетворює помилки zod на { поле: повідомлення } */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
