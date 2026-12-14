import Link from "next/link";
import { contacts, legalLinks, mainNav, siteConfig } from "@/content/site";
import { BetaBadge } from "@/components/ui/BetaBadge";
import { SocialIcons } from "@/components/ui/SocialLinks";
import { Wordmark } from "@/components/ui/Wordmark";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line pb-safe md:mt-32">
      <div className="container-site grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:py-16">
        <div className="max-w-sm">
          <Wordmark />
          <p className="mt-4 font-mono text-xs tracking-[0.25em] text-muted uppercase">
            {siteConfig.tagline}
          </p>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            Логотипи, фірмовий стиль, дизайн для соцмереж і сайти-візитки для малого бізнесу.
          </p>
          <SocialIcons className="mt-6" />
        </div>

        <nav aria-label="Навігація у футері">
          <h2 className="mb-4 text-sm font-semibold">Навігація</h2>
          <ul className="space-y-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-sm text-muted transition-colors hover:text-fg md:min-h-9"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-sm font-semibold">Контакти</h2>
          <ul className="space-y-1 text-sm text-muted">
            <li>
              <a
                href={contacts.telegram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center hover:text-fg md:min-h-9"
              >
                Telegram {contacts.telegram.handle}
              </a>
            </li>
            <li>
              <a
                href={contacts.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center hover:text-fg md:min-h-9"
              >
                Instagram {contacts.instagram.handle}
              </a>
            </li>
            {contacts.email && (
              <li>
                <a
                  href={`mailto:${contacts.email}`}
                  className="inline-flex min-h-11 items-center hover:text-fg md:min-h-9"
                >
                  {contacts.email}
                </a>
              </li>
            )}
            <li className="pt-2">{contacts.workingHours}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-site flex flex-col gap-4 py-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {legalLinks.map((l) => (
              <li key={l.label}>
                {/* TODO: замінити "#" на реальні документи (content/site.ts → legalLinks) */}
                <Link
                  href={l.href}
                  className="inline-flex min-h-11 items-center hover:text-fg md:min-h-0"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <span>
              © {siteConfig.copyrightYear} {siteConfig.name}
            </span>
            <BetaBadge />
          </div>
        </div>
      </div>
    </footer>
  );
}
