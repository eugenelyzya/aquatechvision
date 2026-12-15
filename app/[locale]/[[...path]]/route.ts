import { db, type ProductRow } from "../../lib/db";
import { articleSeo, homeSeo, productSeo, storeSeo, type SiteLocale } from "../../lib/seo";
import { localizedLegacyPage } from "../../lib/legacy-page";

export const runtime = "nodejs";

const articles: Record<string, string> = {
  "how-often-should-you-clean-your-pool": "how-often-should-you-clean-your-pool.html",
  "beginners-guide-to-pool-water-chemistry": "beginners-guide-to-pool-water-chemistry.html",
  "basics-of-pool-water-balance": "basics-of-pool-water-balance.html",
  "spring-pool-opening-checklist": "spring-pool-opening-checklist.html"
};

export async function GET(_: Request, { params }: { params: { locale: string; path?: string[] } }) {
  if (params.locale !== "me" && params.locale !== "en") return new Response("Not found", { status: 404 });
  const locale = params.locale as SiteLocale;
  const path = params.path || [];
  if (!path.length) return localizedLegacyPage("index.html", homeSeo(locale));
  if (path.length === 1 && path[0] === "store") return localizedLegacyPage("store.html", storeSeo(locale));
  if (path.length === 2 && path[0] === "product") {
    const product = db.prepare("select * from products where slug=?").get(path[1]) as ProductRow | undefined;
    return product ? localizedLegacyPage("product.html", productSeo(locale, product)) : new Response("Not found", { status: 404 });
  }
  if (path.length === 2 && path[0] === "articles") {
    const seo = articleSeo(locale, path[1]);
    const file = articles[path[1]];
    return seo && file ? localizedLegacyPage(file, seo) : new Response("Not found", { status: 404 });
  }
  return new Response("Not found", { status: 404 });
}
