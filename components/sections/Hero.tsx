"use client";

import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { hero } from "@/content/home";
import { OrderButton } from "@/components/form/OrderButton";
import { LinkButton } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { HeroLogo } from "@/components/three/HeroLogo";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Легкий паралакс: знак їде повільніше за текст
  const visualY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 100]);

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative border-b border-line">
      <div className="container-site grid min-h-[calc(100dvh-var(--header-h))] items-center gap-8 py-12 md:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div className="relative z-10">
          <p className="mb-8 text-sm text-muted">{hero.kicker}</p>

          {/* Без анімації появи: заголовок і підзаголовок — LCP-елементи */}
          <h1
            id="hero-title"
            className="font-display text-[2.4rem] leading-[1.02] font-medium tracking-tight text-balance xs:text-[2.7rem] sm:text-5xl md:text-6xl xl:text-[5rem]"
          >
            {hero.title.before}{" "}
            <em className="font-normal text-violet-soft italic">{hero.title.accent}</em>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-relaxed text-pretty text-muted md:text-lg">
            {hero.subtitle}
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <OrderButton service="logo" size="lg">
              {hero.primaryCta}
              <Icon name="arrow-right" size={18} />
            </OrderButton>
            <LinkButton href="/portfolio" variant="secondary" size="lg">
              {hero.secondaryCta}
            </LinkButton>
          </div>
        </div>

        <m.div style={{ y: visualY }} className="relative">
          <HeroLogo className="mx-auto aspect-[5/4] w-full max-w-[34rem]" />
        </m.div>
      </div>
    </section>
  );
}
