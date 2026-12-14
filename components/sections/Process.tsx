import { processSteps, sectionsCopy } from "@/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Section } from "./Section";

/** Процес — нумерований список-історія: великі цифри антиквою, без «таймлайн-ліній» */
export function Process() {
  const copy = sectionsCopy.process;
  return (
    <Section id="process" labelledBy="process-title" className="border-y border-line bg-surface/50">
      <SectionHeading id="process-title" title={copy.title} lead={copy.lead} />
      <ol className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
        {processSteps.map((step, i) => (
          <li key={step.title} className="flex gap-5">
            <span
              aria-hidden="true"
              className="font-display text-5xl leading-none font-normal text-violet-soft italic"
            >
              {i + 1}
            </span>
            <div className="pt-1">
              <h3 className="text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">
                {step.description}
              </p>
              {step.details && (
                <ul className="mt-3 space-y-1.5 text-sm text-muted md:text-base">
                  {step.details.map((d) => (
                    <li key={d} className="flex gap-2">
                      <span aria-hidden="true" className="text-violet-soft">
                        —
                      </span>
                      {d}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
