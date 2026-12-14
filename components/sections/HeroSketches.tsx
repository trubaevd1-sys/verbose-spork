import Image from "next/image";
import { heroSketches } from "@/content/home";
import { withBase } from "@/lib/base-path";
import { publicFileExists } from "@/lib/public-file";
import { cn } from "@/lib/cn";

/** Легкий нахил аркушів, як розкладені на столі */
const tilts = ["-rotate-2", "rotate-[1.5deg]", "rotate-3", "-rotate-1"];

/**
 * «З блокнота»: аркуші з ескізами. Скан з public/sketches/ має пріоритет,
 * інакше показуємо знак концепту на паперовому аркуші.
 */
export function HeroSketches({ className }: { className?: string }) {
  const items = heroSketches.slice(0, 4).map((s) => {
    const real = publicFileExists(s.src);
    return {
      key: s.src,
      src: real ? s.src : `/portfolio/${s.fallbackSlug}/mark.svg`,
      alt: s.alt,
      caption: real ? s.caption : s.fallbackCaption,
      real,
    };
  });

  return (
    <ul
      className={cn("grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6", className)}
      aria-label="Ескізи"
    >
      {items.map((it, i) => (
        <li
          key={it.key}
          className={cn(
            "rounded-[3px] bg-paper p-2.5 pb-3 text-ink shadow-[0_18px_40px_-16px_rgb(0_0_0/0.7)] sm:p-3",
            tilts[i % tilts.length],
            i % 2 === 1 && "translate-y-4",
          )}
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-paper">
            <Image
              src={withBase(it.src)}
              alt={it.real ? it.alt : `Знак концепту: ${it.caption}`}
              fill
              sizes="(min-width: 1024px) 220px, 45vw"
              draggable={false}
              className="object-cover"
            />
          </div>
          <p className="mt-2.5 font-mono text-[0.7rem] leading-snug text-ink/70 sm:text-xs">
            {it.caption}
          </p>
        </li>
      ))}
    </ul>
  );
}
