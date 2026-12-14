import { sectionsCopy } from "@/content/home";
import { LeadForm } from "@/components/form/LeadForm";
import { Reveal } from "@/components/ui/Reveal";
import { SocialButtons } from "@/components/ui/SocialLinks";
import { Section } from "./Section";

export function CtaSection() {
  const copy = sectionsCopy.cta;
  return (
    <Section id="order" labelledBy="cta-title">
      <Reveal className="overflow-hidden rounded-3xl card">
        <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
          <div className="flex flex-col border-b border-line p-6 sm:p-8 md:p-10 lg:border-r lg:border-b-0">
            <h2
              id="cta-title"
              className="font-display text-[2.1rem] leading-[1.05] font-medium tracking-tight text-balance md:text-5xl"
            >
              {copy.title}
            </h2>
            <p className="mt-5 leading-relaxed text-muted">{copy.lead}</p>
            <SocialButtons className="mt-10 lg:mt-auto lg:pt-10" />
          </div>
          <LeadForm />
        </div>
      </Reveal>
    </Section>
  );
}
