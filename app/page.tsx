import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { CtaSection } from "@/components/sections/CtaSection";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { HumanMade } from "@/components/sections/HumanMade";
import { MiniAudit } from "@/components/sections/MiniAudit";
import { PortfolioPreview } from "@/components/sections/PortfolioPreview";
import { Pricing } from "@/components/sections/Pricing";
import { Process } from "@/components/sections/Process";
import { Quote } from "@/components/sections/Quote";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";

export const metadata: Metadata = pageMetadata({
  title: siteConfig.seo.defaultTitle,
  description: siteConfig.seo.description,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <HumanMade />
      <Process />
      <PortfolioPreview />
      <Quote />
      <Pricing />
      <Testimonials />
      <Faq />
      <MiniAudit />
      <CtaSection />
    </>
  );
}
