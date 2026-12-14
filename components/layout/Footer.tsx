import Link from "next/link";
import { landings } from "@/content/landings";
import { contacts, legalLinks, mainNav, profiles, siteConfig } from "@/content/site";
import { SocialIcons } from "@/components/ui/SocialLinks";
import { Wordmark } from "@/components/ui/Wordmark";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line pb-safe md:mt-32">
      <div className="container-site grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:py-16">
        <div className="max-w-sm">
          <Wordmark />
          <p className="mt-5 text-sm leading-relaxed text-muted">
            Інна, Алона й Денис. Логотипи, фірмовий стиль, шаблони для Instagram і сайти-візитки для
            малого бізнесу.
          </p>
          <SocialIcons className="mt-6" />
          <p className="mt-6 text-sm text-muted">
            Логотип для{" "}
            {landings.map((l, i) => (
              <span key={l.path}>
                {i > 0 && (i === landings.length - 1 ? " і " : ", ")}
                <Link
                  href={l.path}
                  className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg"
                >
                  {l.navLabel}
                </Link>
              </span>
            ))}
          </p>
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
            {contacts.telegram.enabled && (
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
            )}
            {contacts.instagram.enabled && (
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
            )}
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
            {profiles.map((p) => (
              <li key={p.label}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center hover:text-fg md:min-h-9"
                >
                  {p.label}
                </a>
              </li>
            ))}
            {contacts.workingHours && <li className="pt-2">{contacts.workingHours}</li>}
            <li className="pt-2">
              <Link
                href="/contacts"
                className="inline-flex min-h-11 items-center text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg md:min-h-9"
              >
                Залишити заявку
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-site flex flex-col gap-4 py-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {legalLinks.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-11 items-center hover:text-fg md:min-h-0"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <span>
            © {siteConfig.copyrightYear} {siteConfig.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
