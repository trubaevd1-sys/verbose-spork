import Image from "next/image";
import { withBase } from "@/lib/base-path";
import Link from "next/link";
import { getCategoryLabel, hoverImage, type PortfolioItem } from "@/content/portfolio";
import { ConceptBadge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { Watermark } from "@/components/ui/Watermark";

export function PortfolioCard({
  item,
  priority = false,
  large = false,
}: {
  item: PortfolioItem;
  priority?: boolean;
  /** Велика картка (перша робота на головній) */
  large?: boolean;
}) {
  const hover = hoverImage(item);
  return (
    <article className="group relative">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-surface">
        <Image
          src={withBase(item.cover.src)}
          alt={item.cover.alt}
          width={item.cover.width}
          height={item.cover.height}
          sizes={
            large
              ? "(min-width: 1280px) 820px, 100vw"
              : "(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
          }
          priority={priority}
          draggable={false}
          className="size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"
        />
        {hover && (
          // «Примірка» при наведенні: знак на вивісці (лише на пристроях з мишею)
          <Image
            src={withBase(hover.src)}
            alt=""
            aria-hidden="true"
            width={hover.width}
            height={hover.height}
            sizes={large ? "(min-width: 1280px) 820px, 100vw" : "(min-width: 1280px) 400px, 50vw"}
            loading="lazy"
            draggable={false}
            className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-500 [@media(hover:hover)]:group-hover:opacity-100"
          />
        )}
        <Watermark />
        <div className="absolute top-4 left-4 flex gap-2">{item.isConcept && <ConceptBadge />}</div>
        <span
          aria-hidden="true"
          className="absolute right-4 bottom-4 grid size-11 translate-y-2 place-items-center rounded-full bg-fg text-bg opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        >
          <Icon name="arrow-up-right" size={20} />
        </span>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4 px-1">
        <div>
          <h3
            className={
              large ? "font-display text-3xl font-medium" : "font-display text-2xl font-medium"
            }
          >
            <Link
              href={`/portfolio/${item.slug}`}
              className="after:absolute after:inset-0 after:rounded-2xl"
            >
              {item.title}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-muted">{item.industry}</p>
        </div>
        <span className="mt-1 shrink-0 font-mono text-[0.7rem] tracking-wider text-muted uppercase">
          {getCategoryLabel(item.category)}
        </span>
      </div>
    </article>
  );
}
