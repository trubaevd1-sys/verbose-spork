import Link from "next/link";
import { sectionsCopy } from "@/content/home";
import { serviceAreas } from "@/content/services";
import { GlassCard } from "@/components/ui/GlassCard";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Section } from "./Section";

export function Services() {
  const copy = sectionsCopy.services;
  return (
    <Section id="services" labelledBy="services-title">
      <SectionHeading
        id="services-title"
        index="01"
        eyebrow={copy.eyebrow}
        title={copy.title}
        lead={copy.lead}
      />
      <div className="mt-12 grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-4">
        {serviceAreas.map((s, i) => (
          <Reveal key={s.id} delay={i * 0.08}>
            <GlassCard className="group flex h-full flex-col p-6 md:p-7">
              <div className="mb-10 flex items-start justify-between">
                <span className="grid size-14 place-items-center rounded-2xl border border-line-strong bg-gradient-to-br from-cyan/20 to-violet/20 text-fg">
                  <Icon name={s.icon} size={26} />
                </span>
                <span className="font-mono text-xs text-muted">0{i + 1}</span>
              </div>
              <h3 className="font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{s.description}</p>
              <Link
                href={s.href}
                className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-cyan-soft after:absolute after:inset-0 after:rounded-3xl"
              >
                Детальніше
                <Icon
                  name="arrow-right"
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
