import { faq, sectionsCopy } from "@/content/home";
import { Accordion } from "@/components/ui/Accordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/layout/OrganizationJsonLd";
import { Section } from "./Section";

export function Faq() {
  const copy = sectionsCopy.faq;
  return (
    <Section id="faq" labelledBy="faq-title">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading id="faq-title" title={copy.title} lead={copy.lead} />
        <div>
          <Accordion items={faq} />
        </div>
      </div>
      {/* schema.org FAQPage — ті самі питання, що й на сторінці */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
    </Section>
  );
}
