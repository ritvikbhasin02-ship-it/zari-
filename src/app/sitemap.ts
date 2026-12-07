import type { MetadataRoute } from "next";
import { siteConfig } from "@/site.config";
import { collections } from "@/data/collections";
import { products } from "@/data/products";
import { journalPosts } from "@/data/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  // Preview mode is noindex, so we publish no URLs.
  if (!siteConfig.flags.indexable) return [];
  const staticPaths = [
    "/", "/collections", "/lookbook", "/story", "/craft", "/journal",
    "/size-guide", "/shipping-returns", "/early-access", "/contact", "/privacy", "/terms",
  ];
  const paths = [
    ...staticPaths,
    ...collections.map((c) => `/collections/${c.slug}`),
    ...products.map((p) => `/products/${p.slug}`),
    ...journalPosts.map((j) => `/journal/${j.slug}`),
  ];
  return paths.map((p) => ({
    url: `${siteConfig.url}${p === "/" ? "" : p}`,
    changeFrequency: "monthly" as const,
    priority: p === "/" ? 1 : 0.6,
  }));
}
