import { extendTailwindMerge } from "tailwind-merge";

/** Кастомні кольори/шрифти теми, щоб tailwind-merge правильно розпізнавав конфлікти */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      color: [
        "bg",
        "surface",
        "surface-2",
        "line",
        "line-strong",
        "fg",
        "muted",
        "cyan",
        "cyan-soft",
        "violet",
        "violet-soft",
        "telegram",
        "danger",
        "success",
        "paper",
        "ink",
      ],
      font: ["display", "sans", "mono"],
      breakpoint: ["xs"],
    },
  },
});

/** Об'єднання класів з розв'язанням конфліктів Tailwind (напр. hidden + inline-flex) */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}
