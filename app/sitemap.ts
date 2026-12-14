import type { MetadataRoute } from "next";
import { legalLinks, mainNav } from "@/content/site";
import { landings } from "@/content/landings";
import { portfolio } from "@/content/portfolio";
import { absoluteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = mainNav.map((item) => ({
    url: absoluteUrl(item.href),
    changeFrequency: "monthly" as const,
    priority: item.href === "/" ? 1 : 0.8,
  }));
  const works = portfolio.map((p) => ({
    url: absoluteUrl(`/portfolio/${p.slug}`),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));
  const legal = legalLinks.map((l) => ({
    url: absoluteUrl(l.href),
    changeFrequency: "yearly" as const,
    priority: 0.2,
  }));
  const landingPages = landings.map((l) => ({
    url: absoluteUrl(l.path),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));
  return [...pages, ...landingPages, ...works, ...legal];
}
