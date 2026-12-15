import Link from "next/link";
import type { ReactNode } from "react";
import { isFilled } from "@/content/placeholders";
import { contacts, legalEntity } from "@/content/site";

/** Чи немає в даних ФОП незаповнених плейсхолдерів (інакше сторінка показує позначку «чернетка»).
 *  Порожні значення — це свідомий вибір: показується нейтральне формулювання без реквізитів. */
const legalReady = Object.values(legalEntity).every((v) => v === "" || isFilled(v));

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

/** Реквізити одним рядком: справжні дані ФОП або нейтральне формулювання, поки їх не вписано */
export function Requisites() {
  const name = isFilled(legalEntity.fullName) ? legalEntity.fullName : "";
  const taxId = isFilled(legalEntity.taxId) ? legalEntity.taxId : "";
  const email = (isFilled(legalEntity.email) ? legalEntity.email : "") || contacts.email;
  return (
    <>
      {name
        ? `ФОП ${name}${taxId ? `, РНОКПП ${taxId}` : ""}`
        : "студія Logo.Craft, що працює як фізична особа — підприємець (ФОП); повні реквізити вказуємо в рахунку й за запитом"}
      {email ? (
        <>
          , email для звернень: <a href={`mailto:${email}`}>{email}</a>
        </>
      ) : (
        <>
          ; звернення приймаємо через контакти, указані на сторінці{" "}
          <Link href="/contacts">«Контакти»</Link>
        </>
      )}
    </>
  );
}
