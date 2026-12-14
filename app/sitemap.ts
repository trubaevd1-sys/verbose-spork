import type { MetadataRoute } from "next";
import { mainNav } from "@/content/site";
import { portfolio } from "@/content/portfolio";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = mainNav.map((item) => ({
    url: `${siteUrl}${item.href === "/" ? "" : item.href}`,
    changeFrequency: "monthly" as const,
    priority: item.href === "/" ? 1 : 0.8,
  }));
  const works = portfolio.map((p) => ({
    url: `${siteUrl}/portfolio/${p.slug}`,
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));
  return [...pages, ...works];
}
