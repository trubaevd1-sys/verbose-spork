import Link from "next/link";
import { sectionsCopy } from "@/content/home";
import { serviceAreas } from "@/content/services";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Section } from "./Section";

/** Послуги — редакційним списком з рядками, а не сіткою однакових карток */
export function Services() {
  const copy = sectionsCopy.services;
  return (
    <Section id="services" labelledBy="services-title">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <SectionHeading
          id="services-title"
          title={copy.title}
          lead={copy.lead}
          className="lg:sticky lg:top-28 lg:self-start"
        />
        <ul className="border-t border-line">
          {serviceAreas.map((s, i) => (
            <Reveal as="li" key={s.id} delay={i * 0.05} className="border-b border-line">
              <Link
                href={s.href}
                className="group grid grid-cols-[1fr_auto] items-start gap-x-6 gap-y-2 py-7 md:py-8"
              >
                <h3 className="font-display text-2xl font-medium transition-colors group-hover:text-violet-soft md:text-3xl">
                  {s.title}
                </h3>
                <Icon
                  name="arrow-up-right"
                  size={22}
                  className="mt-1 text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-fg"
                />
                <p className="col-span-2 max-w-lg text-sm leading-relaxed text-muted md:text-base">
                  {s.description}
                </p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
