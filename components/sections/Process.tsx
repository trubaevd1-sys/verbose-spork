import { processSteps, sectionsCopy } from "@/content/home";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Section } from "./Section";

export function Process() {
  const copy = sectionsCopy.process;
  const total = String(processSteps.length).padStart(2, "0");
  return (
    <Section id="process" labelledBy="process-title">
      <SectionHeading
        id="process-title"
        index="02"
        eyebrow={copy.eyebrow}
        title={copy.title}
        lead={copy.lead}
      />

      <div className="relative mt-14">
        {/* Лінія таймлайна: вертикальна на мобільних, горизонтальна на xl */}
        <span
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[1.1rem] w-px bg-gradient-to-b from-cyan via-violet to-transparent md:hidden"
        />
        <span
          aria-hidden="true"
          className="absolute top-[1.1rem] right-0 left-0 hidden h-px bg-gradient-to-r from-cyan via-violet to-transparent xl:block"
        />
        <ol className="relative grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {processSteps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.06} className="relative pl-14 md:pl-0">
              <span className="absolute top-0 left-0 grid size-9 place-items-center rounded-full border border-line-strong bg-bg font-mono text-xs font-semibold md:relative md:mb-5">
                <span className="text-gradient">{String(i + 1).padStart(2, "0")}</span>
              </span>
              <p className="mb-1 font-mono text-[0.7rem] text-muted md:hidden">
                {String(i + 1).padStart(2, "0")} / {total}
              </p>
              <h3 className="font-display text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
