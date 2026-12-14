import { siteConfig } from "@/content/site";
import { testimonials } from "@/content/testimonials";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Section } from "./Section";

/**
 * Блок відгуків. Вимкнено прапорцем siteConfig.features.showTestimonials.
 * Показується лише якщо прапорець увімкнено І є хоча б один реальний відгук.
 */
export function Testimonials() {
  if (!siteConfig.features.showTestimonials || testimonials.length === 0) return null;
  return (
    <Section id="testimonials" labelledBy="testimonials-title">
      <SectionHeading id="testimonials-title" eyebrow="Відгуки" title="Що кажуть клієнти" />
      <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {testimonials.map((t) => (
          <li key={t.name + t.text.slice(0, 10)}>
            <GlassCard className="h-full p-7">
              <blockquote className="leading-relaxed">«{t.text}»</blockquote>
              <p className="mt-6 text-sm font-semibold">{t.name}</p>
              <p className="text-sm text-muted">{t.role}</p>
            </GlassCard>
          </li>
        ))}
      </ul>
    </Section>
  );
}
