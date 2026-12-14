import { hero } from "@/content/home";
import { isFilled } from "@/content/placeholders";
import { guarantee } from "@/content/services";
import { OrderButton } from "@/components/form/OrderButton";
import { LinkButton } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { HeroSketches } from "./HeroSketches";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative border-b border-line">
      <div className="container-site grid min-h-[calc(100dvh-var(--header-h))] grid-cols-[minmax(0,1fr)] items-center gap-14 py-12 md:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div>
          <p className="mb-8 text-sm text-muted">{hero.kicker}</p>

          {/* Без анімації появи: заголовок і підзаголовок — LCP-елементи */}
          <h1
            id="hero-title"
            className="font-display text-[2.4rem] leading-[1.02] font-medium tracking-tight text-balance xs:text-[2.7rem] sm:text-5xl md:text-6xl xl:text-[5rem]"
          >
            {hero.title.before} <em className="font-normal italic">{hero.title.accent}</em>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-relaxed text-pretty text-muted md:text-lg">
            {hero.subtitle}
          </p>

          <p className="mt-5 max-w-xl border-l-2 border-violet-soft/60 pl-4 text-base leading-relaxed text-pretty text-fg md:text-lg">
            {hero.positioning}
          </p>

          <div className="mt-10 flex flex-col gap-3 md:flex-row">
            <OrderButton service="logo" size="lg">
              {hero.primaryCta}
              <Icon name="arrow-right" size={18} />
            </OrderButton>
            <LinkButton href="/portfolio" variant="secondary" size="lg">
              {hero.secondaryCta}
            </LinkButton>
          </div>
          {isFilled(guarantee) && <p className="mt-5 text-sm text-muted">{guarantee}</p>}
        </div>

        <HeroSketches className="mx-auto w-full max-w-[30rem] px-2 pb-6" />
      </div>
    </section>
  );
}
