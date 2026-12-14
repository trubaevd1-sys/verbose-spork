import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { absoluteUrl } from "@/lib/site-url";

/**
 * Метадані сторінки з повними Open Graph / Twitter полями.
 * (У Next.js дочірній openGraph повністю замінює батьківський, тож збираємо його тут.)
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  /** Не додавати « — Logo.Craft» (для головної) */
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : siteConfig.seo.titleTemplate.replace("%s", title);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      url: absoluteUrl(path),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
