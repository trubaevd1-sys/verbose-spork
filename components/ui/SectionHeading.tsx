import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

type Props = {
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
  id?: string;
};

/** Заголовок секції: антиква + короткий підзаголовок. Без нумерації й «надзаголовків». */
export function SectionHeading({ title, lead, align = "left", as = "h2", className, id }: Props) {
  const Tag = as;
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <Tag
        id={id}
        className="font-display text-[2.1rem] leading-[1.05] font-medium tracking-tight text-balance xs:text-[2.4rem] md:text-[3.4rem]"
      >
        {title}
      </Tag>
      {lead && (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-pretty text-muted md:text-lg">
          {lead}
        </p>
      )}
    </Reveal>
  );
}
