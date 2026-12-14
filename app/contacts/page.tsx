import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { contacts } from "@/content/site";
import { LeadForm } from "@/components/form/LeadForm";
import { PageHeader } from "@/components/sections/PageHeader";
import { ExternalButton } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = pageMetadata({
  title: "Контакти та заявка",
  description:
    "Залиште заявку на логотип, фірмовий стиль чи дизайн для соцмереж або напишіть Logo.Craft у Telegram чи Instagram. Відповідаємо протягом 2 годин у робочий час.",
  path: "/contacts",
});

export default function ContactsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Контакти"
        title={
          <>
            Почнімо <span className="text-gradient">ваш проєкт</span>
          </>
        }
        lead="Заповніть бриф нижче або напишіть нам у месенджер — як вам зручніше."
      />

      <div className="container-site grid gap-6 py-8 lg:grid-cols-[1fr_22rem] lg:items-start">
        <Reveal className="overflow-hidden rounded-[2rem] border border-line-strong bg-surface">
          <LeadForm />
        </Reveal>

        <aside className="space-y-4 lg:sticky lg:top-28" aria-label="Інші способи зв'язку">
          <GlassCard className="p-6">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-telegram text-bg">
                <Icon name="telegram" size={22} />
              </span>
              <div>
                <h2 className="font-semibold">Telegram</h2>
                <p className="text-sm text-muted">Найшвидший спосіб</p>
              </div>
            </div>
            <ExternalButton href={contacts.telegram.url} variant="telegram" className="mt-5 w-full">
              {contacts.telegram.handle || "Написати в Telegram"}
            </ExternalButton>
          </GlassCard>

          <GlassCard className="p-6">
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
              {contacts.instagram.handle || "Відкрити Instagram"}
            </ExternalButton>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl border border-line-strong">
                <Icon name="mail" size={20} />
              </span>
              <div>
                <h2 className="font-semibold">Email</h2>
                {contacts.email ? (
                  <a
                    href={`mailto:${contacts.email}`}
                    className="text-sm text-cyan-soft hover:underline"
                  >
                    {contacts.email}
                  </a>
                ) : (
                  // TODO: вкажіть email у content/site.ts → contacts.email
                  <p className="text-sm text-muted">Скоро з&apos;явиться</p>
                )}
              </div>
            </div>
          </GlassCard>

          <div className="flex items-center gap-3 px-2 pt-2 text-sm text-muted">
            <Icon name="clock" size={18} className="text-cyan-soft" />
            <span>
              {contacts.workingHours}. {contacts.responseTime}.
            </span>
          </div>
        </aside>
      </div>
    </>
  );
}
