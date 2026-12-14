import { contacts, siteConfig } from "@/content/site";
import { siteUrl } from "@/lib/site-url";

/** schema.org Organization — лише реальні дані (порожні/TODO-поля не потрапляють) */
export function OrganizationJsonLd() {
  const isRealProfile = (url: string) => /^https:\/\/(t\.me|instagram\.com)\/[^/]+/.test(url);
  const sameAs = [contacts.telegram.url, contacts.instagram.url].filter(isRealProfile);

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteUrl,
    logo: `${siteUrl}/brand/logo-mark.svg`,
    description: siteConfig.seo.description,
    slogan: siteConfig.tagline,
  };
  if (sameAs.length) data.sameAs = sameAs;
  if (contacts.email) data.email = contacts.email;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
