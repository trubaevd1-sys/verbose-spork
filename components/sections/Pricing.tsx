import { sectionsCopy } from "@/content/home";
import { extraServices, formatPrice, packages } from "@/content/services";
import { OrderButton } from "@/components/form/OrderButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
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

export function ExtraServicesList() {
  return (
    <div>
      <h3 className="text-lg font-semibold">Окремо</h3>
      <p className="mt-1 text-sm text-muted">Ціна залежить від обсягу — уточнимо після брифу.</p>
      <ul className="mt-6 divide-y divide-line border-y border-line">
        {extraServices.map((s) => (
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
              <span className="shrink-0 font-mono text-sm font-normal whitespace-nowrap">
                від {formatPrice(s.priceFrom)}
              </span>
            </OrderButton>
          </li>
        ))}
      </ul>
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
      <div className="mt-14 max-w-3xl">
        <ExtraServicesList />
      </div>
    </Section>
  );
}
