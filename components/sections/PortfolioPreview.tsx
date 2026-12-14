import { sectionsCopy } from "@/content/home";
import { portfolio, portfolioPreviewCount } from "@/content/portfolio";
import { LinkButton } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PortfolioCard } from "@/components/portfolio/PortfolioCard";
import { Section } from "./Section";

export function PortfolioPreview() {
  const copy = sectionsCopy.portfolio;
  return (
    <Section id="portfolio" labelledBy="portfolio-title">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading
          id="portfolio-title"
          index="03"
          eyebrow={copy.eyebrow}
          title={copy.title}
          lead={copy.lead}
        />
        <LinkButton
          href="/portfolio"
          variant="secondary"
          className="hidden shrink-0 md:inline-flex"
        >
          Усі роботи
          <Icon name="arrow-right" size={16} />
        </LinkButton>
      </div>
      <ul className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
        {portfolio.slice(0, portfolioPreviewCount).map((item, i) => (
          <Reveal as="li" key={item.slug} delay={(i % 3) * 0.08}>
            <PortfolioCard item={item} />
          </Reveal>
        ))}
      </ul>
      <div className="mt-12 flex justify-center md:hidden">
        <LinkButton href="/portfolio" variant="secondary" size="lg" className="w-full sm:w-auto">
          Усі роботи
          <Icon name="arrow-right" size={16} />
        </LinkButton>
      </div>
    </Section>
  );
}
