import type { Metadata } from "next";
import { siteConfig } from "@/content/site";

/**
 * Метадані сторінки з повними Open Graph / Twitter полями.
 * (У Next.js дочірній openGraph повністю замінює батьківський, тож збираємо його тут.)
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = siteConfig.seo.titleTemplate.replace("%s", title);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      url: path,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
