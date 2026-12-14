import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Image from "next/image";
import { withBase } from "@/lib/base-path";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getCategoryLabel,
  getPortfolioItem,
  lifeImages,
  portfolio,
  type CaseStory,
  type PortfolioImage,
  type PortfolioItem,
} from "@/content/portfolio";
import { isFilled } from "@/content/placeholders";
import { OrderButton } from "@/components/form/OrderButton";
import { ConceptBadge } from "@/components/ui/Badge";
import { LinkButton } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { MockupGallery } from "@/components/portfolio/MockupGallery";
import { PortfolioCard } from "@/components/portfolio/PortfolioCard";
import { Watermark } from "@/components/ui/Watermark";

export function generateStaticParams() {
  return portfolio.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/portfolio/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = getPortfolioItem(slug);
  if (!item) return { title: "Роботу не знайдено" };
  return pageMetadata({
    title: `${item.isConcept ? "Концепт" : "Кейс"} «${item.title}»: ${item.industry.toLowerCase()}`,
    description: `${item.short}. ${item.task}`,
    path: `/portfolio/${item.slug}`,
  });
}

export default async function PortfolioItemPage({ params }: PageProps<"/portfolio/[slug]">) {
  const { slug } = await params;
  const item = getPortfolioItem(slug);
  if (!item) notFound();

  const index = portfolio.findIndex((p) => p.slug === item.slug);
  const next = portfolio[(index + 1) % portfolio.length];
  const related = portfolio
    .filter((p) => p.slug !== item.slug && p.category === item.category)
    .slice(0, 2);

  return (
    <article>
      <header className="container-site pt-10 md:pt-16">
        <Link
          href="/portfolio"
          className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
        >
          <Icon name="arrow-right" size={16} className="rotate-180" />
          Усі роботи
        </Link>
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <div className="mb-5 flex flex-wrap items-center gap-3">
              {item.isConcept && <ConceptBadge />}
              <span className="font-mono text-xs tracking-wider text-muted uppercase">
                {getCategoryLabel(item.category)} · {item.industry}
              </span>
            </div>
            <h1 className="font-display text-5xl leading-tight font-medium tracking-tight md:text-7xl">
              {item.title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-muted">{item.short}</p>
          </div>
          <ul className="flex gap-2" aria-label="Палітра">
            {item.palette.map((c) => (
              <li key={c} className="flex flex-col items-center gap-2">
                <span
                  className="size-12 rounded-2xl border border-line-strong"
                  style={{ background: c }}
                />
                <span className="font-mono text-[0.65rem] text-muted">{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className="container-site mt-10">
        <figure className="relative overflow-hidden rounded-2xl border border-line">
          <Image
            src={withBase(item.cover.src)}
            alt={item.cover.alt}
            width={item.cover.width}
            height={item.cover.height}
            priority
            sizes="(min-width: 1280px) 1216px, 100vw"
            draggable={false}
            className="w-full"
          />
          <Watermark />
        </figure>
        {item.isConcept && (
          <p className="mt-3 text-sm text-muted">
            Це концепт, а не замовлення клієнта: вигаданий бренд, на якому ми показуємо, як
            працюємо. Збіги з реальними компаніями випадкові.
            {item.story && isFilled(item.story.duration) && (
              <> Робота зайняла: {item.story.duration}.</>
            )}
          </p>
        )}
      </div>

      {item.story ? <CaseStoryView item={item} story={item.story} /> : <TaskSolution item={item} />}

      <div className="container-site mt-16 grid gap-6 md:grid-cols-2">
        {item.gallery.map((g) => (
          <figure key={g.src} className="relative overflow-hidden rounded-3xl border border-line">
            <Image
              src={withBase(g.src)}
              alt={g.alt}
              width={g.width}
              height={g.height}
              sizes="(min-width: 768px) 50vw, 100vw"
              draggable={false}
              className="w-full"
            />
            <Watermark />
          </figure>
        ))}
      </div>

      {item.before && <CaseSection title="Що було до" images={[item.before]} columns={1} />}
      {item.sketches && item.sketches.length > 0 && (
        <CaseSection title="Ескізи" images={item.sketches} />
      )}
      {!item.story && (
        <MockupGallery
          title="Логотип у житті"
          lead={
            item.isConcept
              ? "Макети: так знак виглядатиме на стаканчику, вивісці, візитці й у сторіс."
              : undefined
          }
          images={lifeImages(item)}
        />
      )}

      <section className="container-site mt-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl p-6 card sm:p-8 md:flex-row md:items-center md:p-10">
          <div>
            <h2 className="font-display text-2xl font-semibold md:text-3xl">
              Потрібно щось подібне?
            </h2>
            <p className="mt-2 text-muted">
              Розкажіть про свій бізнес — запропонуємо 2–3 концепти.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <OrderButton service={item.category} size="lg">
              Замовити
            </OrderButton>
            <LinkButton href={`/portfolio/${next.slug}`} variant="secondary" size="lg">
              Наступна робота
              <Icon name="arrow-right" size={16} />
            </LinkButton>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="container-site mt-20">
          <h2 id="related-title" className="font-display text-2xl font-semibold">
            Схожі роботи
          </h2>
          <ul className="mt-8 grid gap-x-6 gap-y-12 md:grid-cols-2">
            {related.map((r) => (
              <li key={r.slug}>
                <PortfolioCard item={r} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}

/** Необов'язкова секція кейсу з зображеннями. Не рендериться, якщо даних немає. */
const gridCls = {
  1: "max-w-4xl",
  2: "grid gap-6 md:grid-cols-2",
  3: "grid gap-6 md:grid-cols-3",
} as const;
const sizes = {
  1: "(min-width: 1024px) 900px, 100vw",
  2: "(min-width: 768px) 50vw, 100vw",
  3: "(min-width: 768px) 33vw, 100vw",
} as const;

function CaseSection({
  title,
  images,
  columns = 2,
}: {
  title: string;
  images: PortfolioImage[];
  columns?: 1 | 2 | 3;
}) {
  return (
    <section className="container-site mt-20">
      <h2 className={h2Cls}>{title}</h2>
      <div className={gridCls[columns]}>
        {images.map((g) => (
          <figure key={g.src}>
            <div className="overflow-hidden rounded-2xl border border-line">
              <Image
                src={withBase(g.src)}
                alt={g.alt}
                width={g.width}
                height={g.height}
                sizes={sizes[columns]}
                draggable={false}
                className="w-full"
              />
            </div>
            {g.caption && (
              <figcaption className="mt-3 text-sm leading-relaxed text-muted">
                {g.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    </section>
  );
}

const h2Cls = "mb-4 font-display text-2xl font-medium text-violet-soft italic";

/** Коротка версія кейсу: задача й рішення */
function TaskSolution({ item }: { item: PortfolioItem }) {
  return (
    <div className="container-site mt-16 grid gap-10 md:grid-cols-2 md:gap-16">
      <div>
        <h2 className={h2Cls}>Задача</h2>
        <p className="text-lg leading-relaxed">{item.task}</p>
      </div>
      <div>
        <h2 className={h2Cls}>Рішення</h2>
        <p className="text-lg leading-relaxed">{item.solution}</p>
      </div>
    </div>
  );
}

/** Повна історія: задача → бриф → напрями → обраний варіант і правки → фінал на макетах */
function CaseStoryView({ item, story }: { item: PortfolioItem; story: CaseStory }) {
  return (
    <>
      <div className="container-site mt-16 grid gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className={h2Cls}>Задача</h2>
          <p className="text-lg leading-relaxed">{item.task}</p>
        </div>
        <div>
          <h2 className={h2Cls}>Бриф</h2>
          <ul className="space-y-3 text-lg leading-relaxed">
            {story.brief.map((b) => (
              <li key={b} className="flex gap-3">
                <span aria-hidden="true" className="text-violet-soft">
                  —
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <CaseSection title="Три різні напрями" images={story.directions} columns={3} />

      <section className="container-site mt-20 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-14">
        <figure className="overflow-hidden rounded-2xl border border-line">
          <Image
            src={withBase(story.chosen.image.src)}
            alt={story.chosen.image.alt}
            width={story.chosen.image.width}
            height={story.chosen.image.height}
            sizes="(min-width: 1024px) 680px, 100vw"
            draggable={false}
            className="w-full"
          />
        </figure>
        <div>
          <h2 className={h2Cls}>Обраний варіант і правки</h2>
          <p className="text-lg leading-relaxed">{item.solution}</p>
          <ul className="mt-6 space-y-3 text-muted">
            {story.chosen.revisions.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      </section>

      <MockupGallery
        title="Фінал на макетах"
        lead="Так знак виглядатиме на стаканчику, вивісці, в Instagram і на візитках."
        images={story.mockups}
      />
    </>
  );
}
