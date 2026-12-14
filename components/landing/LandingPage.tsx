import Link from "next/link";
import { getPortfolioItem, lifeImages } from "@/content/portfolio";
import type { Landing } from "@/content/landings";
import { firstConceptsText, packages } from "@/content/services";
import { OrderButton } from "@/components/form/OrderButton";
import { MockupGallery } from "@/components/portfolio/MockupGallery";
import { PageHeader } from "@/components/sections/PageHeader";
import { PriceList } from "@/components/sections/Pricing";
import { CtaSection } from "@/components/sections/CtaSection";
import { Icon } from "@/components/ui/Icon";

/** Лендинг під пошуковий запит: короткий текст, концепт, ціни, CTA */
export function LandingPage({ landing }: { landing: Landing }) {
  const concept = getPortfolioItem(landing.conceptSlug);
  const pkg = packages.find((p) => p.id === landing.recommended);
  const mockups = concept ? (concept.story?.mockups ?? lifeImages(concept)) : [];
  return (
    <>
      <PageHeader title={landing.h1} lead={landing.lead} />

      <div className="container-site">
        <div className="flex flex-col gap-3 sm:flex-row">
          <OrderButton service={landing.recommended} size="lg">
            {pkg ? `Замовити «${pkg.name}»` : "Замовити логотип"}
            <Icon name="arrow-right" size={18} />
          </OrderButton>
        </div>
        <p className="mt-4 text-sm text-muted">{firstConceptsText}.</p>

        <ul className="mt-16 grid gap-10 border-t border-line pt-10 md:grid-cols-3">
          {landing.points.map((p) => (
            <li key={p.title}>
              <h2 className="font-display text-2xl font-medium">{p.title}</h2>
              <p className="mt-3 leading-relaxed text-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>

      {concept && (
        <>
          <MockupGallery
            title={`Приклад: концепт «${concept.title}»`}
            lead={`${concept.short}. Це концепт для вигаданого бренду, а не замовлення клієнта.`}
            images={mockups}
          />
          <div className="container-site mt-6">
            <Link
              href={`/portfolio/${concept.slug}`}
              className="inline-flex min-h-11 items-center gap-2 text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg"
            >
              Як ми працювали над «{concept.title}»
              <Icon name="arrow-right" size={16} />
            </Link>
          </div>
        </>
      )}

      <section className="container-site mt-20" aria-labelledby="landing-prices">
        <h2 id="landing-prices" className="mb-8 font-display text-3xl font-medium md:text-4xl">
          Ціни
        </h2>
        <PriceList />
        <Link
          href="/services"
          className="mt-6 inline-flex min-h-11 items-center gap-2 text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg"
        >
          Що входить у кожен пакет
          <Icon name="arrow-right" size={16} />
        </Link>
      </section>

      <div className="mt-16">
        <CtaSection />
      </div>
    </>
  );
}
