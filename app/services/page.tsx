import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { extraServices, formatPrice, packages } from "@/content/services";
import { OrderButton } from "@/components/form/OrderButton";
import { PageHeader } from "@/components/sections/PageHeader";
import { Process } from "@/components/sections/Process";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";
import { Icon, type IconKey } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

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
        eyebrow="Послуги"
        title={
          <>
            Пакети, які ростуть <span className="text-gradient">разом з вами</span>
          </>
        }
        lead="Почніть з логотипа й додавайте стиль і соцмережі, коли будете готові. Ціни — орієнтовні «від»: точну вартість назвемо після брифу."
      />

      <div className="container-site space-y-6 py-10">
        {packages.map((p, i) => (
          <Reveal key={p.id}>
            <section id={p.id} aria-labelledby={`${p.id}-title`} className="scroll-mt-28">
              <div className={cn("rounded-[2rem]", p.popular && "bg-brand p-px")}>
                <GlassCard
                  className={cn(
                    "grid gap-8 rounded-[2rem] p-6 sm:p-8 md:p-10 lg:grid-cols-[1fr_1.3fr_auto] lg:gap-12",
                    p.popular &&
                      "rounded-[calc(2rem-1px)] border-transparent [background:var(--color-surface)]",
                  )}
                >
                  <div>
                    <p className="font-mono text-xs text-muted">Пакет 0{i + 1}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-3">
                      <h2
                        id={`${p.id}-title`}
                        className="font-display text-3xl font-semibold md:text-4xl"
                      >
                        {p.name}
                      </h2>
                      {p.popular && <Badge tone="brand">Популярний</Badge>}
                    </div>
                    <p className="mt-3 text-muted">{p.summary}</p>
                    <p className="mt-6 flex items-baseline gap-2">
                      <span className="text-sm text-muted">від</span>
                      <span className="font-display text-4xl font-semibold">
                        {formatPrice(p.priceFrom)}
                      </span>
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-4 text-sm font-semibold">Що входить</h3>
                    <ul className="space-y-3 text-sm">
                      {p.includes.map((inc) => (
                        <li key={inc} className="flex gap-3">
                          <Icon name="check" size={18} className="mt-px shrink-0 text-cyan-soft" />
                          {inc}
                        </li>
                      ))}
                    </ul>
                    <dl className="mt-8 grid gap-4 border-t border-line pt-6 sm:grid-cols-3">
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

                  <div className="flex items-end lg:items-start">
                    <OrderButton
                      service={p.id}
                      variant={p.popular ? "primary" : "secondary"}
                      size="lg"
                      className="w-full lg:w-auto"
                    >
                      Замовити цей пакет
                    </OrderButton>
                  </div>
                </GlassCard>
              </div>
            </section>
          </Reveal>
        ))}

        <section id="extras" aria-labelledby="extras-title" className="scroll-mt-28 pt-10">
          <Reveal>
            <h2 id="extras-title" className="font-display text-2xl font-semibold md:text-3xl">
              Окремі послуги
            </h2>
            <p className="mt-3 max-w-2xl text-muted">
              Потрібно щось одне? Зробимо окремо — ціна залежить від обсягу, уточнимо після брифу.
            </p>
          </Reveal>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {extraServices.map((s, i) => (
              <Reveal as="li" key={s.id} delay={i * 0.06}>
                <GlassCard className="flex h-full flex-col gap-6 p-6 sm:flex-row sm:items-center md:p-7">
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl border border-line-strong bg-gradient-to-br from-cyan/20 to-violet/20">
                    <Icon name={s.icon} size={26} />
                  </span>
                  <div className="flex-1">
                    <h3 className="font-display text-lg font-semibold">{s.name}</h3>
                    <p className="mt-1 text-sm text-muted">{s.description}</p>
                    <p className="mt-2 text-sm font-semibold">від {formatPrice(s.priceFrom)}</p>
                  </div>
                  <OrderButton service={s.id} variant="secondary">
                    Замовити
                  </OrderButton>
                </GlassCard>
              </Reveal>
            ))}
          </ul>
        </section>
      </div>

      <Process />
    </>
  );
}
