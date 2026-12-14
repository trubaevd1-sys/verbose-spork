/**
 * ВІДГУКИ
 * ───────
 * Порожньо навмисно: додавайте лише РЕАЛЬНІ відгуки клієнтів (з їхньої згоди).
 * Щоб блок з'явився на головній, увімкніть siteConfig.features.showTestimonials у content/site.ts.
 */

export type Testimonial = {
  name: string;
  /** Напр. «власниця кав'ярні» */
  role: string;
  text: string;
  /** Посилання на джерело (Instagram, Google Maps) — необов'язково */
  sourceUrl?: string;
};

// TODO: додайте реальні відгуки
export const testimonials: Testimonial[] = [];
