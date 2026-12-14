"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { mainNav, siteConfig } from "@/content/site";
import { OrderButton } from "@/components/form/OrderButton";
import { BetaBadge } from "@/components/ui/BetaBadge";
import { Icon } from "@/components/ui/Icon";
import { Wordmark } from "@/components/ui/Wordmark";
import { SocialButtons } from "@/components/ui/SocialLinks";
import { cn } from "@/lib/cn";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname() ?? "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Повноекранне меню: блокуємо скрол і закриваємо по Esc
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
      >
        Перейти до змісту
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 pt-safe transition-[background-color,border-color,backdrop-filter] duration-300",
          scrolled || menuOpen
            ? "border-b border-line bg-bg/75 backdrop-blur-xl"
            : "border-b border-transparent",
        )}
      >
        <div className="container-site flex h-[var(--header-h)] items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Wordmark onClick={close} />
            <BetaBadge className="hidden xs:inline-flex" />
          </div>

          <nav aria-label="Головне меню" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium transition-colors",
                        active ? "text-fg" : "text-muted hover:text-fg",
                      )}
                    >
                      {item.label}
                      {active && (
                        <span
                          className="absolute inset-x-4 -bottom-0.5 h-px bg-gradient-to-r from-cyan to-violet"
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            {siteConfig.features.showAuth && (
              <Link
                href="#"
                className="hidden min-h-11 items-center px-3 text-sm text-muted hover:text-fg lg:inline-flex"
              >
                Увійти
              </Link>
            )}
            <OrderButton className="hidden md:inline-flex">Замовити</OrderButton>
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full border border-line-strong lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Закрити меню" : "Відкрити меню"}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <Icon name={menuOpen ? "close" : "menu"} size={22} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <m.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex h-dvh flex-col bg-bg/95 backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="container-site flex scroll-thin flex-1 flex-col overflow-y-auto pt-[calc(var(--header-h)+env(safe-area-inset-top)+1.5rem)] pb-safe">
              <nav aria-label="Мобільне меню">
                <ul className="flex flex-col">
                  {mainNav.map((item, i) => {
                    const active = isActive(pathname, item.href);
                    return (
                      <m.li
                        key={item.href}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: 0.04 * i + 0.05,
                          duration: 0.4,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="border-b border-line"
                      >
                        <Link
                          href={item.href}
                          onClick={close}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex min-h-16 items-center justify-between font-display text-2xl font-semibold xs:text-3xl",
                            active ? "text-gradient" : "text-fg",
                          )}
                        >
                          {item.label}
                          <Icon name="arrow-up-right" size={22} className="text-muted" />
                        </Link>
                      </m.li>
                    );
                  })}
                </ul>
              </nav>
              <div className="mt-auto flex flex-col gap-6 py-8">
                <OrderButton size="lg" onClick={close} className="w-full">
                  Замовити
                </OrderButton>
                <SocialButtons className="[&>a]:flex-1" />
                <BetaBadge className="self-start" />
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
