import type { ReactNode } from "react";

/** Заголовок внутрішньої сторінки (без анімації появи: це LCP-елемент) */
export function PageHeader({
  title,
  lead,
  children,
}: {
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="container-site pt-14 pb-8 md:pt-24 md:pb-12">
      <div className="max-w-4xl">
        <h1 className="font-display text-[2.4rem] leading-[1.03] font-medium tracking-tight text-balance xs:text-[2.7rem] md:text-7xl">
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
