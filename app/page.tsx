import { CtaSection } from "@/components/sections/CtaSection";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { PortfolioPreview } from "@/components/sections/PortfolioPreview";
import { Pricing } from "@/components/sections/Pricing";
import { Process } from "@/components/sections/Process";
import { Quote } from "@/components/sections/Quote";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Process />
      <PortfolioPreview />
      <Quote />
      <Pricing />
      <Testimonials />
      <Faq />
      <CtaSection />
    </>
  );
}
