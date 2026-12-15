/**
 * Доставка заявок на статичному сайті (GitHub Pages) через Web3Forms — без власного сервера.
 * Заявка приходить листом на email, на який зареєстровано ключ (web3forms.com → Create Access Key).
 *
 * Ключ НЕ секретний (за задумом сервісу він стоїть у коді сторінки), але прив'язаний до вашого email.
 * Задається змінною NEXT_PUBLIC_WEB3FORMS_KEY: локально в .env.local,
 * для GitHub Pages — Settings → Secrets and variables → Actions → Variables.
 */
export const web3formsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

export async function sendViaWeb3Forms(fields: {
  subject: string;
  name: string;
  message: string;
  replyTo?: string;
}): Promise<boolean> {
  if (!web3formsKey) return false;
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: web3formsKey,
        subject: fields.subject,
        from_name: "Сайт Logo.Craft",
        name: fields.name,
        message: fields.message,
        ...(fields.replyTo ? { replyto: fields.replyTo } : {}),
      }),
      signal: AbortSignal.timeout(15_000),
    });
    const data: unknown = await res.json().catch(() => null);
    return (
      res.ok && !!data && typeof data === "object" && "success" in data && data.success === true
    );
  } catch {
    return false;
  }
}
