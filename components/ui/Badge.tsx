import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  children: ReactNode;
  tone?: "default" | "brand" | "concept";
  className?: string;
};

export function Badge({ children, tone = "default", className }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold",
        tone === "default" && "border border-line-strong bg-white/5 text-fg",
        tone === "brand" && "bg-brand text-bg",
        tone === "concept" &&
          "border border-violet-soft/40 bg-bg/80 font-mono tracking-wide text-violet-soft backdrop-blur",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function ConceptBadge({ className }: { className?: string }) {
  return (
    <Badge tone="concept" className={className}>
      Концепт
    </Badge>
  );
}
