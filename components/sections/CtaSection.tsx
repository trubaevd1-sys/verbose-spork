import { sectionsCopy } from "@/content/home";
import { contacts } from "@/content/site";
import { LeadForm } from "@/components/form/LeadForm";
import { Icon } from "@/components/ui/Icon";
import { LogoMark } from "@/components/ui/LogoMark";
import { Reveal } from "@/components/ui/Reveal";
import { SocialButtons } from "@/components/ui/SocialLinks";
import { Section } from "./Section";

export function CtaSection() {
  const copy = sectionsCopy.cta;
  return (
    <Section id="order" labelledBy="cta-title">
      <Reveal className="relative overflow-hidden rounded-[2rem] border border-line-strong bg-surface">
        <div
          aria-hidden="true"
          className="absolute -top-40 -right-40 size-[28rem] rounded-full bg-[radial-gradient(circle,rgb(139_92_246/0.35),transparent_65%)] blur-2xl"
        />
        <div className="relative grid lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col border-b border-line p-6 sm:p-8 md:p-10 lg:border-r lg:border-b-0">
            <LogoMark className="mb-8 w-28 opacity-90" />
            <h2
              id="cta-title"
              className="font-display text-3xl leading-tight font-semibold tracking-tight text-balance md:text-4xl"
            >
              {copy.title}
            </h2>
            <p className="mt-4 leading-relaxed text-muted">{copy.lead}</p>
            <ul className="mt-8 space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <Icon name="clock" size={18} className="text-cyan-soft" />
                {contacts.responseTime}
              </li>
              <li className="flex items-center gap-3">
                <Icon name="file" size={18} className="text-cyan-soft" />
                Без зобов&apos;язань: спершу обговорюємо задачу
              </li>
            </ul>
            <SocialButtons className="mt-auto pt-10" />
          </div>
          <LeadForm />
        </div>
      </Reveal>
    </Section>
  );
}
