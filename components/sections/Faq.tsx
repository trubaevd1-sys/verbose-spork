import { faq, sectionsCopy } from "@/content/home";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Section } from "./Section";

export function Faq() {
  const copy = sectionsCopy.faq;
  return (
    <Section id="faq" labelledBy="faq-title">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          id="faq-title"
          index="05"
          eyebrow={copy.eyebrow}
          title={copy.title}
          lead="Не знайшли відповіді? Напишіть нам — відповімо особисто."
        />
        <Reveal>
          <Accordion items={faq} />
        </Reveal>
      </div>
    </Section>
  );
}
