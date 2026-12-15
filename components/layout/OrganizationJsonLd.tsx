import { contacts, profiles, siteConfig } from "@/content/site";
import { siteUrl } from "@/lib/site-url";

/**
 * schema.org ProfessionalService — лише реальні дані:
 * незаповнені контакти (плейсхолдери) у розмітку не потрапляють.
 */
export function OrganizationJsonLd() {
  const sameAs = [
    contacts.telegram.url,
    contacts.instagram.url,
    ...profiles.map((p) => p.url),
  ].filter(Boolean);

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    url: `${siteUrl}/`,
    // Google показує логотип на білому фоні — тому світлий варіант знака
    logo: `${siteUrl}/brand/logo-mark-light.svg`,
    description: siteConfig.seo.description,
    priceRange: siteConfig.seo.priceRange,
    areaServed: { "@type": "Country", name: "Україна" },
    knowsLanguage: "uk",
  };
  if (sameAs.length) data.sameAs = sameAs;
  if (contacts.email) data.email = contacts.email;
  if (contacts.phone) data.telephone = contacts.phone;

  return <JsonLd data={data} />;
}

/** Вставляє JSON-LD безпечно (екранує «<») */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
