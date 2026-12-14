import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { sectionsCopy } from "@/content/home";
import { OrderButton } from "@/components/form/OrderButton";
import { PageHeader } from "@/components/sections/PageHeader";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";

export const metadata: Metadata = pageMetadata({
  title: "Портфоліо: концепти логотипів для кав'ярень, салонів і ФОП",
  description:
    "Концепт-проєкти студії Logo.Craft: логотипи, фірмовий стиль і оформлення соцмереж для кав'ярень, салонів, Instagram-магазинів і блогерів.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        title={
          <>
            Наші <em className="font-normal text-violet-soft italic">концепти</em>
          </>
        }
        lead={sectionsCopy.portfolio.lead}
      />
      <section aria-labelledby="works-title" className="container-site py-8">
        <h2 id="works-title" className="sr-only">
          Роботи
        </h2>
        <PortfolioGrid />
      </section>
      <section className="container-site mt-20 text-center">
        <p className="font-display text-2xl font-semibold md:text-3xl">
          Хочете такий самий рівень для свого бізнесу?
        </p>
        <OrderButton size="lg" className="mt-8">
          Обговорити проєкт
        </OrderButton>
      </section>
    </>
  );
}
