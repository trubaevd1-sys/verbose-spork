"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useState, type FormEvent, type ReactNode } from "react";
import {
  budgetOptions,
  contactMethods,
  deadlineOptions,
  formCopy,
  type ContactMethod,
} from "@/content/form";
import { getServiceLabel, serviceOptions, type ServiceId } from "@/content/services";
import { contacts, emailLink, privacyPolicyHref, telegramLink } from "@/content/site";
import { Button, ExternalButton } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { isStaticExport, withBase } from "@/lib/base-path";
import { sendViaWeb3Forms, web3formsKey } from "@/lib/web3forms";
import { fieldErrors, leadSchema, LIMITS, type Lead } from "@/lib/lead-schema";
import { cn } from "@/lib/cn";

type Props = {
  defaultService?: ServiceId;
  titleId?: string;
  /** Компактний вигляд для модалки */
  compact?: boolean;
  onClose?: () => void;
};

type FormState = {
  name: string;
  contactMethod: ContactMethod;
  contact: string;
  service: ServiceId | "";
  business: string;
  budget: string;
  deadline: string;
  comment: string;
  consent: boolean;
  website: string;
};

type Status =
  "idle" | "submitting" | "success" | "error" | "rate_limited" | "sent_telegram" | "manual";

/** Текст заявки для ручної відправки в Telegram (статичний режим, GitHub Pages) */
function leadToText(lead: Lead): string {
  const method = contactMethods.find((m) => m.id === lead.contactMethod)?.label ?? "";
  return [
    "Заявка з сайту Logo.Craft",
    `Ім'я: ${lead.name}`,
    `Контакт (${method}): ${lead.contact}`,
    `Що потрібно: ${getServiceLabel(lead.service)}`,
    lead.business && `Бізнес: ${lead.business}`,
    lead.budget && `Бюджет: ${lead.budget}`,
    lead.deadline && `Терміни: ${lead.deadline}`,
    lead.comment && `Коментар: ${lead.comment}`,
  ]
    .filter(Boolean)
    .join("\n");
}

const inputCls =
  "w-full min-h-12 rounded-2xl border border-line-strong bg-bg/60 px-4 py-3 text-base text-fg placeholder:text-muted/60 transition-colors outline-none hover:border-white/25 focus:border-cyan-soft focus:ring-2 focus:ring-cyan/30 aria-[invalid=true]:border-danger";

export function LeadForm({ defaultService, titleId, compact = false, onClose }: Props) {
  const pathname = usePathname();
  const uid = useId();
  const fid = (name: string) => `${uid}-${name}`;

  const [values, setValues] = useState<FormState>({
    name: "",
    contactMethod: "telegram",
    contact: "",
    service: defaultService ?? "",
    business: "",
    budget: "",
    deadline: "",
    comment: "",
    consent: false,
    website: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  /** Текст заявки для ручної відправки (статичний режим) */
  const [leadText, setLeadText] = useState("");
  const [copied, setCopied] = useState(false);

  const payload = (v: FormState) => ({ ...v, page: pathname || "/" });

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    const next = { ...values, [key]: value };
    setValues(next);
    // Живе оновлення підказок лише для полів, де вже є помилка
    if (errors[key] || (key === "contactMethod" && errors.contact)) {
      const res = leadSchema.safeParse(payload(next));
      const fe = res.success ? {} : fieldErrors(res.error);
      setErrors((prevErr) => {
        const copy = { ...prevErr };
        for (const k of [key, "contact"] as string[]) {
          if (fe[k]) copy[k] = fe[k];
          else delete copy[k];
        }
        return copy;
      });
    }
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const res = leadSchema.safeParse(payload(values));
    if (!res.success) {
      const fe = fieldErrors(res.error);
      setErrors(fe);
      const firstKey = Object.keys(fe)[0];
      const el = document.getElementById(fid(firstKey));
      el?.focus();
      return;
    }
    setErrors({});
    if (isStaticExport && web3formsKey) {
      // GitHub Pages + Web3Forms: заявка надсилається одразу й приходить студії на email
      if (res.data.website) {
        setStatus("success");
        return;
      }
      const text = leadToText(res.data);
      setLeadText(text);
      setStatus("submitting");
      const sent = await sendViaWeb3Forms({
        subject: `Заявка з сайту Logo.Craft: ${getServiceLabel(res.data.service)}`,
        name: res.data.name,
        message: text,
        replyTo: res.data.contactMethod === "email" ? res.data.contact : undefined,
      });
      // Не вдалося (немає мережі, ліміт сервісу) → показуємо ручні способи з готовим текстом
      setStatus(sent ? "success" : "manual");
      return;
    }
    if (isStaticExport) {
      // GitHub Pages без Web3Forms: сервера немає → відкриваємо Telegram з готовим текстом заявки
      if (res.data.website) return;
      const text = leadToText(res.data);
      setLeadText(text);
      if (contacts.telegram.enabled) {
        // Відкриваємо синхронно, у межах натискання кнопки, інакше браузер заблокує вікно
        window.open(telegramLink(text), "_blank", "noopener,noreferrer");
        setStatus("sent_telegram");
      } else {
        setStatus("manual");
      }
      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
      } catch {
        // буфер обміну недоступний — текст видно на екрані
      }
      return;
    }
    setStatus("submitting");
    try {
      const r = await fetch(withBase("/api/lead"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(res.data),
      });
      if (r.ok) {
        setStatus("success");
        return;
      }
      if (r.status === 429) {
        setStatus("rate_limited");
        return;
      }
      if (r.status === 422) {
        const data: unknown = await r.json().catch(() => null);
        if (
          data &&
          typeof data === "object" &&
          "fields" in data &&
          data.fields &&
          typeof data.fields === "object"
        ) {
          setErrors(data.fields as Record<string, string>);
          setStatus("idle");
          return;
        }
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  const pad = compact ? "p-6 pt-8 sm:p-8" : "p-6 sm:p-8 md:p-10";

  const mailSubject = "Заявка з сайту Logo.Craft";
  const copyLead = () => {
    navigator.clipboard?.writeText(leadText).then(
      () => setCopied(true),
      () => setCopied(false),
    );
  };

  if (status === "sent_telegram") {
    return (
      <div className={cn(pad, "py-14 text-center")} role="status" aria-live="polite">
        <div className="mx-auto mb-6 grid size-16 place-items-center rounded-full bg-telegram text-bg">
          <Icon name="telegram" size={28} />
        </div>
        <h2 id={titleId} className="font-display text-2xl font-semibold md:text-3xl">
          Дякуємо, {contacts.responseTime}
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-muted">
          Ми відкрили Telegram з текстом заявки: залишилося натиснути «Надіслати».
          {copied && " Текст також скопійовано, на випадок якщо чат відкрився порожнім."}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ExternalButton href={telegramLink(leadText)} variant="telegram">
            <Icon name="telegram" size={18} />
            Відкрити Telegram ще раз
          </ExternalButton>
          {onClose && (
            <Button variant="secondary" onClick={onClose}>
              Закрити
            </Button>
          )}
        </div>
        <div className="mx-auto mt-8 max-w-md border-t border-line pt-6">
          <p className="text-sm text-muted">Telegram не відкрився?</p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            {contacts.email && (
              <ExternalButton href={emailLink(mailSubject, leadText)} variant="secondary">
                <Icon name="mail" size={18} />
                Надіслати на email
              </ExternalButton>
            )}
            <Button variant="secondary" onClick={copyLead}>
              {copied ? "Текст скопійовано" : "Скопіювати текст"}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (status === "manual") {
    return (
      <div className={cn(pad, "py-10")} role="status" aria-live="polite">
        <h2 id={titleId} className="font-display text-2xl font-semibold md:text-3xl">
          Заявку підготовлено
        </h2>
        <p className="mt-3 max-w-md text-muted">
          {contacts.telegram.enabled || contacts.email
            ? "Надішліть її нам у Telegram або на email — текст уже заповнено."
            : "Скопіюйте текст і надішліть нам будь-яким зручним способом."}{" "}
          {contacts.responseTime}.
        </p>
        <textarea
          readOnly
          value={leadText}
          rows={6}
          aria-label="Текст заявки"
          className={cn(inputCls, "mt-6 min-h-36 font-mono text-sm")}
        />
        <div className="mt-6 flex flex-wrap gap-3">
          {contacts.telegram.enabled && (
            <ExternalButton href={telegramLink(leadText)} variant="telegram">
              <Icon name="telegram" size={18} />
              Надіслати в Telegram
            </ExternalButton>
          )}
          {contacts.email && (
            <ExternalButton href={emailLink(mailSubject, leadText)}>
              <Icon name="mail" size={18} />
              Надіслати на email
            </ExternalButton>
          )}
          <Button variant="secondary" onClick={copyLead}>
            {copied ? "Текст скопійовано" : "Скопіювати текст"}
          </Button>
          {onClose && (
            <Button variant="secondary" onClick={onClose}>
              Закрити
            </Button>
          )}
        </div>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div className={cn(pad, "py-14 text-center")} role="status" aria-live="polite">
        <div className="mx-auto mb-6 grid size-16 place-items-center rounded-full bg-fg text-bg">
          <Icon name="check" size={30} />
        </div>
        <h2 id={titleId} className="font-display text-2xl font-semibold md:text-3xl">
          {formCopy.successTitle}
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-muted">{formCopy.successText}</p>
        {onClose && (
          <Button variant="secondary" className="mt-8" onClick={onClose}>
            Закрити
          </Button>
        )}
      </div>
    );
  }

  if (status === "error" || status === "rate_limited") {
    return (
      <div className={cn(pad, "py-14 text-center")} role="alert">
        <div className="mx-auto mb-6 grid size-16 place-items-center rounded-full border border-danger/50 text-danger">
          <Icon name="close" size={28} />
        </div>
        <h2 id={titleId} className="font-display text-2xl font-semibold">
          {formCopy.errorTitle}
        </h2>
        <p className="mx-auto mt-3 max-w-md text-muted">
          {status === "rate_limited" ? formCopy.rateLimited : formCopy.errorText}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {contacts.telegram.enabled && (
            <ExternalButton href={contacts.telegram.url} variant="telegram">
              <Icon name="telegram" size={18} />
              Написати в Telegram
            </ExternalButton>
          )}
          {contacts.email && (
            <ExternalButton href={emailLink(mailSubject)} variant="secondary">
              <Icon name="mail" size={18} />
              {contacts.email}
            </ExternalButton>
          )}
          {status === "error" && (
            <Button variant="secondary" onClick={() => setStatus("idle")}>
              <Icon name="refresh" size={18} />
              Спробувати ще раз
            </Button>
          )}
        </div>
      </div>
    );
  }

  const method = contactMethods.find((m) => m.id === values.contactMethod) ?? contactMethods[0];
  const submitting = status === "submitting";

  return (
    <form noValidate onSubmit={onSubmit} className={pad} aria-busy={submitting}>
      <div className="mb-8 pr-10">
        <h2 id={titleId} className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
          {formCopy.title}
        </h2>
        <p className="mt-2 text-muted">{formCopy.lead}</p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Field id={fid("name")} label="Ім'я" required error={errors.name}>
          <input
            id={fid("name")}
            data-autofocus
            className={inputCls}
            autoComplete="name"
            maxLength={LIMITS.name}
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${fid("name")}-err` : undefined}
            aria-required="true"
            placeholder="Як до вас звертатися"
          />
        </Field>

        <Field id={fid("service")} label="Що потрібно" required error={errors.service}>
          <div className="relative">
            <select
              id={fid("service")}
              className={cn(inputCls, "appearance-none pr-11", !values.service && "text-muted/80")}
              value={values.service}
              onChange={(e) => set("service", e.target.value as ServiceId)}
              aria-invalid={!!errors.service}
              aria-describedby={errors.service ? `${fid("service")}-err` : undefined}
              aria-required="true"
            >
              <option value="" disabled>
                Оберіть пакет або послугу
              </option>
              {serviceOptions.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </select>
            <Icon
              name="arrow-right"
              size={16}
              className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 rotate-90 text-muted"
            />
          </div>
        </Field>

        <fieldset className="md:col-span-2">
          <legend className="mb-2 text-sm font-semibold">
            Як з вами зв&apos;язатися <span className="text-cyan-soft">*</span>
          </legend>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div
              role="radiogroup"
              aria-label="Спосіб зв'язку"
              className="flex shrink-0 gap-1 rounded-2xl border border-line-strong bg-bg/60 p-1"
            >
              {contactMethods.map((m) => (
                <label
                  key={m.id}
                  className={cn(
                    "flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-xl px-3 text-sm font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-cyan-soft sm:flex-none",
                    values.contactMethod === m.id
                      ? "bg-white/10 text-fg"
                      : "text-muted hover:text-fg",
                  )}
                >
                  <input
                    type="radio"
                    name={fid("contactMethod")}
                    value={m.id}
                    checked={values.contactMethod === m.id}
                    onChange={() => set("contactMethod", m.id)}
                    className="sr-only"
                  />
                  {m.label}
                </label>
              ))}
            </div>
            <div className="flex-1">
              <label htmlFor={fid("contact")} className="sr-only">
                {method.label}
              </label>
              <input
                id={fid("contact")}
                className={inputCls}
                type={method.id === "email" ? "email" : method.id === "phone" ? "tel" : "text"}
                inputMode={method.id === "phone" ? "tel" : method.id === "email" ? "email" : "text"}
                autoComplete={
                  method.id === "email" ? "email" : method.id === "phone" ? "tel" : "off"
                }
                maxLength={LIMITS.contact}
                value={values.contact}
                onChange={(e) => set("contact", e.target.value)}
                aria-invalid={!!errors.contact}
                aria-describedby={errors.contact ? `${fid("contact")}-err` : undefined}
                aria-required="true"
                placeholder={method.placeholder}
              />
            </div>
          </div>
          <FieldError id={`${fid("contact")}-err`} message={errors.contact} />
        </fieldset>

        <details className="group md:col-span-2">
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 text-sm font-semibold select-none [&::-webkit-details-marker]:hidden">
            <Icon
              name="arrow-right"
              size={16}
              className="text-muted transition-transform group-open:rotate-90"
            />
            {formCopy.moreLabel}
          </summary>
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            <Field
              id={fid("business")}
              label="Назва та сфера бізнесу"
              error={errors.business}
              className="md:col-span-2"
            >
              <input
                id={fid("business")}
                className={inputCls}
                autoComplete="organization"
                maxLength={LIMITS.business}
                value={values.business}
                onChange={(e) => set("business", e.target.value)}
                aria-invalid={!!errors.business}
                placeholder="Напр.: кав'ярня «Ранок», Київ"
              />
            </Field>

            <ChipGroup
              label="Бюджет"
              name={fid("budget")}
              options={budgetOptions}
              value={values.budget}
              onChange={(v) => set("budget", v)}
            />
            <ChipGroup
              label="Бажані терміни"
              name={fid("deadline")}
              options={deadlineOptions}
              value={values.deadline}
              onChange={(v) => set("deadline", v)}
            />

            <Field
              id={fid("comment")}
              label="Коментар"
              error={errors.comment}
              className="md:col-span-2"
            >
              <textarea
                id={fid("comment")}
                className={cn(inputCls, "min-h-28 resize-y")}
                maxLength={LIMITS.comment}
                value={values.comment}
                onChange={(e) => set("comment", e.target.value)}
                aria-invalid={!!errors.comment}
                placeholder="Що важливо врахувати? Посилання на референси, побажання щодо стилю…"
                rows={4}
              />
            </Field>
          </div>
        </details>

        {/* Honeypot — приховано від людей і скрінрідерів */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={fid("website")}>Не заповнюйте це поле</label>
          <input
            id={fid("website")}
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(e) => set("website", e.target.value)}
          />
        </div>

        <div className="md:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 text-sm text-muted">
            <input
              id={fid("consent")}
              type="checkbox"
              checked={values.consent}
              onChange={(e) => set("consent", e.target.checked)}
              aria-invalid={!!errors.consent}
              aria-describedby={errors.consent ? `${fid("consent")}-err` : undefined}
              aria-required="true"
              className="mt-0.5 size-5 shrink-0 cursor-pointer accent-violet"
            />
            <span>
              Погоджуюсь з{" "}
              <Link
                href={privacyPolicyHref}
                className="text-fg underline decoration-violet-soft/60 underline-offset-4 hover:decoration-violet-soft"
              >
                політикою конфіденційності
              </Link>{" "}
              <span className="text-cyan-soft">*</span>
            </span>
          </label>
          <FieldError id={`${fid("consent")}-err`} message={errors.consent} />
        </div>
      </div>

      <div className="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" disabled={submitting} className="sm:min-w-56">
          {submitting ? (
            <>
              <span
                className="size-4 animate-spin rounded-full border-2 border-bg/30 border-t-bg"
                aria-hidden="true"
              />
              {formCopy.submitting}
            </>
          ) : (
            <>
              {isStaticExport && !web3formsKey && contacts.telegram.enabled
                ? "Надіслати через Telegram"
                : formCopy.submit}
              <Icon name="arrow-right" size={18} />
            </>
          )}
        </Button>
        {contacts.telegram.enabled && (
          <p className="text-xs text-muted">
            Або напишіть одразу в{" "}
            <a
              href={contacts.telegram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-telegram hover:underline"
            >
              Telegram
            </a>
          </p>
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        {submitting ? formCopy.submitting : ""}
      </p>
    </form>
  );
}

function Field({
  id,
  label,
  required,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">
        {label} {required && <span className="text-cyan-soft">*</span>}
      </label>
      {children}
      <FieldError id={`${id}-err`} message={error} />
    </div>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-sm text-danger">
      <span aria-hidden="true">!</span>
      {message}
    </p>
  );
}

function ChipGroup({
  label,
  name,
  options,
  value,
  onChange,
}: {
  label: string;
  name: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o}
            className={cn(
              "flex min-h-11 cursor-pointer items-center rounded-full border px-3.5 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-cyan-soft",
              value === o
                ? "border-transparent bg-fg font-semibold text-bg"
                : "border-line-strong text-muted hover:border-white/30 hover:text-fg",
            )}
          >
            <input
              type="radio"
              name={name}
              value={o}
              checked={value === o}
              onChange={() => onChange(o)}
              onClick={() => value === o && onChange("")}
              className="sr-only"
            />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
