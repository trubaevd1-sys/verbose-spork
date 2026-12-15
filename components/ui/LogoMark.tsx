import { useId } from "react";
import { cn } from "@/lib/cn";

type Props = {
  className?: string;
  animated?: boolean;
  title?: string;
  /**
   * "dark" (за замовчуванням) — для темного фону: білі літери.
   * "light" — для світлого фону: темні літери, глибші кольори орбіти (як /public/brand/logo-mark-light.svg).
   */
  variant?: "dark" | "light";
};

const palettes = {
  dark: { orbit: ["#8B5CF6", "#06B6D4"], face: ["#FFFFFF", "#DCDCE6"], star: "#8B5CF6" },
  light: { orbit: ["#7C3AED", "#0891B2"], face: ["#1E1E2A", "#0A0A0F"], star: "#7C3AED" },
} as const;

/**
 * Знак Logo.Craft (L + C, орбіта, зірка) — векторна версія логотипа.
 * Той самий знак лежить у /public/brand/logo-mark.svg (темний фон) і logo-mark-light.svg (світлий фон).
 */
export function LogoMark({ className, animated = false, title, variant = "dark" }: Props) {
  const c = palettes[variant];
  const id = useId().replace(/:/g, "");
  const orbit = `orbit-${id}`;
  const face = `face-${id}`;
  return (
    <svg
      viewBox="0 0 500 340"
      fill="none"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <linearGradient id={orbit} x1="10" y1="300" x2="490" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={c.orbit[0]} />
          <stop offset="0.55" stopColor={c.orbit[1]} />
          <stop offset="1" stopColor={c.orbit[0]} />
        </linearGradient>
        <linearGradient id={face} x1="120" y1="40" x2="420" y2="330" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={c.face[0]} />
          <stop offset="1" stopColor={c.face[1]} />
        </linearGradient>
      </defs>
      <path
        d="M18 282 C -10 220 150 110 300 72 C 400 46 470 42 482 68"
        stroke={`url(#${orbit})`}
        strokeWidth="7"
        strokeLinecap="round"
        opacity="0.9"
      />
      <path d="M128 72 L196 36 L196 206 L250 238 L186 274 L128 240 Z" fill={`url(#${face})`} />
      <path d="M196 132 L330 88 L420 138 L384 158 L330 128 L196 172 Z" fill={`url(#${face})`} />
      <path d="M222 266 L292 228 L314 242 L354 222 L418 254 L302 314 Z" fill={`url(#${face})`} />
      <path
        d="M482 68 C 500 110 400 190 260 240 C 140 282 30 312 10 290 C 2 282 8 268 18 282 C 50 296 150 270 258 228 C 390 176 486 104 482 68 Z"
        fill={`url(#${orbit})`}
      />
      <path
        className={cn(animated && "animate-twinkle")}
        d="M446 6 C 450 30 456 36 478 40 C 456 44 450 50 446 74 C 442 50 436 44 414 40 C 436 36 442 30 446 6 Z"
        fill={c.star}
      />
    </svg>
  );
}
