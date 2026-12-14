import { contacts } from "@/content/site";
import { ExternalButton } from "./Button";
import { Icon } from "./Icon";
import { cn } from "@/lib/cn";

/** Чи є хоч один заповнений профіль у соцмережах */
export const hasSocials = contacts.telegram.enabled || contacts.instagram.enabled;

/** Кнопки Telegram та Instagram. Незаповнені контакти (content/site.ts) не показуються. */
export function SocialButtons({
  className,
  size = "md",
}: {
  className?: string;
  size?: "md" | "lg";
}) {
  if (!hasSocials) return null;
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      {contacts.telegram.enabled && (
        <ExternalButton href={contacts.telegram.url} variant="telegram" size={size}>
          <Icon name="telegram" size={18} />
          {contacts.telegram.handle}
        </ExternalButton>
      )}
      {contacts.instagram.enabled && (
        <ExternalButton href={contacts.instagram.url} variant="instagram" size={size}>
          <span className="grid size-6 place-items-center rounded-md bg-instagram text-white">
            <Icon name="instagram" size={15} />
          </span>
          {contacts.instagram.handle}
        </ExternalButton>
      )}
    </div>
  );
}

/** Компактні круглі іконки (футер) */
export function SocialIcons({ className }: { className?: string }) {
  if (!hasSocials) return null;
  return (
    <div className={cn("flex gap-3", className)}>
      {contacts.telegram.enabled && (
        <a
          href={contacts.telegram.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Telegram ${contacts.telegram.handle}`}
          className="grid size-11 place-items-center rounded-full bg-telegram text-bg transition-transform hover:-translate-y-0.5"
        >
          <Icon name="telegram" size={20} />
        </a>
      )}
      {contacts.instagram.enabled && (
        <a
          href={contacts.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Instagram ${contacts.instagram.handle}`}
          className="grid size-11 place-items-center rounded-full bg-instagram text-white transition-transform hover:-translate-y-0.5"
        >
          <Icon name="instagram" size={20} />
        </a>
      )}
    </div>
  );
}
