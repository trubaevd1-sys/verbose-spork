"use client";

import { AnimatePresence, m } from "framer-motion";
import { useState } from "react";
import { portfolio, portfolioCategories, type PortfolioCategory } from "@/content/portfolio";
import { PortfolioCard } from "./PortfolioCard";
import { cn } from "@/lib/cn";

/** Сітка робіт з фільтром за категоріями */
export function PortfolioGrid() {
  const [filter, setFilter] = useState<PortfolioCategory | "all">("all");
  const items = filter === "all" ? portfolio : portfolio.filter((p) => p.category === filter);

  return (
    <>
      <div
        role="group"
        aria-label="Фільтр робіт"
        className="-mx-5 flex scroll-thin gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0"
      >
        {portfolioCategories.map((c) => {
          const active = filter === c.id;
          const count =
            c.id === "all" ? portfolio.length : portfolio.filter((p) => p.category === c.id).length;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(c.id)}
              className={cn(
                "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-5 text-sm font-medium transition-colors",
                active
                  ? "border-transparent bg-fg text-bg"
                  : "border-line-strong text-muted hover:text-fg",
              )}
            >
              {c.label}
              <span className={cn("font-mono text-xs", active ? "text-bg/60" : "text-muted/70")}>
                {count}
              </span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Показано робіт: {items.length}
      </p>

      <m.ul layout className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((item, i) => (
            <m.li
              key={item.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
            >
              <PortfolioCard item={item} priority={i < 2} />
            </m.li>
          ))}
        </AnimatePresence>
      </m.ul>
    </>
  );
}
