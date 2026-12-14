"use client";

import type { ComponentProps, PointerEvent } from "react";
import { cn } from "@/lib/cn";

/** Скляна картка з підсвіткою рамки, що йде за курсором */
export function GlassCard({ className, children, onPointerMove, ...rest }: ComponentProps<"div">) {
  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
    onPointerMove?.(e);
  };
  return (
    <div
      onPointerMove={handleMove}
      className={cn(
        "card-glow rounded-3xl glass transition-colors duration-300 hover:bg-white/[0.05]",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
