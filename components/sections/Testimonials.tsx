import { siteConfig } from "@/content/site";
import { testimonials } from "@/content/testimonials";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Section } from "./Section";

/**
 * Блок відгуків. Показується, лише якщо в content/testimonials.ts є хоча б один відгук
 * (і прапорець siteConfig.features.showTestimonials не вимкнено).
 */
export function Testimonials() {
  if (!siteConfig.features.showTestimonials || testimonials.length === 0) return null;
  return (
    <Section id="testimonials" labelledBy="testimonials-title">
      <SectionHeading id="testimonials-title" title="Що кажуть клієнти" />
      <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {testimonials.map((t) => (
          <li key={t.name + t.text.slice(0, 10)}>
            <Card className="h-full p-7">
              <blockquote className="leading-relaxed">«{t.text}»</blockquote>
              <p className="mt-6 text-sm font-semibold">{t.name}</p>
              <p className="text-sm text-muted">{t.role}</p>
              {t.sourceUrl && (
                <a
                  href={t.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-11 items-center text-sm text-fg underline decoration-line-strong underline-offset-4"
                >
                  Джерело відгуку
                </a>
              )}
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
