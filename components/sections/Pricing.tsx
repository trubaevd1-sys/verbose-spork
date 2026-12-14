import { sectionsCopy } from "@/content/home";
import { isFilled } from "@/content/placeholders";
import {
  daysLabel,
  extraServices,
  firstConceptsDays,
  formatPrice,
  guarantee,
  notIncluded,
  packages,
  priceLabel,
  revisionRules,
  urgentSurcharge,
} from "@/content/services";
import { OrderButton } from "@/components/form/OrderButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import { Section } from "./Section";

/** Пакети — простим прайс-листом: назва, що входить, ціна. Без «Популярного». */
export function PriceList() {
  return (
    <ul className="border-t border-line">
      {packages.map((p) => (
        <li key={p.id} className="border-b border-line">
          <div className="grid gap-x-8 gap-y-4 py-8 md:grid-cols-[12rem_1fr_auto] md:items-baseline md:py-10">
            <h3 className="font-display text-3xl font-medium md:text-4xl">{p.name}</h3>
            <div>
              <p className="text-fg">{p.summary}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.includes.join(" · ")}</p>
            </div>
            <div className="flex items-center justify-between gap-6 md:flex-col md:items-end md:gap-3">
              <p className="font-mono text-lg whitespace-nowrap">від {formatPrice(p.priceFrom)}</p>
              <OrderButton service={p.id} variant="secondary">
                Замовити
              </OrderButton>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Компактна таблиця порівняння пакетів. На вузьких екранах гортається вбік. */
export function ComparisonTable({ className }: { className?: string }) {
  const rows: { label: string; cell: (p: (typeof packages)[number]) => string }[] = [
    { label: "Концепти", cell: (p) => String(p.concepts) },
    { label: "Кола правок", cell: (p) => String(p.revisionRounds) },
    { label: "Перші концепти", cell: () => `через ${firstConceptsDays} робочі дні` },
    { label: "Весь пакет", cell: (p) => daysLabel(p.totalDays) },
    { label: "Що входить", cell: (p) => p.includes.join(", ") },
    { label: "Формати", cell: (p) => p.formats },
    { label: "Ціна", cell: (p) => `від ${formatPrice(p.priceFrom)}` },
  ];
  return (
    <div className={className}>
      <p className="mb-3 text-xs text-muted md:hidden" aria-hidden="true">
        Таблицю можна гортати вбік →
      </p>
      <div className="-mx-5 scroll-thin overflow-x-auto px-5 md:mx-0 md:px-0">
        <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
          <caption className="sr-only">Порівняння пакетів</caption>
          <thead>
            <tr className="border-b border-line-strong">
              <th scope="col" className="w-40 py-3 pr-4 font-normal text-muted">
                <span className="sr-only">Параметр</span>
              </th>
              {packages.map((p) => (
                <th key={p.id} scope="col" className="py-3 pr-4 font-display text-xl font-medium">
                  {p.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-b border-line align-top">
                <th scope="row" className="py-3 pr-4 font-normal text-muted">
                  {r.label}
                </th>
                {packages.map((p) => (
                  <td
                    key={p.id}
                    className={cn("py-3 pr-4", r.label === "Ціна" && "font-mono whitespace-nowrap")}
                  >
                    {r.cell(p)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** «Не входить», «Що таке коло правок» і гарантія (якщо вирішено її давати) */
export function PricingNotes({ className }: { className?: string }) {
  return (
    <div className={cn("grid gap-10 md:grid-cols-2", className)}>
      <div>
        <h3 className="text-lg font-semibold">{revisionRules.title}</h3>
        <p className="mt-2 leading-relaxed text-muted">{revisionRules.can}</p>
        <p className="mt-2 leading-relaxed text-muted">{revisionRules.cannot}</p>
      </div>
      <div>
        <h3 className="text-lg font-semibold">Не входить</h3>
        <p className="mt-2 leading-relaxed text-muted">
          {notIncluded.charAt(0).toUpperCase() + notIncluded.slice(1)}.
        </p>
        {isFilled(guarantee) && (
          <>
            <h3 className="mt-6 text-lg font-semibold">Гарантія</h3>
            <p className="mt-2 leading-relaxed text-muted">{guarantee}</p>
          </>
        )}
      </div>
    </div>
  );
}

export function ExtraServicesList() {
  return (
    <div>
      <h3 className="text-lg font-semibold">Окремо</h3>
      <p className="mt-1 text-sm text-muted">Ціна залежить від обсягу — уточнимо після брифу.</p>
      <ul className="mt-6 divide-y divide-line border-y border-line">
        {extraServices.map((s) => {
          const hasPrice = typeof s.priceFrom === "number";
          return (
            <li key={s.id}>
              <OrderButton
                service={s.id}
                variant="ghost"
                className="flex min-h-14 w-full justify-between gap-4 rounded-none px-0 py-4 text-left whitespace-normal hover:bg-transparent hover:text-violet-soft"
              >
                <span className="flex min-w-0 flex-col items-start gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
                  <span className="text-base font-semibold">{s.name}</span>
                  <span className="text-sm font-normal text-muted">{s.description}</span>
                </span>
                <span
                  className={cn(
                    "shrink-0 text-right text-sm font-normal",
                    hasPrice ? "font-mono whitespace-nowrap" : "max-w-[8.5rem] text-muted",
                  )}
                >
                  {priceLabel(s.priceFrom)}
                </span>
              </OrderButton>
            </li>
          );
        })}
      </ul>
      {isFilled(urgentSurcharge) && (
        <p className="mt-4 text-sm text-muted">Термінове виконання: {urgentSurcharge}.</p>
      )}
    </div>
  );
}

export function Pricing() {
  const copy = sectionsCopy.pricing;
  return (
    <Section id="pricing" labelledBy="pricing-title">
      <SectionHeading id="pricing-title" title={copy.title} lead={copy.lead} />
      <div className="mt-12">
        <PriceList />
      </div>
      <ComparisonTable className="mt-12" />
      <PricingNotes className="mt-12" />
      <div className="mt-14 max-w-3xl">
        <ExtraServicesList />
      </div>
    </Section>
  );
}
