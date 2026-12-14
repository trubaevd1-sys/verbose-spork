import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import {
  daysLabel,
  firstConceptsDays,
  formatPrice,
  packages,
  priceLabel,
  websiteService,
  type Package,
} from "@/content/services";
import { OrderButton } from "@/components/form/OrderButton";
import { PageHeader } from "@/components/sections/PageHeader";
import { Process } from "@/components/sections/Process";
import { ComparisonTable, ExtraServicesList, PricingNotes } from "@/components/sections/Pricing";
import { Icon, type IconKey } from "@/components/ui/Icon";

export const metadata: Metadata = pageMetadata({
  title: "Ціни на логотип і фірмовий стиль — від 1 500 грн",
  description:
    "Логотип від 1 500 грн, логотип і шаблони для Instagram від 4 000 грн, фірмовий стиль від 8 000 грн. Скільки концептів і правок, що входить, формати файлів і сайт-візитка.",
  path: "/services",
});

const facts: { icon: IconKey; label: string; value: (p: Package) => string }[] = [
  { icon: "clock", label: "Перші концепти", value: () => `через ${firstConceptsDays} робочі дні` },
  { icon: "clock", label: "Весь пакет", value: (p) => daysLabel(p.totalDays) },
  {
    icon: "refresh",
    label: "Концепти й правки",
    value: (p) => `${p.concepts} концепти, ${p.revisionRounds} кола правок`,
  },
  { icon: "file", label: "Формати", value: (p) => p.formats },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title={
          <>
            Почніть з логотипа,{" "}
            <em className="font-normal text-violet-soft italic">решту додасте потім</em>
          </>
        }
        lead="Три пакети, які доповнюють один одного. Ціни стартові: точну суму назвемо після брифу, до того як ви щось заплатите."
      />

      <div className="container-site pb-10">
        <ul className="border-t border-line">
          {packages.map((p) => (
            <li key={p.id} className="border-b border-line">
              <section
                id={p.anchor}
                aria-labelledby={`${p.id}-title`}
                className="grid scroll-mt-28 gap-8 py-12 md:py-16 lg:grid-cols-[1fr_1.4fr] lg:gap-16"
              >
                <div>
                  <h2
                    id={`${p.id}-title`}
                    className="font-display text-5xl font-medium tracking-tight md:text-6xl"
                  >
                    {p.name}
                  </h2>
                  <p className="mt-4 text-lg text-muted">{p.summary}</p>
                  <p className="mt-8 font-mono text-2xl">від {formatPrice(p.priceFrom)}</p>
                  <OrderButton service={p.id} size="lg" className="mt-8">
                    Замовити цей пакет
                  </OrderButton>
                </div>

                <div>
                  <h3 className="mb-4 text-sm font-semibold text-muted">Що входить</h3>
                  <ul className="space-y-3">
                    {p.includes.map((inc) => (
                      <li key={inc} className="flex gap-3 text-lg">
                        <Icon name="check" size={20} className="mt-1 shrink-0 text-violet-soft" />
                        {inc}
                      </li>
                    ))}
                  </ul>
                  <h3 className="mt-10 mb-4 text-sm font-semibold text-muted">
                    Що ви отримаєте на руки
                  </h3>
                  <ul className="space-y-2 text-muted">
                    {p.handover.map((h) => (
                      <li key={h} className="flex gap-3">
                        <Icon name="file" size={18} className="mt-0.5 shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <dl className="mt-10 grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
                    {facts.map((f) => (
                      <div key={f.label}>
                        <dt className="flex items-center gap-2 text-xs text-muted">
                          <Icon name={f.icon} size={14} />
                          {f.label}
                        </dt>
                        <dd className="mt-1 text-sm font-semibold">{f.value(p)}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </section>
            </li>
          ))}
        </ul>

        <section aria-labelledby="compare-title" className="pt-16">
          <h2 id="compare-title" className="font-display text-3xl font-medium md:text-4xl">
            Порівняння пакетів
          </h2>
          <ComparisonTable className="mt-8" />
          <PricingNotes className="mt-12" />
        </section>

        <section
          id="website"
          aria-labelledby="website-title"
          className="mt-16 grid scroll-mt-28 gap-8 border-y border-line py-12 md:py-16 lg:grid-cols-[1fr_1.4fr] lg:gap-16"
        >
          <div>
            <h2
              id="website-title"
              className="font-display text-5xl font-medium tracking-tight md:text-6xl"
            >
              {websiteService.name}
            </h2>
            <p
              className={
                typeof websiteService.priceFrom === "number"
                  ? "mt-8 font-mono text-2xl"
                  : "mt-8 text-lg text-muted"
              }
            >
              {priceLabel(websiteService.priceFrom)}
            </p>
            <OrderButton service="website" size="lg" className="mt-8">
              Замовити сайт
            </OrderButton>
          </div>
          <div>
            <p className="text-lg leading-relaxed">{websiteService.summary}</p>
            <dl className="mt-10 border-t border-line pt-6">
              <dt className="flex items-center gap-2 text-xs text-muted">
                <Icon name="clock" size={14} />
                Термін
              </dt>
              <dd className="mt-1 text-sm font-semibold">{daysLabel(websiteService.timeline)}</dd>
            </dl>
          </div>
        </section>

        <section id="extras" aria-label="Окремі послуги" className="max-w-3xl scroll-mt-28 pt-16">
          <ExtraServicesList />
        </section>
      </div>

      <div className="mt-16">
        <Process />
      </div>
    </>
  );
}
