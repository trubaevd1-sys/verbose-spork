import type { ReactNode } from "react";

/** Заголовок внутрішньої сторінки */
export function PageHeader({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="container-site pt-12 pb-6 md:pt-20 md:pb-10">
      {/* Без анімації появи: заголовок — LCP-елемент */}
      <div className="max-w-4xl">
        <p className="mb-5 flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-cyan-soft uppercase">
          <span className="h-px w-8 bg-gradient-to-r from-cyan to-violet" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="font-display text-[2rem] leading-[1.08] font-semibold tracking-tight text-balance xs:text-[2.3rem] md:text-6xl">
          {title}
        </h1>
        {lead && (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-pretty text-muted md:text-lg">
            {lead}
          </p>
        )}
        {children}
      </div>
    </header>
  );
}
