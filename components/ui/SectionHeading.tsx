import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  index?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
  id?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  lead,
  index,
  align = "left",
  as = "h2",
  className,
  id,
}: Props) {
  const Tag = as;
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p
          className={cn(
            "mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-cyan-soft uppercase",
            align === "center" && "justify-center",
          )}
        >
          {index && <span className="text-muted">{index}</span>}
          <span className="h-px w-8 bg-gradient-to-r from-cyan to-violet" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <Tag
        id={id}
        className="font-display text-[1.75rem] leading-[1.1] font-semibold tracking-tight text-balance xs:text-[2rem] md:text-5xl"
      >
        {title}
      </Tag>
      {lead && (
        <p className="mt-5 text-base leading-relaxed text-pretty text-muted md:text-lg">{lead}</p>
      )}
    </Reveal>
  );
}
