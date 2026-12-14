import "server-only";
import { contacts } from "@/content/site";
import { isStaticExport } from "@/lib/base-path";

/**
 * Статична збірка (GitHub Pages) без сервера: заявку можна надіслати лише через Telegram або email.
 * Якщо не заповнено ні того, ні іншого, клієнт не зможе з нами зв'язатися — тож збірка падає.
 */
export function assertContactsForStaticExport(): void {
  if (isStaticExport && !contacts.telegram.enabled && !contacts.email) {
    throw new Error(
      "Logo.Craft: для статичної збірки потрібен Telegram або email. " +
        "Заповніть telegramUsername або contacts.email у content/site.ts (npm run placeholders).",
    );
  }
}
