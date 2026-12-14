"use client";

import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { hero } from "@/content/home";
import { siteConfig } from "@/content/site";
import { OrderButton } from "@/components/form/OrderButton";
import { LinkButton } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { HeroLogo } from "@/components/three/HeroLogo";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Легкий паралакс: візуал їде повільніше за текст
  const visualY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 120]);
  const textY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -40]);

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* Тонка сітка-«креслення» на фоні */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.04)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)] bg-[size:56px_56px]"
      />
      <div className="relative container-site grid min-h-[calc(100dvh-var(--header-h))] items-center gap-6 py-10 md:py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-4">
        <m.div style={{ y: textY }} className="relative z-10">
          <m.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line-strong bg-white/[0.03] py-1.5 pr-4 pl-1.5 text-xs text-muted backdrop-blur sm:text-sm"
          >
            <span className="grid size-6 place-items-center rounded-full bg-brand text-bg">
              <Icon name="sparkle" size={12} />
            </span>
            {hero.eyebrow}
          </m.p>

          <h1
            id="hero-title"
            className="font-display text-[2rem] leading-[1.08] font-semibold tracking-tight text-balance xs:text-[2.25rem] sm:text-[2.6rem] md:text-6xl xl:text-[4.25rem]"
          >
            {hero.title.before} <span className="text-gradient">{hero.title.accent}</span>
          </h1>

          {/* Без анімації появи: це LCP-елемент на мобільних */}
          <p className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted md:text-lg">
            {hero.subtitle}
          </p>

          <m.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <OrderButton service="logo" size="lg">
              {hero.primaryCta}
              <Icon name="arrow-right" size={18} />
            </OrderButton>
            <LinkButton href="/portfolio" variant="secondary" size="lg">
              {hero.secondaryCta}
            </LinkButton>
          </m.div>

          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {hero.facts.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <Icon name="check" size={16} className="text-cyan-soft" />
                {f}
              </li>
            ))}
          </ul>
        </m.div>

        <m.div style={{ y: visualY }} className="relative">
          <HeroLogo className="mx-auto aspect-[5/4] w-full max-w-[38rem]" />
          <p className="pointer-events-none absolute bottom-[6%] left-1/2 hidden -translate-x-1/2 font-mono text-[0.65rem] tracking-[0.35em] whitespace-nowrap text-muted uppercase sm:block">
            {siteConfig.tagline}
          </p>
        </m.div>
      </div>
    </section>
  );
}
