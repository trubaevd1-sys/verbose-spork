import type { NextRequest } from "next/server";
import { contactMethods } from "@/content/form";
import { getServiceLabel } from "@/content/services";
import { siteConfig } from "@/content/site";
import { describeDevice } from "@/lib/device";
import { escapeHtml } from "@/lib/escape-html";
import { fieldErrors, leadSchema, type Lead } from "@/lib/lead-schema";
import { rateLimit } from "@/lib/rate-limit";
import { sendTelegramMessage } from "@/lib/telegram";

const RATE_LIMIT = { limit: 3, windowMs: 60 * 60 * 1000 }; // 3 заявки / година / IP
const MAX_BODY_BYTES = 16 * 1024;

function clientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

function kyivNow(): string {
  return new Intl.DateTimeFormat("uk-UA", {
    timeZone: "Europe/Kyiv",
    dateStyle: "long",
    timeStyle: "short",
  }).format(new Date());
}

function buildMessage(lead: Lead, device: string, pageUrl: string): string {
  const e = escapeHtml;
  const method =
    contactMethods.find((m) => m.id === lead.contactMethod)?.label ?? lead.contactMethod;
  const row = (label: string, value: string) => `<b>${label}:</b> ${value ? e(value) : "—"}`;

  return [
    `🆕 <b>Нова заявка — ${e(siteConfig.name)}</b>`,
    "",
    row("Ім'я", lead.name),
    row(`Контакт (${method})`, lead.contact),
    row("Що потрібно", getServiceLabel(lead.service)),
    row("Бізнес", lead.business),
    row("Бюджет", lead.budget),
    row("Терміни", lead.deadline),
    row("Коментар", lead.comment),
    "",
    row("🕒 Дата (Київ)", kyivNow()),
    row("📄 Сторінка", pageUrl),
    row("📱 Пристрій", device),
  ].join("\n");
}

export async function POST(req: NextRequest) {
  // 1. Розмір запиту
  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) {
    return Response.json({ ok: false, error: "too_large" }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return Response.json({ ok: false, error: "bad_json" }, { status: 400 });
  }

  // 2. Валідація
  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { ok: false, error: "validation", fields: fieldErrors(parsed.error) },
      { status: 422 },
    );
  }
  const lead = parsed.data;

  // 3. Honeypot: бот заповнив приховане поле → вдаємо успіх, нічого не надсилаємо
  if (lead.website) {
    return Response.json({ ok: true });
  }

  // 4. Rate-limit
  const limited = rateLimit(`lead:${clientIp(req)}`, RATE_LIMIT);
  if (!limited.ok) {
    return Response.json(
      { ok: false, error: "rate_limited" },
      { status: 429, headers: { "Retry-After": String(limited.retryAfterSec) } },
    );
  }

  // 5. Telegram
  const page = lead.page.startsWith("/") ? lead.page : "/";
  const pageUrl = `${req.nextUrl.origin}${page}`;
  const message = buildMessage(lead, describeDevice(req.headers.get("user-agent")), pageUrl);
  const sent = await sendTelegramMessage(message);

  if (!sent.ok) {
    console.error("[lead] Telegram error:", sent.error);
    return Response.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
