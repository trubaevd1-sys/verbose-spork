/*
 * ⚠️ ПЕРЕВІРТЕ ТЕКСТ ПЕРЕД ПУБЛІКАЦІЄЮ.
 * Це базовий шаблон, а не юридична консультація. Заповніть дані ФОП у content/site.ts → legalEntity
 * і покажіть документ юристу. Текст має відповідати тому, як ви реально обробляєте дані.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, Requisites } from "@/components/legal/LegalPage";
import { isStaticExport } from "@/lib/base-path";
import { web3formsKey } from "@/lib/web3forms";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Політика конфіденційності",
  description:
    "Які дані збирає форма заявки Logo.Craft, навіщо, скільки зберігаємо, кому передаємо і як попросити їх видалити.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Політика конфіденційності">
      <section>
        <h2>Хто обробляє дані</h2>
        <p>
          Володілець персональних даних: <Requisites />. Обробляємо дані відповідно до Закону
          України «Про захист персональних даних».
        </p>
      </section>
      <section>
        <h2>Які дані збираємо</h2>
        <ul>
          <li>ім&apos;я;</li>
          <li>контакт для зв&apos;язку: нік або номер у Telegram, телефон чи email;</li>
          <li>
            те, що ви самі напишете у формі: назву й сферу бізнесу, бюджет, терміни, коментар;
          </li>
          <li>сторінку сайту, з якої надіслано заявку, і тип пристрою.</li>
        </ul>
      </section>
      <section>
        <h2>Навіщо</h2>
        <p>
          Лише щоб відповісти на заявку, обговорити й виконати замовлення. Розсилок без вашої згоди
          не робимо, дані не продаємо.
        </p>
      </section>
      <section>
        <h2>Де зберігаються й кому передаються</h2>
        <p>
          <DeliveryNote /> Доступ до неї мають лише учасники команди, які працюють з вашим
          замовленням. Третім особам дані не передаємо, крім сервісу, через який заявка до нас
          доходить, і випадків, передбачених законом.
        </p>
        <p className="mt-3">
          <AnalyticsNote />
        </p>
      </section>
      <section>
        <h2>Скільки зберігаємо</h2>
        <p>[ЗАПОВНИТИ: строк зберігання, напр. «до завершення замовлення і ще 1 рік»]</p>
      </section>
      <section>
        <h2>Ваші права</h2>
        <p>
          Ви можете дізнатися, які ваші дані ми маємо, виправити їх, попросити видалити або
          відкликати згоду. Напишіть на email, указаний вище: відповімо протягом 30 днів.
        </p>
      </section>
      <section>
        <h2>Зміни</h2>
        <p>
          Якщо політика зміниться, нова версія з&apos;явиться на цій сторінці з новою датою. Див.
          також <Link href="/terms">умови використання</Link> і{" "}
          <Link href="/offer">публічну оферту</Link>.
        </p>
      </section>
    </LegalPage>
  );
}

/**
 * Абзац про аналітику підлаштовується під збірку: той самий прапорець, що вмикає скрипт
 * у components/layout/Analytics.tsx (NEXT_PUBLIC_PLAUSIBLE_DOMAIN / NEXT_PUBLIC_GA_ID).
 */
function AnalyticsNote() {
  const plausible = !!process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const ga = !!process.env.NEXT_PUBLIC_GA_ID;
  if (!plausible && !ga) {
    return (
      <>Сервісів аналітики й рекламних трекерів на сайті немає, cookie для стеження не ставимо.</>
    );
  }
  return (
    <>
      {plausible && (
        <>
          Для статистики відвідувань використовуємо Plausible Analytics: він не ставить cookie й не
          зберігає IP-адреси, а рахує лише знеособлені дані — які сторінки відкривали, звідки
          прийшли, країну, тип пристрою та браузер.{" "}
        </>
      )}
      {ga && (
        <>
          Для статистики відвідувань використовуємо Google Analytics 4: він ставить cookie й передає
          Google знеособлені дані про перегляди сторінок, джерело переходу, приблизне
          місцезнаходження й пристрій; IP-адресу анонімізовано. Вимкнути це можна блокуванням cookie
          в браузері.
        </>
      )}
    </>
  );
}

/** Куди потрапляє заявка — залежить від того, як зібрано сайт (див. components/form/LeadForm.tsx) */
function DeliveryNote() {
  if (isStaticExport && web3formsKey) {
    return (
      <>Заявка з форми надходить нам листом на email через сервіс пересилання форм Web3Forms.</>
    );
  }
  if (isStaticExport) {
    return <>Заявку ви надсилаєте нам самі — у Telegram або на email, як оберете.</>;
  }
  return <>Заявка надходить нам у Telegram.</>;
}
