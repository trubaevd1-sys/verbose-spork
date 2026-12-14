import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Обгортка секції з однаковими відступами */
export function Section({
  id,
  children,
  className,
  labelledBy,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("py-20 md:py-28", className)}>
      <div className="container-site">{children}</div>
    </section>
  );
}
