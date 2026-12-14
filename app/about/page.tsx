import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Image from "next/image";
import { withBase } from "@/lib/base-path";
import { aboutCopy, team, values, whyUs } from "@/content/about";
import { CtaSection } from "@/components/sections/CtaSection";
import { PageHeader } from "@/components/sections/PageHeader";
import { Section } from "@/components/sections/Section";
import { GlassCard } from "@/components/ui/GlassCard";
import { LogoMark } from "@/components/ui/LogoMark";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: "Про нас",
  description:
    "Logo.Craft — українська диджитал-студія для малого бізнесу. Хто ми, наша місія, цінності та команда.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow={aboutCopy.eyebrow} title={aboutCopy.title} lead={aboutCopy.intro} />

      <Section labelledBy="mission-title" className="pt-10 md:pt-14">
        <Reveal className="relative overflow-hidden rounded-[2rem] border border-line-strong bg-surface p-8 md:p-14">
          <LogoMark className="pointer-events-none absolute -right-16 -bottom-10 w-[26rem] max-w-none opacity-[0.07]" />
          <p
            id="mission-title"
            className="font-mono text-xs tracking-[0.2em] text-cyan-soft uppercase"
          >
            {aboutCopy.missionTitle}
          </p>
          <p className="relative mt-6 max-w-4xl font-display text-2xl leading-snug font-medium text-balance md:text-4xl">
            {aboutCopy.mission}
          </p>
          <p className="relative mt-8 font-mono text-xs tracking-[0.3em] text-muted uppercase">
            {siteConfig.tagline}
          </p>
        </Reveal>
      </Section>

      <Section labelledBy="values-title">
        <SectionHeading id="values-title" eyebrow="Цінності" title="На чому ми стоїмо" />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {values.map((v, i) => (
            <Reveal as="li" key={v.title} delay={i * 0.06}>
              <GlassCard className="h-full p-7">
                <span className="font-mono text-xs text-muted">0{i + 1}</span>
                <h3 className="mt-8 text-gradient font-display text-2xl font-semibold">
                  {v.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{v.description}</p>
              </GlassCard>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section labelledBy="team-title">
        <SectionHeading id="team-title" eyebrow="Команда" title="Хто за цим стоїть" />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {team.map((member, i) => (
            <Reveal as="li" key={member.name} delay={i * 0.08}>
              <GlassCard className="h-full p-7">
                <div className="relative mb-8 aspect-square w-24 overflow-hidden rounded-3xl bg-brand p-px">
                  {member.photo ? (
                    <Image
                      src={withBase(member.photo)}
                      alt={`${member.name} — ${member.role}`}
                      fill
                      sizes="96px"
                      draggable={false}
                      className="rounded-3xl object-cover"
                    />
                  ) : (
                    // TODO: додайте фото в content/about.ts → team[].photo
                    <div
                      className="grid size-full place-items-center rounded-[calc(1.5rem-1px)] bg-surface-2 font-display text-4xl font-semibold"
                      role="img"
                      aria-label={`Аватар: ${member.name}`}
                    >
                      <span className="text-gradient">{member.name[0]}</span>
                    </div>
                  )}
                </div>
                <h3 className="font-display text-xl font-semibold">{member.name}</h3>
                <p className="mt-1 text-sm text-cyan-soft">{member.role}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted">{member.bio}</p>
              </GlassCard>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section labelledBy="why-title">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading id="why-title" eyebrow="Чому ми" title={whyUs.title} />
          <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
            {whyUs.points.map((p) => (
              <li key={p.title} className="bg-bg p-7">
                <h3 className="font-display text-lg font-semibold">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CtaSection />
    </>
  );
}
