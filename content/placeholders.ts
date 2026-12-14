/**
 * ПЛЕЙСХОЛДЕРИ
 * ────────────
 * Дані, яких ще немає, позначаються як "[ЗАПОВНИТИ: що саме]" або "[ВИРІШИТИ: що саме]".
 * Сайт такі значення не показує: елемент ховається або замінюється нейтральним текстом
 * («ціну назвемо після брифу»). Виняток — юридичні сторінки: там плейсхолдери видно навмисно,
 * щоб їх не опублікували незаповненими.
 *
 * Список усіх плейсхолдерів: npm run placeholders
 */

export type Placeholder = `[ЗАПОВНИТИ: ${string}]` | `[ВИРІШИТИ: ${string}]`;

export const fill = (what: string): Placeholder => `[ЗАПОВНИТИ: ${what}]`;
export const decide = (what: string): Placeholder => `[ВИРІШИТИ: ${what}]`;

/** true, якщо значення справжнє (не порожнє й не плейсхолдер) */
export function isFilled(value: string | null | undefined): value is string {
  return !!value && !/^\s*\[(ЗАПОВНИТИ|ВИРІШИТИ)/.test(value);
}
