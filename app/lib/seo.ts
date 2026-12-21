import { db, type ProductRow, type ReviewRow } from "./db";

export const siteUrl = (process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || "https://aquatechvision.com").replace(/\/$/, "");
export type SiteLocale = "me" | "en";

const localeLabel: Record<SiteLocale, string> = { me: "sr-ME", en: "en" };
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

// The legacy visual layout is retained, but its most valuable crawlable copy
// is emitted in the requested language before client-side scripts run.
const serverMontenegrinCopy: Record<string, string> = {
  "Pool Care, Made Simple": "Bazen bez brige",
  "Complete Pool Care, All in One Place": "Sve za bazen na jednom mjestu",
  "Equipment Sales": "Prodaja opreme",
  "Equipment Installation": "Ugradnja opreme",
  "Pool Maintenance": "Održavanje bazena",
  "Pool Design &amp; Construction": "Projektovanje i izgradnja bazena",
  "Pool Design & Construction": "Projektovanje i izgradnja bazena",
  "Consultation and selection of the right equipment for your pool.": "Savjetovanje i izbor odgovarajuće opreme za vaš bazen.",
  "Equipment diagnostics and installation.": "Dijagnostika i ugradnja opreme.",
  "Systematic care for your pool using high-quality chemicals.": "Sistematska njega vašeg bazena uz visokokvalitetnu hemiju.",
  "Pool design and construction.": "Projektovanje i izgradnja bazena.",
  "Everything You Need to Know": "Sve što treba da znate",
  "Professional pool cleaning, maintenance, and repair services that keep your pool clear, balanced, and ready to enjoy.": "Profesionalna oprema, održavanje i izgradnja bazena u Ulcinju i Crnoj Gori.",
  "Latest Articles": "Najnoviji vodiči",
  "Our Clients Feedback.": "Iskustva naših klijenata.",
  "Pool Care FAQs": "Česta pitanja o bazenima"
};

function localizeLegacyHtml(html: string, locale: SiteLocale) {
  if (locale !== "me") return html;
  return Object.entries(serverMontenegrinCopy).reduce((result, [source, translation]) => result.replaceAll(source, translation), html);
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

export type SeoPage = { locale: SiteLocale; path: string; title: string; description: string; image?: string; schema?: unknown[]; bootstrap?: string; serverContent?: string };

const escapeHtml = (value: unknown) => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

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

export function storeServerContent(locale: SiteLocale) {
  const categories = db.prepare("select category, max(category_me) as category_me, count(*) as total from products group by category order by category").all() as { category:string; category_me:string | null; total:number }[];
  const heading = locale === "me" ? "Oprema za bazene" : "Pool equipment";
  const lead = locale === "me" ? "Profesionalna oprema za bazene u Ulcinju: pumpe, filteri, bazenska hemija, rasvjeta i pribor. Aquatech Vision pomaže pri odabiru i ugradnji sistema." : "Professional pool equipment in Ulcinj: pumps, filters, pool chemicals, lighting and accessories. Aquatech Vision helps with selection and installation.";
  return `<section class="server-seo-intro"><p class="eyebrow">Aquatech Vision · Ulcinj</p><h1>${heading}</h1><p>${lead}</p><nav aria-label="${locale === "me" ? "Kategorije opreme" : "Equipment categories"}" class="server-seo-links">${categories.map((category) => { const name = locale === "me" ? category.category_me || category.category : category.category; const slug = category.category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); return `<a href="/${locale}/store/category/${slug}">${escapeHtml(name)} <span>(${category.total})</span></a>`; }).join("")}</nav></section>`;
}

export function categoryServerContent(locale: SiteLocale, category: { category:string; category_me:string | null }) {
  const products = db.prepare("select * from products where category=? order by featured desc, created_at desc").all(category.category) as ProductRow[];
  const name = locale === "me" ? category.category_me || category.category : category.category;
  const description = locale === "me" ? `${name} za bazene: odaberite opremu uz stručnu pomoć Aquatech Vision u Ulcinju. Za ugradnju i provjeru kompatibilnosti kontaktirajte naš tim.` : `${name} for pools: choose equipment with expert help from Aquatech Vision in Ulcinj. Contact our team for installation and compatibility checks.`;
  return `<section class="server-seo-intro"><p class="eyebrow">Aquatech Vision · ${locale === "me" ? "kategorija" : "category"}</p><h1>${escapeHtml(name)}</h1><p>${escapeHtml(description)}</p><div class="server-seo-product-links">${products.map((product) => { const productName = locale === "me" ? product.name_me : product.name_en || product.name_me; const price = product.price == null ? (locale === "me" ? "Cijena na upit" : "Price on request") : `${product.price} ${product.currency || "EUR"}`; return `<a href="/${locale}/product/${encodeURIComponent(product.slug)}"><strong>${escapeHtml(productName)}</strong><span>${escapeHtml(price)}</span></a>`; }).join("")}</div></section>`;
}

export function productServerContent(locale: SiteLocale, product: ProductRow) {
  const name = locale === "me" ? product.name_me : product.name_en || product.name_me;
  const category = locale === "me" ? product.category_me || product.category : product.category;
  const description = locale === "me" ? product.description_me : product.description_en || product.description_me;
  const price = product.price == null ? (locale === "me" ? "Cijena na upit" : "Price on request") : `${product.price} ${product.currency || "EUR"}`;
  const availability = product.in_stock ? (locale === "me" ? "Na stanju" : "In stock") : (locale === "me" ? "Dostupno na upit" : "Available on request");
  const related = db.prepare("select * from products where category=? and id != ? order by featured desc, created_at desc limit 4").all(product.category, product.id) as ProductRow[];
  const documents = [[product.technical_data_sheet_url, locale === "me" ? "Tehnički list" : "Technical data sheet"], [product.technical_notice_url, locale === "me" ? "Tehničko uputstvo" : "Technical notice"], [product.product_parts_url, locale === "me" ? "Djelovi proizvoda" : "Product parts"]].filter(([href]) => href) as [string, string][];
  return `<section class="server-product-detail"><nav class="product-breadcrumb" aria-label="Breadcrumb"><a href="/${locale}/store">${locale === "me" ? "Oprema za bazene" : "Pool equipment"}</a><span>/</span><a href="/${locale}/store/category/${product.category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}">${escapeHtml(category)}</a></nav><div class="server-product-detail__grid"><img src="${escapeHtml(product.image_url)}" alt="${escapeHtml(name)}" width="700" height="600"><div><p class="eyebrow">${escapeHtml(category)}</p><h1>${escapeHtml(name)}</h1><p class="server-product-detail__price">${escapeHtml(price)}</p><p><strong>${escapeHtml(availability)}</strong></p><p>${escapeHtml(description || (locale === "me" ? "Profesionalna oprema za bazene odabrana od strane Aquatech Vision." : "Professional pool equipment selected by Aquatech Vision."))}</p>${documents.length ? `<p class="server-product-documents">${documents.map(([href, label]) => `<a href="${escapeHtml(href)}" target="_blank" rel="noopener">${escapeHtml(label)}</a>`).join("")}</p>` : ""}</div></div>${related.length ? `<aside class="server-related-products"><h2>${locale === "me" ? "Slični proizvodi" : "Related products"}</h2>${related.map((item) => `<a href="/${locale}/product/${encodeURIComponent(item.slug)}">${escapeHtml(locale === "me" ? item.name_me : item.name_en || item.name_me)}</a>`).join("")}</aside>` : ""}</section>`;
}

export function categorySeo(locale: SiteLocale, category: { category:string; category_me:string | null }) : SeoPage {
  const name = locale === "me" ? category.category_me || category.category : category.category;
  const slug = category.category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const path = `/store/category/${slug}`;
  const title = locale === "me" ? `${name} za bazene | Aquatech Vision` : `${name} for pools | Aquatech Vision`;
  const description = locale === "me" ? `Profesionalna kategorija ${name.toLowerCase()} za bazene. Savjetovanje, oprema i podrška Aquatech Vision u Ulcinju.` : `Professional ${name.toLowerCase()} for pools. Expert advice, equipment and support from Aquatech Vision in Ulcinj.`;
  return { locale, path, title, description, bootstrap: `window.__AQUATECH_CATEGORY=${JSON.stringify(category.category)};`, schema: [breadcrumbSchema(locale, [{ name: "Aquatech Vision", path: "/" }, { name: locale === "me" ? "Oprema za bazene" : "Pool equipment", path: "/store" }, { name, path }]), { "@context": "https://schema.org", "@type": "CollectionPage", name: title, description }] };
}

const services: Record<string, Record<SiteLocale, { title:string; description:string; h1:string; lead:string; points:string[] }>> = {
  "equipment-sales": {
    me: { title: "Prodaja opreme za bazene | Aquatech Vision", description: "Stručno savjetovanje i prodaja opreme za bazene u Ulcinju: pumpe, filteri, hemija i pribor.", h1: "Prodaja opreme za bazene", lead: "Pomažemo vam da izaberete pouzdanu opremu koja odgovara zapremini, načinu korišćenja i tehničkom sistemu vašeg bazena.", points: ["Pumpe, filteri, rasvjeta i bazenska hemija", "Savjetovanje prije kupovine", "Podrška za kompatibilnost opreme"] },
    en: { title: "Pool equipment sales | Aquatech Vision", description: "Expert advice and pool-equipment sales in Ulcinj: pumps, filters, chemicals and accessories.", h1: "Pool equipment sales", lead: "We help you select reliable equipment for your pool volume, usage and technical system.", points: ["Pumps, filters, lighting and pool chemicals", "Advice before purchase", "Equipment compatibility support"] }
  },
  "equipment-installation": {
    me: { title: "Ugradnja opreme za bazene | Aquatech Vision", description: "Dijagnostika i profesionalna ugradnja bazenske opreme u Ulcinju i Crnoj Gori.", h1: "Ugradnja opreme za bazene", lead: "Od dijagnostike do puštanja u rad, naš tim ugrađuje opremu i provjerava da sistem radi sigurno i efikasno.", points: ["Dijagnostika postojećeg sistema", "Ugradnja i testiranje komponenti", "Puštanje opreme u rad"] },
    en: { title: "Pool equipment installation | Aquatech Vision", description: "Diagnostics and professional pool-equipment installation in Ulcinj and Montenegro.", h1: "Pool equipment installation", lead: "From diagnostics to commissioning, our team installs equipment and checks that your system runs safely and efficiently.", points: ["Existing-system diagnostics", "Component installation and testing", "Equipment commissioning"] }
  },
  "pool-maintenance": {
    me: { title: "Održavanje bazena u Ulcinju | Aquatech Vision", description: "Redovno održavanje bazena, balans vode i provjera opreme u Ulcinju i Crnoj Gori.", h1: "Održavanje bazena", lead: "Redovan servis čuva vodu bistrom, opremu efikasnom i vaš bazen spremnim za uživanje tokom cijele sezone.", points: ["Čišćenje i balans vode", "Kontrola cirkulacije i filtera", "Plan održavanja za vaš bazen"] },
    en: { title: "Pool maintenance in Ulcinj | Aquatech Vision", description: "Regular pool maintenance, water balancing and equipment checks in Ulcinj and Montenegro.", h1: "Pool maintenance", lead: "Regular service keeps water clear, equipment efficient and your pool ready to enjoy throughout the season.", points: ["Cleaning and water balancing", "Circulation and filter checks", "A maintenance plan for your pool"] }
  },
  "pool-design-construction": {
    me: { title: "Izgradnja bazena u Crnoj Gori | Aquatech Vision", description: "Planiranje, projektovanje, oprema i nadzor izgradnje bazena u Ulcinju i Crnoj Gori.", h1: "Projektovanje i izgradnja bazena", lead: "Vodimo vas kroz planiranje, izbor opreme i tehnički nadzor kako bi novi bazen bio kvalitetan, funkcionalan i lak za održavanje.", points: ["Planiranje i projektovanje bazena", "Kompletna bazenska tehnika", "Nadzor ugradnje i završnih radova"] },
    en: { title: "Pool design and construction in Montenegro | Aquatech Vision", description: "Pool planning, design, equipment and construction supervision in Ulcinj and Montenegro.", h1: "Pool design and construction", lead: "We guide planning, equipment selection and technical supervision so your new pool is durable, functional and easy to maintain.", points: ["Pool planning and design", "Complete pool equipment", "Installation and finishing-work supervision"] }
  }
};

export function serviceSeo(locale: SiteLocale, slug: string): SeoPage | undefined {
  const service = services[slug]?.[locale];
  if (!service) return undefined;
  const path = `/services/${slug}`;
  return { locale, path, title: service.title, description: service.description, schema: [breadcrumbSchema(locale, [{ name: "Aquatech Vision", path: "/" }, { name: service.h1, path }]), { "@context": "https://schema.org", "@type": "Service", name: service.h1, description: service.description, provider: { "@type": "LocalBusiness", name: "Aquatech Vision" }, areaServed: "Montenegro" }] };
}

export function serviceContent(locale: SiteLocale, slug: string) { return services[slug]?.[locale]; }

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

export function articlesSeo(locale: SiteLocale): SeoPage {
  const title = locale === "me" ? "Vodiči za bazene i bazensku opremu | Aquatech Vision" : "Pool and pool-equipment guides | Aquatech Vision";
  const description = locale === "me" ? "Praktični vodiči o održavanju bazena, hemiji vode, filtraciji i izboru opreme za bazene." : "Practical guides to pool maintenance, water chemistry, filtration and choosing pool equipment.";
  return { locale, path: "/articles", title, description, schema: [breadcrumbSchema(locale, [{ name: "Aquatech Vision", path: "/" }, { name: locale === "me" ? "Vodiči" : "Guides", path: "/articles" }]), { "@context": "https://schema.org", "@type": "CollectionPage", name: title, description }] };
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
  const pageTitle = page.title.replace(/^Aquatech\s+Vision\s*[|–—-]\s*/i, "").replace(/\s*[|–—-]\s*Aquatech\s+Vision$/i, "").trim();
  const browserTitle = pageTitle && pageTitle.toLowerCase() !== "aquatech vision" ? `Aquatech Vision | ${pageTitle}` : "Aquatech Vision";
  const meta = `<base href="/"><title>${escapeAttribute(browserTitle)}</title><meta name="description" content="${escapeAttribute(page.description)}"><link rel="canonical" href="${escapeAttribute(canonical)}"><link rel="alternate" hreflang="sr-ME" href="${escapeAttribute(alternateMe)}"><link rel="alternate" hreflang="en" href="${escapeAttribute(alternateEn)}"><link rel="alternate" hreflang="x-default" href="${escapeAttribute(alternateMe)}"><meta property="og:type" content="website"><meta property="og:site_name" content="Aquatech Vision"><meta property="og:title" content="${escapeAttribute(page.title)}"><meta property="og:description" content="${escapeAttribute(page.description)}"><meta property="og:url" content="${escapeAttribute(canonical)}"><meta property="og:image" content="${escapeAttribute(image)}"><meta name="twitter:card" content="summary_large_image"><script>window.__AQUATECH_LANGUAGE=${JSON.stringify(page.locale)};${page.bootstrap || ""}</script>${(page.schema || []).map((item) => `<script type="application/ld+json">${scriptJson(item)}</script>`).join("")}`;
  const withoutOldSeo = localizeLegacyHtml(html, page.locale)
    .replace(/<title>[\s\S]*?<\/title>/i, "")
    .replace(/<meta\s+(?:name|property)=["'](?:description|og:[^"']+|twitter:[^"']+)["'][^>]*>\s*/gi, "")
    .replace(/<link\s+rel=["']canonical["'][^>]*>\s*/gi, "")
    .replace(/<base[^>]*>\s*/gi, "");
  const withServerContent = page.serverContent ? withoutOldSeo.replace(/<main\b[^>]*>/i, (openingTag) => `${openingTag}${page.serverContent}`) : withoutOldSeo;
  return withServerContent
    .replace(/<html([^>]*)>/i, (_match, attributes) => `<html${String(attributes).replace(/\s+lang=(?:"[^"]*"|'[^']*')/i, "")} lang="${localeLabel[page.locale]}">`)
    .replace(/<head([^>]*)>/i, `<head$1>${meta}<style>.server-seo-intro{max-width:1180px;margin:0 auto;padding:128px 28px 28px}.server-seo-intro h1{font-size:clamp(2.2rem,5vw,4.4rem);margin:.2em 0;color:#102133}.server-seo-intro>p:not(.eyebrow){max-width:760px;line-height:1.65;font-size:1.08rem}.server-seo-links,.server-seo-product-links{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px}.server-seo-links a,.server-seo-product-links a{border:1px solid #ccd8e5;padding:10px 13px;color:#102133;text-decoration:none}.server-seo-product-links a{display:flex;flex-direction:column;gap:4px}.server-seo-product-links span{font-size:.82rem}.server-product-detail{padding:128px 0 48px}.server-product-detail__grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:44px;align-items:start}.server-product-detail__grid img{width:100%;height:auto;object-fit:contain;background:#fff}.server-product-detail h1{font-size:clamp(2.1rem,5vw,4.2rem);margin:.2em 0}.server-product-detail__price{font-size:1.35rem;font-weight:800}.server-product-documents,.server-related-products{display:flex;gap:12px;flex-wrap:wrap}.server-product-documents a,.server-related-products a{color:#102133}.server-related-products{margin-top:38px;flex-direction:column}.server-related-products h2{margin:0}@media(max-width:760px){.server-seo-intro{padding:104px 18px 24px}.server-product-detail{padding:104px 18px 36px}.server-product-detail__grid{grid-template-columns:1fr;gap:24px}}</style>`);
}
