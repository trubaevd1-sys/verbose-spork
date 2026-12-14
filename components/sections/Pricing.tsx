import { sectionsCopy } from "@/content/home";
import { extraServices, formatPrice, packages } from "@/content/services";
import { OrderButton } from "@/components/form/OrderButton";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import { Section } from "./Section";

export function PricingCards() {
  return (
    <div className="grid gap-5 lg:grid-cols-3 lg:items-stretch">
      {packages.map((p, i) => (
        <Reveal key={p.id} delay={i * 0.08} className={cn(p.popular && "lg:-my-4")}>
          <div
            className={cn(
              "h-full rounded-[1.6rem]",
              p.popular && "bg-brand p-px shadow-[0_30px_80px_-30px_rgb(139_92_246/0.6)]",
            )}
          >
            <GlassCard
              className={cn(
                "flex h-full flex-col p-6 md:p-8",
                p.popular &&
                  "rounded-[calc(1.6rem-1px)] border-transparent [background:var(--color-surface)]",
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-2xl font-semibold">{p.name}</h3>
                {p.popular && <Badge tone="brand">Популярний</Badge>}
              </div>
              <p className="mt-2 text-sm text-muted">{p.summary}</p>
              <p className="mt-8 flex items-baseline gap-2">
                <span className="text-sm text-muted">від</span>
                <span className="font-display text-4xl font-semibold tracking-tight">
                  {formatPrice(p.priceFrom).replace(/ грн$/, "")}
                </span>
                <span className="text-sm text-muted">грн</span>
              </p>
              <ul className="mt-8 flex-1 space-y-3 border-t border-line pt-6 text-sm">
                {p.includes.map((inc) => (
                  <li key={inc} className="flex gap-3">
                    <Icon name="check" size={18} className="mt-px shrink-0 text-cyan-soft" />
                    {inc}
                  </li>
                ))}
              </ul>
              <OrderButton
                service={p.id}
                variant={p.popular ? "primary" : "secondary"}
                className="mt-8 w-full"
              >
                Замовити «{p.name}»
              </OrderButton>
            </GlassCard>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function ExtraServicesList() {
  return (
    <div className="rounded-3xl p-6 glass md:p-8">
      <div className="flex flex-col justify-between gap-2 md:flex-row md:items-baseline">
        <h3 className="font-display text-xl font-semibold">Окремі послуги</h3>
        <p className="text-sm text-muted">Ціна залежить від обсягу — уточнимо після брифу</p>
      </div>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {extraServices.map((s) => (
          <li key={s.id}>
            <OrderButton
              service={s.id}
              variant="ghost"
              className="h-full w-full justify-start! rounded-2xl! border border-line p-4! text-left whitespace-normal! hover:border-line-strong"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/5">
                <Icon name={s.icon} size={20} />
              </span>
              <span className="flex flex-col">
                <span className="text-sm font-semibold">{s.name}</span>
                <span className="text-xs font-normal text-muted">
                  від {formatPrice(s.priceFrom)}
                </span>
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
      <SectionHeading
        id="pricing-title"
        index="04"
        eyebrow={copy.eyebrow}
        title={copy.title}
        lead={copy.lead}
      />
      <div className="mt-14">
        <PricingCards />
      </div>
      <Reveal className="mt-8">
        <ExtraServicesList />
      </Reveal>
    </Section>
  );
}
