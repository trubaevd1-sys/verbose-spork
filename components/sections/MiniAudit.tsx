import { contacts, emailLink, telegramLink } from "@/content/site";
import { miniAudit } from "@/content/services";
import { ExternalButton } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Section } from "./Section";

/** Безкоштовний міні-аудит: кнопка відкриває Telegram (або email) з готовим текстом */
export function MiniAudit() {
  const href = contacts.telegram.enabled
    ? telegramLink(miniAudit.message)
    : emailLink(miniAudit.title, miniAudit.message);
  if (!href) return null;
  return (
    <Section labelledBy="audit-title" className="py-12 md:py-16">
      <div className="flex flex-col gap-6 border-y border-line py-10 md:flex-row md:items-center md:justify-between md:gap-12">
        <div className="max-w-2xl">
          <h2 id="audit-title" className="font-display text-3xl font-medium md:text-4xl">
            {miniAudit.title}
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-muted">{miniAudit.text}</p>
        </div>
        <ExternalButton
          href={href}
          variant={contacts.telegram.enabled ? "telegram" : "primary"}
          size="lg"
          className="shrink-0"
        >
          <Icon name={contacts.telegram.enabled ? "telegram" : "mail"} size={18} />
          {miniAudit.cta}
        </ExternalButton>
      </div>
    </Section>
  );
}
