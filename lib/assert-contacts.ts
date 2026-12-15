import "server-only";
import { contacts } from "@/content/site";
import { isStaticExport } from "@/lib/base-path";
import { web3formsKey } from "@/lib/web3forms";

/**
 * Статична збірка (GitHub Pages) без сервера: заявку можна надіслати через Web3Forms (NEXT_PUBLIC_WEB3FORMS_KEY),
 * Telegram або email. Якщо немає жодного каналу, клієнт не зможе з нами зв'язатися — тож збірка падає.
 */
export function assertContactsForStaticExport(): void {
  if (isStaticExport && !web3formsKey && !contacts.telegram.enabled && !contacts.email) {
    throw new Error(
      "Logo.Craft: для статичної збірки потрібен канал для заявок. " +
        "Заповніть telegramUsername або contacts.email у content/site.ts (npm run placeholders) " +
        "або задайте змінну NEXT_PUBLIC_WEB3FORMS_KEY (README → «Заявки на GitHub Pages»).",
    );
  }
}
