import type { Metadata } from "next";
import { LinkButton } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { LogoMark } from "@/components/ui/LogoMark";

export const metadata: Metadata = {
  title: "Сторінку не знайдено",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="relative container-site grid min-h-[calc(100dvh-var(--header-h)-4rem)] place-items-center py-16 text-center">
      <div>
        <div className="relative mx-auto w-fit">
          <p
            aria-hidden="true"
            className="font-display text-[clamp(7rem,32vw,16rem)] leading-none font-bold tracking-tighter text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.18)]"
          >
            404
          </p>
          <LogoMark
            animated
            className="animate-float-soft absolute inset-x-0 top-1/2 mx-auto w-1/2 -translate-y-1/2"
          />
        </div>
        <h1 className="mt-6 font-display text-3xl font-semibold md:text-4xl">
          Сторінку не знайдено
        </h1>
        <p className="mx-auto mt-4 max-w-md text-muted">
          Схоже, цю сторінку ще не намалювали. Поверніться на головну або подивіться наші роботи.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <LinkButton href="/" size="lg">
            На головну
            <Icon name="arrow-right" size={18} />
          </LinkButton>
          <LinkButton href="/portfolio" variant="secondary" size="lg">
            Портфоліо
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
