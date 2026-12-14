import { sectionsCopy } from "@/content/home";
import { portfolio, portfolioPreviewCount, type PortfolioItem } from "@/content/portfolio";
import { LinkButton } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PortfolioCard } from "@/components/portfolio/PortfolioCard";
import { Section } from "./Section";

export function PortfolioPreview() {
  const copy = sectionsCopy.portfolio;
  const shown = portfolio.slice(0, portfolioPreviewCount);
  const real = shown.filter((p) => !p.isConcept);
  const concepts = shown.filter((p) => p.isConcept);
  return (
    <Section id="portfolio" labelledBy="portfolio-title">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading id="portfolio-title" title={copy.title} lead={copy.lead} />
        <LinkButton
          href="/portfolio"
          variant="secondary"
          className="hidden shrink-0 md:inline-flex"
        >
          Усі роботи
          <Icon name="arrow-right" size={16} />
        </LinkButton>
      </div>
      {/* Коли з'являться реальні кейси, вони йдуть окремою групою над концептами */}
      {real.length > 0 ? (
        <>
          <h3 className="mt-12 text-sm font-semibold text-muted">Для клієнтів</h3>
          <WorksGrid items={real} />
          {concepts.length > 0 && (
            <>
              <h3 className="mt-16 text-sm font-semibold text-muted">Концепти</h3>
              <WorksGrid items={concepts} />
            </>
          )}
        </>
      ) : (
        <div className="mt-6">
          <WorksGrid items={concepts} />
        </div>
      )}
      <div className="mt-12 flex justify-center md:hidden">
        <LinkButton href="/portfolio" variant="secondary" size="lg" className="w-full sm:w-auto">
          Усі роботи
          <Icon name="arrow-right" size={16} />
        </LinkButton>
      </div>
    </Section>
  );
}

/** Перша робота — велика, решта — сіткою: нерівний ритм замість однакових плиток */
function WorksGrid({ items }: { items: PortfolioItem[] }) {
  const [first, ...rest] = items;
  if (!first) return null;
  return (
    <ul className="mt-6 grid gap-x-6 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
      <li className="md:col-span-2 xl:col-span-2 xl:row-span-2">
        <PortfolioCard item={first} large />
      </li>
      {rest.map((item) => (
        <li key={item.slug}>
          <PortfolioCard item={item} />
        </li>
      ))}
    </ul>
  );
}
