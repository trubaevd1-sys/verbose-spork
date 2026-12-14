import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { contacts, profiles } from "@/content/site";
import { LeadForm } from "@/components/form/LeadForm";
import { PageHeader } from "@/components/sections/PageHeader";
import { ExternalButton } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = pageMetadata({
  title: "Замовити логотип: заявка й контакти",
  description:
    "Заявка на логотип, фірмовий стиль, шаблони для Instagram чи сайт-візитку: ім'я, що потрібно і контакт. Відповідаємо протягом 2 годин у робочий час.",
  path: "/contacts",
});

export default function ContactsPage() {
  return (
    <>
      <PageHeader
        title={
          <>
            Напишіть нам, <em className="font-normal text-violet-soft italic">як вам зручно</em>
          </>
        }
        lead="Три обов'язкові поля: ім'я, що потрібно і як з вами зв'язатися. Алона відповість протягом 2 годин у робочий час."
      />

      <div className="container-site grid gap-6 py-8 lg:grid-cols-[1fr_22rem] lg:items-start">
        <div className="overflow-hidden rounded-3xl card">
          <LeadForm />
        </div>

        <aside className="space-y-4 lg:sticky lg:top-28" aria-label="Інші способи зв'язку">
          {contacts.telegram.enabled && (
            <Card className="p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-telegram text-bg">
                  <Icon name="telegram" size={22} />
                </span>
                <div>
                  <h2 className="font-semibold">Telegram</h2>
                  <p className="text-sm text-muted">Найшвидший спосіб</p>
                </div>
              </div>
              <ExternalButton
                href={contacts.telegram.url}
                variant="telegram"
                className="mt-5 w-full"
              >
                {contacts.telegram.handle}
              </ExternalButton>
            </Card>
          )}

          {contacts.instagram.enabled && (
            <Card className="p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-instagram text-white">
                  <Icon name="instagram" size={22} />
                </span>
                <div>
                  <h2 className="font-semibold">Instagram</h2>
                  <p className="text-sm text-muted">Роботи й процес</p>
                </div>
              </div>
              <ExternalButton
                href={contacts.instagram.url}
                variant="instagram"
                className="mt-5 w-full"
              >
                {contacts.instagram.handle}
              </ExternalButton>
            </Card>
          )}

          {contacts.email && (
            <Card className="p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-xl border border-line-strong">
                  <Icon name="mail" size={20} />
                </span>
                <div>
                  <h2 className="font-semibold">Email</h2>
                  <a
                    href={`mailto:${contacts.email}`}
                    className="text-sm text-cyan-soft hover:underline"
                  >
                    {contacts.email}
                  </a>
                </div>
              </div>
            </Card>
          )}

          {profiles.length > 0 && (
            <Card className="p-6">
              <h2 className="font-semibold">Наші профілі</h2>
              <ul className="mt-3 space-y-1">
                {profiles.map((p) => (
                  <li key={p.label}>
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center text-sm text-cyan-soft hover:underline"
                    >
                      {p.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          <div className="flex items-center gap-3 px-2 pt-2 text-sm text-muted">
            <Icon name="clock" size={18} className="text-cyan-soft" />
            <span>
              {contacts.workingHours && `${contacts.workingHours}. `}
              {contacts.responseTime}.
            </span>
          </div>
        </aside>
      </div>
    </>
  );
}
