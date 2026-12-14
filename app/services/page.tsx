import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { formatPrice, packages } from "@/content/services";
import { OrderButton } from "@/components/form/OrderButton";
import { PageHeader } from "@/components/sections/PageHeader";
import { Process } from "@/components/sections/Process";
import { ExtraServicesList } from "@/components/sections/Pricing";
import { Icon, type IconKey } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = pageMetadata({
  title: "Послуги та ціни",
  description:
    "Пакети «Старт», «Бізнес» і «Бренд»: логотип, фірмовий стиль, оформлення соцмереж. Що входить, терміни, правки, формати файлів і ціни від 1 500 грн.",
  path: "/services",
});

const facts: { icon: IconKey; label: string; key: "timeline" | "revisions" | "formats" }[] = [
  { icon: "clock", label: "Терміни", key: "timeline" },
  { icon: "refresh", label: "Правки", key: "revisions" },
  { icon: "file", label: "Формати", key: "formats" },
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
            <Reveal as="li" key={p.id} className="border-b border-line">
              <section
                id={p.id}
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
                  <dl className="mt-10 grid gap-6 border-t border-line pt-6 sm:grid-cols-3">
                    {facts.map((f) => (
                      <div key={f.key}>
                        <dt className="flex items-center gap-2 text-xs text-muted">
                          <Icon name={f.icon} size={14} />
                          {f.label}
                        </dt>
                        <dd className="mt-1 text-sm font-semibold">{p[f.key]}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </section>
            </Reveal>
          ))}
        </ul>

        <section id="extras" aria-label="Окремі послуги" className="max-w-3xl scroll-mt-28 pt-16">
          <Reveal>
            <ExtraServicesList />
          </Reveal>
        </section>
      </div>

      <div className="mt-16">
        <Process />
      </div>
    </>
  );
}
