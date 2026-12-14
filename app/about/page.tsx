import type { Metadata } from "next";
import Image from "next/image";
import { withBase } from "@/lib/base-path";
import { publicFileExists } from "@/lib/public-file";
import { pageMetadata } from "@/lib/metadata";
import { aboutCopy, team, values, whyUs } from "@/content/about";
import { isFilled } from "@/content/placeholders";
import { CtaSection } from "@/components/sections/CtaSection";
import { PageHeader } from "@/components/sections/PageHeader";
import { Section } from "@/components/sections/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = pageMetadata({
  title: "Про нас: Інна, Алона й Денис",
  description:
    "Logo.Craft — українська студія з трьох людей: Денис, Алона та Інна. Робимо логотипи, фірмовий стиль і дизайн для малого бізнесу.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader title={aboutCopy.title} lead={aboutCopy.intro} />

      <Section labelledBy="team-title" className="pt-6 md:pt-10">
        <h2 id="team-title" className="sr-only">
          Команда
        </h2>
        <ul className="grid gap-10 md:grid-cols-3 md:gap-8">
          {team.map((member) => (
            <li
              key={member.name}
              className="grid grid-cols-[6.5rem_1fr] items-start gap-5 md:block"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-surface">
                {publicFileExists(member.photo) ? (
                  <Image
                    src={withBase(member.photo)}
                    alt={`${member.name} — ${member.role}`}
                    fill
                    sizes="(min-width: 768px) 33vw, 104px"
                    draggable={false}
                    className="object-cover"
                  />
                ) : (
                  // Фото ще немає в public/team/ → плейсхолдер з ініціалом
                  <div
                    className="grid size-full place-items-center"
                    role="img"
                    aria-label={`Тут буде фото: ${member.name}`}
                  >
                    <span className="font-display text-5xl leading-none font-normal text-white/15 italic md:text-[7rem]">
                      {member.name[0]}
                    </span>
                  </div>
                )}
              </div>
              <div>
                <h3 className="font-display text-3xl font-medium md:mt-5">{member.name}</h3>
                <p className="mt-1 text-sm text-violet-soft">{member.role}</p>
                <p className="mt-3 leading-relaxed text-muted">{member.bio}</p>
                {isFilled(member.says) && (
                  <p className="mt-4 font-display text-lg leading-snug italic">«{member.says}»</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <section aria-labelledby="mission-title" className="border-y border-line py-20 md:py-28">
        <Reveal className="container-site">
          <h2 id="mission-title" className="text-sm text-muted">
            {aboutCopy.missionTitle}
          </h2>
          <p className="mt-6 max-w-5xl font-display text-[1.9rem] leading-[1.15] font-normal text-balance italic md:text-5xl">
            {aboutCopy.mission}
          </p>
        </Reveal>
      </section>

      <Section labelledBy="values-title">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading id="values-title" title="Як ми працюємо" />
          <dl className="border-t border-line">
            {values.map((v) => (
              <div
                key={v.title}
                className="grid gap-2 border-b border-line py-6 sm:grid-cols-[10rem_1fr] sm:gap-8"
              >
                <dt className="font-display text-2xl font-medium">{v.title}</dt>
                <dd className="leading-relaxed text-muted">{v.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section labelledBy="why-title" className="pt-0 md:pt-0">
        <SectionHeading id="why-title" title={whyUs.title} />
        <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
          {whyUs.points.map((p) => (
            <li key={p.title}>
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{p.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      <CtaSection />
    </>
  );
}
