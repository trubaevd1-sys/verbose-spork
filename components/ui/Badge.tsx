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
        tone === "brand" && "bg-fg text-bg",
        tone === "concept" &&
          "border border-line-strong bg-bg/85 font-mono font-medium tracking-wide text-fg",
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
