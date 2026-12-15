import { db, type ProductRow, type ReviewRow } from "./db";

export const siteUrl = (process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || "https://aquatechvision.com").replace(/\/$/, "");
export type SiteLocale = "me" | "en";

const localeLabel: Record<SiteLocale, string> = { me: "me-ME", en: "en" };
const defaultDescription: Record<SiteLocale, string> = {
  me: "Aquatech Vision: izgradnja bazena, bazenska oprema, ugradnja i održavanje bazena u Ulcinju i Crnoj Gori.",
  en: "Aquatech Vision: pool construction, pool equipment, installation and pool maintenance in Ulcinj and Montenegro."
};

function escapeAttribute(value: string) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

function scriptJson(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function cleanPath(pathname = "/") {
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return path === "/" ? "/" : path.replace(/\/$/, "");
}

export function localizedPath(locale: SiteLocale, path = "/") {
  const clean = cleanPath(path);
  return clean === "/" ? `/${locale}` : `/${locale}${clean}`;
}

export function absoluteUrl(path = "/") { return `${siteUrl}${cleanPath(path)}`; }

export type SeoPage = { locale: SiteLocale; path: string; title: string; description: string; image?: string; schema?: unknown[] };

export function homeSeo(locale: SiteLocale): SeoPage {
  const title = locale === "me" ? "Bazeni, bazenska oprema i izgradnja bazena | Aquatech Vision" : "Pools, pool equipment & pool construction | Aquatech Vision";
  return { locale, path: "/", title, description: defaultDescription[locale], schema: [localBusinessSchema(locale), faqSchema(locale), reviewSchemas()] };
}

export function storeSeo(locale: SiteLocale): SeoPage {
  return {
    locale, path: "/store", title: locale === "me" ? "Oprema za bazene | Aquatech Vision" : "Pool equipment store | Aquatech Vision",
    description: locale === "me" ? "Kupite profesionalnu opremu za bazene: pumpe, filtere, hemiju, rasvjetu i pribor. Aquatech Vision, Ulcinj." : "Shop professional pool equipment: pumps, filters, chemicals, lighting and accessories from Aquatech Vision, Ulcinj.",
    schema: [breadcrumbSchema(locale, [{ name: "Aquatech Vision", path: "/" }, { name: locale === "me" ? "Oprema za bazene" : "Pool equipment", path: "/store" }])]
  };
}

export function productSeo(locale: SiteLocale, product: ProductRow): SeoPage {
  const row = db.prepare("select * from seo_metadata where entity_type='product' and entity_id=?").get(product.id) as { title_me:string; title_en:string; description_me:string; description_en:string; json_ld:string } | undefined;
  const title = locale === "me" ? row?.title_me || `${product.name_me} | Aquatech Vision` : row?.title_en || `${product.name_en || product.name_me} | Aquatech Vision`;
  const description = locale === "me" ? row?.description_me || product.description_me : row?.description_en || product.description_en || product.description_me;
  const name = locale === "me" ? product.name_me : product.name_en || product.name_me;
  const schema = row?.json_ld ? JSON.parse(row.json_ld) : undefined;
  const path = `/product/${product.slug}`;
  return { locale, path, title, description, image: product.image_url, schema: [breadcrumbSchema(locale, [{ name: "Aquatech Vision", path: "/" }, { name: locale === "me" ? "Oprema za bazene" : "Pool equipment", path: "/store" }, { name, path }]), schema].filter(Boolean) };
}

const articleData: Record<string, Record<SiteLocale, { title:string; description:string }>> = {
  "how-often-should-you-clean-your-pool": { me: { title: "Koliko često treba čistiti bazen? | Aquatech Vision", description: "Praktičan vodič za sedmično čišćenje, testiranje vode i održavanje bazena u Ulcinju i Crnoj Gori." }, en: { title: "How often should you clean your pool? | Aquatech Vision", description: "A practical guide to weekly pool cleaning, water testing and pool maintenance in Ulcinj and Montenegro." } },
  "beginners-guide-to-pool-water-chemistry": { me: { title: "Vodič za hemiju vode u bazenu | Aquatech Vision", description: "Osnove pH vrijednosti, hlora, alkalnosti i sigurne hemije vode za bazene." }, en: { title: "Beginner's guide to pool water chemistry | Aquatech Vision", description: "The essentials of pH, chlorine, alkalinity and safe pool-water chemistry." } },
  "basics-of-pool-water-balance": { me: { title: "Osnove balansa vode u bazenu | Aquatech Vision", description: "Saznajte kako pH, alkalnost, dezinfekcija i cirkulacija održavaju bazen bistrim i bezbjednim." }, en: { title: "The basics of pool water balance | Aquatech Vision", description: "Learn how pH, alkalinity, sanitation and circulation keep a pool clear and safe." } },
  "spring-pool-opening-checklist": { me: { title: "Kontrolna lista za proljećno otvaranje bazena | Aquatech Vision", description: "Korak-po-korak lista za bezbjedno otvaranje bazena, provjeru opreme i pripremu vode." }, en: { title: "Spring pool opening checklist | Aquatech Vision", description: "A step-by-step checklist for safely opening a pool, checking equipment and preparing water." } }
};

export function articleSeo(locale: SiteLocale, slug: string): SeoPage | undefined {
  const item = articleData[slug]?.[locale];
  if (!item) return undefined;
  const path = `/articles/${slug}`;
  return { locale, path, ...item, schema: [breadcrumbSchema(locale, [{ name: "Aquatech Vision", path: "/" }, { name: item.title, path }]), { "@context": "https://schema.org", "@type": "Article", headline: item.title, description: item.description, author: { "@type": "Organization", name: "Aquatech Vision" }, publisher: { "@type": "Organization", name: "Aquatech Vision" }, mainEntityOfPage: absoluteUrl(localizedPath(locale, path)) }] };
}

function localBusinessSchema(locale: SiteLocale) {
  return { "@context": "https://schema.org", "@type": "LocalBusiness", "@id": `${siteUrl}/#business`, name: "Aquatech Vision", url: absoluteUrl(localizedPath(locale)), telephone: "+38267182456", image: absoluteUrl("/assets/aquatech-vision-logo.png"), description: defaultDescription[locale], address: { "@type": "PostalAddress", streetAddress: "Vellezerit Frasheri", addressLocality: "Ulcinj", postalCode: "85360", addressCountry: "ME" }, areaServed: [{ "@type": "City", name: "Ulcinj" }, { "@type": "Country", name: "Montenegro" }], sameAs: ["https://www.instagram.com/aquatechvision/"], knowsAbout: locale === "me" ? ["bazeni", "izgradnja bazena", "bazenska oprema", "održavanje bazena"] : ["pools", "pool construction", "pool equipment", "pool maintenance"] };
}

function faqSchema(locale: SiteLocale) {
  const entries = locale === "me" ? [["Koliko često treba čistiti bazen?", "Za većinu privatnih bazena preporučuje se redovno sedmično čišćenje, uz kratku provjeru vode i opreme tokom sedmice."], ["Da li nudite održavanje bazena?", "Da. Aquatech Vision pruža održavanje, dijagnostiku opreme, testiranje vode i pomoć pri izgradnji bazena u Ulcinju."]] : [["How often should a pool be cleaned?", "Most private pools benefit from regular weekly cleaning plus quick water and equipment checks throughout the week."], ["Do you offer pool maintenance?", "Yes. Aquatech Vision provides maintenance, equipment diagnostics, water testing and pool-construction support in Ulcinj."]];
  return { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: entries.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) };
}

function reviewSchemas() {
  const reviews = db.prepare("select * from reviews where published=1 order by sort_order,id limit 10").all() as ReviewRow[];
  return reviews.map((review) => ({ "@context": "https://schema.org", "@type": "Review", author: { "@type": "Person", name: review.name }, reviewBody: review.quote_en || review.quote_me, itemReviewed: { "@type": "LocalBusiness", name: "Aquatech Vision" } }));
}

function breadcrumbSchema(locale: SiteLocale, entries: { name:string; path:string }[]) {
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: entries.map((entry, index) => ({ "@type": "ListItem", position: index + 1, name: entry.name, item: absoluteUrl(localizedPath(locale, entry.path)) })) };
}

export function injectSeo(html: string, page: SeoPage) {
  const localized = localizedPath(page.locale, page.path);
  const alternateMe = absoluteUrl(localizedPath("me", page.path));
  const alternateEn = absoluteUrl(localizedPath("en", page.path));
  const canonical = absoluteUrl(localized);
  const image = page.image ? (page.image.startsWith("http") ? page.image : absoluteUrl(`/${page.image.replace(/^\//, "")}`)) : absoluteUrl("/assets/aquatech-vision-logo.png");
  const meta = `<base href="/"><title>${escapeAttribute(page.title)}</title><meta name="description" content="${escapeAttribute(page.description)}"><link rel="canonical" href="${escapeAttribute(canonical)}"><link rel="alternate" hreflang="me-ME" href="${escapeAttribute(alternateMe)}"><link rel="alternate" hreflang="en" href="${escapeAttribute(alternateEn)}"><link rel="alternate" hreflang="x-default" href="${escapeAttribute(alternateMe)}"><meta property="og:type" content="website"><meta property="og:site_name" content="Aquatech Vision"><meta property="og:title" content="${escapeAttribute(page.title)}"><meta property="og:description" content="${escapeAttribute(page.description)}"><meta property="og:url" content="${escapeAttribute(canonical)}"><meta property="og:image" content="${escapeAttribute(image)}"><meta name="twitter:card" content="summary_large_image"><script>window.__AQUATECH_LANGUAGE=${JSON.stringify(page.locale)};</script>${(page.schema || []).map((item) => `<script type="application/ld+json">${scriptJson(item)}</script>`).join("")}`;
  const withoutOldSeo = html
    .replace(/<title>[\s\S]*?<\/title>/i, "")
    .replace(/<meta\s+(?:name|property)=["'](?:description|og:[^"']+|twitter:[^"']+)["'][^>]*>\s*/gi, "")
    .replace(/<link\s+rel=["']canonical["'][^>]*>\s*/gi, "")
    .replace(/<base[^>]*>\s*/gi, "");
  return withoutOldSeo
    .replace(/<html([^>]*)>/i, (_match, attributes) => `<html${String(attributes).replace(/\s+lang=(?:"[^"]*"|'[^']*')/i, "")} lang="${localeLabel[page.locale]}">`)
    .replace(/<head([^>]*)>/i, `<head$1>${meta}`);
}
