import type { MetadataRoute } from "next";
import { statSync } from "node:fs";
import path from "node:path";
import { db, type ProductRow } from "./lib/db";
import { siteUrl } from "./lib/seo";

export const dynamic = "force-dynamic";

const staticPaths = ["", "/store", "/services/equipment-sales", "/services/equipment-installation", "/services/pool-maintenance", "/services/pool-design-construction", "/articles", "/articles/how-often-should-you-clean-your-pool", "/articles/beginners-guide-to-pool-water-chemistry", "/articles/basics-of-pool-water-balance", "/articles/spring-pool-opening-checklist"];
const staticLastModified = statSync(path.join(process.cwd(), "public", "index.html")).mtime;

export default function sitemap(): MetadataRoute.Sitemap {
  const products = db.prepare("select * from products").all() as ProductRow[];
  const categories = db.prepare("select distinct category from products order by category").all() as { category: string }[];
  const categoryPath = (category: string) => `/store/category/${category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
  const entries = ["me", "en"].flatMap((locale) => [
    ...staticPaths.map((path) => ({ url: `${siteUrl}/${locale}${path}`, lastModified: staticLastModified, changeFrequency: path === "" ? "weekly" as const : "monthly" as const, priority: path === "" ? 1 : 0.8 })),
    ...categories.map(({ category }) => ({ url: `${siteUrl}/${locale}${categoryPath(category)}`, lastModified: staticLastModified, changeFrequency: "weekly" as const, priority: 0.75 })),
    ...products.map((product) => ({ url: `${siteUrl}/${locale}/product/${product.slug}`, lastModified: new Date(product.updated_at), changeFrequency: "weekly" as const, priority: 0.7 }))
  ]);
  return entries;
}
