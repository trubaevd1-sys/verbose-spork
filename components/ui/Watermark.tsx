import { siteConfig } from "@/content/site";

/** Напівпрозорий водяний знак поверх зображень портфоліо */
export function Watermark() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 grid place-items-center overflow-hidden select-none"
    >
      <div className="flex -rotate-[18deg] flex-col gap-10 opacity-[0.12]">
        {[0, 1, 2].map((row) => (
          <div
            key={row}
            className="flex gap-10 whitespace-nowrap"
            style={{ marginLeft: row % 2 ? "-6rem" : 0 }}
          >
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className="font-display text-lg font-semibold text-white mix-blend-overlay"
              >
                {siteConfig.name}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
