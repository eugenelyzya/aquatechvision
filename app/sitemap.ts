import type { MetadataRoute } from "next";
import { db, type ProductRow } from "./lib/db";
import { siteUrl } from "./lib/seo";

const staticPaths = ["", "/store", "/articles/how-often-should-you-clean-your-pool", "/articles/beginners-guide-to-pool-water-chemistry", "/articles/basics-of-pool-water-balance", "/articles/spring-pool-opening-checklist"];

export default function sitemap(): MetadataRoute.Sitemap {
  const products = db.prepare("select * from products").all() as ProductRow[];
  const entries = ["me", "en"].flatMap((locale) => [
    ...staticPaths.map((path) => ({ url: `${siteUrl}/${locale}${path}`, lastModified: new Date(), changeFrequency: path === "" ? "weekly" as const : "monthly" as const, priority: path === "" ? 1 : 0.8 })),
    ...products.map((product) => ({ url: `${siteUrl}/${locale}/product/${product.slug}`, lastModified: new Date(product.updated_at), changeFrequency: "weekly" as const, priority: 0.7 }))
  ]);
  return entries;
}
