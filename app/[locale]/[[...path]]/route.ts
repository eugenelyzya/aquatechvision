import { db, type ProductRow } from "../../lib/db";
import { articleSeo, articlesSeo, categorySeo, homeSeo, productSeo, serviceContent, serviceSeo, storeSeo, type SiteLocale } from "../../lib/seo";
import { localizedLegacyPage } from "../../lib/legacy-page";
import { marketingPage } from "../../lib/marketing-page";
import { catalogBootstrap, injectMarkup, productInitialMarkup, storeInitialMarkup } from "../../lib/catalog-ssr";

export const runtime = "nodejs";

const articles: Record<string, string> = {
  "how-often-should-you-clean-your-pool": "how-often-should-you-clean-your-pool.html",
  "beginners-guide-to-pool-water-chemistry": "beginners-guide-to-pool-water-chemistry.html",
  "basics-of-pool-water-balance": "basics-of-pool-water-balance.html",
  "spring-pool-opening-checklist": "spring-pool-opening-checklist.html"
};

export async function GET(_: Request, { params }: { params: Promise<{ locale: string; path?: string[] }> }) {
  if ((await params).locale !== "me" && (await params).locale !== "en") return new Response("Not found", { status: 404 });
  const locale = (await params).locale as SiteLocale;
  const path = (await params).path || [];
  if (!path.length) return localizedLegacyPage("index.html", homeSeo(locale));
  if (path.length === 1 && path[0] === "store") {
    const seo = { ...storeSeo(locale), bootstrap: `window.__AQUATECH_SERVER_PRODUCTS=${catalogBootstrap()};` };
    return localizedLegacyPage("store.html", seo, (html) => injectMarkup(html, "productGrid", storeInitialMarkup(locale)));
  }
  if (path.length === 3 && path[0] === "store" && path[1] === "category") {
    const category = db.prepare("select category, category_me from products where lower(replace(replace(category, ' ', '-'), '/', '-')) = ? limit 1").get(path[2]) as { category:string; category_me:string | null } | undefined;
    if (!category) return new Response("Not found", { status: 404 });
    const categoryPage = categorySeo(locale, category);
    const seo = { ...categoryPage, bootstrap: `${categoryPage.bootstrap || ""}window.__AQUATECH_SERVER_PRODUCTS=${catalogBootstrap()};` };
    return localizedLegacyPage("store.html", seo, (html) => injectMarkup(html, "productGrid", storeInitialMarkup(locale, category.category)));
  }
  if (path.length === 2 && path[0] === "services") {
    const seo = serviceSeo(locale, path[1]);
    const content = serviceContent(locale, path[1]);
    return seo && content ? marketingPage(seo, { eyebrow: locale === "me" ? "Aquatech Vision · Ulcinj" : "Aquatech Vision · Ulcinj", heading: content.h1, lead: content.lead, points: content.points, cta: locale === "me" ? "Pogledajte opremu" : "View equipment" }) : new Response("Not found", { status: 404 });
  }
  if (path.length === 1 && path[0] === "articles") {
    const seo = articlesSeo(locale);
    const titles = locale === "me" ? ["Koliko često treba čistiti bazen?", "Vodič za početnike: hemija vode u bazenu", "Osnove balansa vode u bazenu", "Kontrolna lista za proljećno otvaranje bazena"] : ["How often should you clean your pool?", "Beginner's guide to pool water chemistry", "The basics of pool water balance", "Spring pool opening checklist"];
    const slugs = ["how-often-should-you-clean-your-pool", "beginners-guide-to-pool-water-chemistry", "basics-of-pool-water-balance", "spring-pool-opening-checklist"];
    return marketingPage(seo, { eyebrow: locale === "me" ? "Aquatech Vision vodiči" : "Aquatech Vision guides", heading: locale === "me" ? "Vodiči za bazene" : "Pool guides", lead: seo.description, points: titles, links: titles.map((label, index) => ({ label, href: `/${locale}/articles/${slugs[index]}` })), cta: locale === "me" ? "Pogledajte opremu" : "View equipment" });
  }
  if (path.length === 2 && path[0] === "product") {
    const product = db.prepare("select * from products where slug=?").get(path[1]) as ProductRow | undefined;
    if (!product) return new Response("Not found", { status: 404 });
    const seo = { ...productSeo(locale, product), bootstrap: `window.__AQUATECH_SERVER_PRODUCTS=${catalogBootstrap()};` };
    return localizedLegacyPage("product.html", seo, (html) => injectMarkup(html, "productPage", productInitialMarkup(locale, product)));
  }
  if (path.length === 2 && path[0] === "articles") {
    const seo = articleSeo(locale, path[1]);
    const file = articles[path[1]];
    return seo && file ? localizedLegacyPage(file, seo) : new Response("Not found", { status: 404 });
  }
  return new Response("Not found", { status: 404 });
}
