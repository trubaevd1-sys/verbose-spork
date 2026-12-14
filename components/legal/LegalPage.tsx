import type { ReactNode } from "react";
import { isFilled } from "@/content/placeholders";
import { legalEntity } from "@/content/site";

/** Чи заповнені дані ФОП (інакше сторінка показує позначку «чернетка») */
const legalReady = Object.values(legalEntity).every((v) => isFilled(v));

/** Каркас юридичної сторінки: заголовок, дата, позначка чернетки, текст */
export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="container-site max-w-3xl py-14 md:py-20">
      <h1 className="font-display text-4xl font-medium tracking-tight md:text-5xl">{title}</h1>
      <p className="mt-4 text-sm text-muted">Діє з: {legalEntity.effectiveDate}</p>
      {!legalReady && (
        <p className="mt-6 rounded-2xl border border-line-strong p-4 text-sm text-muted">
          Чернетка: документ ще перевіряється, дані в квадратних дужках буде заповнено.
        </p>
      )}
      <div className="legal mt-10 space-y-8 leading-relaxed text-muted [&_a]:text-fg [&_a]:underline [&_a]:decoration-line-strong [&_a]:underline-offset-4 [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:text-fg [&_li]:mt-1.5 [&_strong]:text-fg [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
    </article>
  );
}

/** Реквізити ФОП одним рядком */
export function Requisites() {
  return (
    <>
      ФОП {legalEntity.fullName}, РНОКПП {legalEntity.taxId}, email для звернень:{" "}
      {legalEntity.email}
    </>
  );
}
