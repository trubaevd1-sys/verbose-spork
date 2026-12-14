import { contacts } from "@/content/site";
import { ExternalButton } from "./Button";
import { Icon } from "./Icon";
import { cn } from "@/lib/cn";

/** Кнопки Telegram та Instagram у фірмових кольорах */
export function SocialButtons({
  className,
  size = "md",
}: {
  className?: string;
  size?: "md" | "lg";
}) {
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      <ExternalButton href={contacts.telegram.url} variant="telegram" size={size}>
        <Icon name="telegram" size={18} />
        {contacts.telegram.handle || "Написати в Telegram"}
      </ExternalButton>
      <ExternalButton href={contacts.instagram.url} variant="instagram" size={size}>
        <span className="grid size-6 place-items-center rounded-md bg-instagram text-white">
          <Icon name="instagram" size={15} />
        </span>
        {contacts.instagram.handle || "Instagram"}
      </ExternalButton>
    </div>
  );
}

/** Компактні круглі іконки (футер) */
export function SocialIcons({ className }: { className?: string }) {
  return (
    <div className={cn("flex gap-3", className)}>
      <a
        href={contacts.telegram.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Telegram"
        className="grid size-11 place-items-center rounded-full bg-telegram text-bg transition-transform hover:-translate-y-0.5"
      >
        <Icon name="telegram" size={20} />
      </a>
      <a
        href={contacts.instagram.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        className="grid size-11 place-items-center rounded-full bg-instagram text-white transition-transform hover:-translate-y-0.5"
      >
        <Icon name="instagram" size={20} />
      </a>
    </div>
  );
}
