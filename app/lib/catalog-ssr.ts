import { db, publicProduct, type ProductRow } from "./db";
import type { SiteLocale } from "./seo";

const escapeHtml = (value: unknown) => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;").replace(/'/g, "&#39;");
const icon = (name: string, className = "ui-icon") => `<svg class="${className}" aria-hidden="true"><use href="assets/icons.svg#${name}" /></svg>`;
const localizedName = (product: ProductRow, locale: SiteLocale) => locale === "me" ? product.name_me : product.name_en || product.name_me;
const localizedCategory = (product: ProductRow, locale: SiteLocale) => locale === "me" ? product.category_me || product.category : product.category;
const localizedDescription = (product: ProductRow, locale: SiteLocale) => locale === "me" ? product.description_me : product.description_en || product.description_me;
const displayPrice = (product: ProductRow, locale: SiteLocale) => product.price == null ? (locale === "me" ? "Cijena na upit" : "Price on request") : `${product.price} ${product.currency || "EUR"}`;

function brand(product: ProductRow) { return product.name_me.match(/Kripsol|Hayward|Blueocean|Filtreau|DAB|Gemas|Starmatrix|Chint/i)?.[0] || "Aquatech Vision Select"; }
function code(product: ProductRow) { const hash = [...product.name_me].reduce((total, character) => (total * 31 + character.charCodeAt(0)) >>> 0, 7); return `PL-${hash.toString(36).toUpperCase().slice(-5).padStart(5, "0")}`; }

export function catalogBootstrap() {
  const products = db.prepare("select * from products order by featured desc, created_at desc").all() as ProductRow[];
  return JSON.stringify(products.map(publicProduct)).replace(/</g, "\\u003c");
}

export function storeInitialMarkup(locale: SiteLocale, category = "Pumps") {
  const pumpProducts = db.prepare("select * from products where category = ? order by case when price is null then 1 else 0 end, price desc, id desc").all(category) as ProductRow[];
  const products = pumpProducts.length ? pumpProducts : db.prepare("select * from products order by case when price is null then 1 else 0 end, price desc, id desc").all() as ProductRow[];
  const labels = locale === "me" ? { price: "Cijena", stock: "Na stanju", request: "Na upit", view: "Pogledajte proizvod" } : { price: "Price", stock: "In stock", request: "On request", view: "View product" };
  return products.map((product, index) => {
    const name = localizedName(product, locale);
    const available = Boolean(product.in_stock);
    return `<article class="store-card" data-reveal><a href="/${locale}/product/${encodeURIComponent(product.slug)}" aria-label="${escapeHtml(name)}"><div class="store-card-media"><span class="card-number">${String(index + 1).padStart(2, "0")}</span><span class="stock-pill ${available ? "" : "is-request"}">${available ? labels.stock : labels.request}</span><img src="${escapeHtml(product.image_url)}" alt="${escapeHtml(name)}" loading="${index < 4 ? "eager" : "lazy"}"${index < 4 ? ' fetchpriority="high"' : ""} decoding="async" width="420" height="360"></div><div class="store-card-content"><p>${escapeHtml(localizedCategory(product, locale))}</p><h2>${escapeHtml(name)}</h2><div class="product-meta"><span>${escapeHtml(brand(product))}</span><span>${code(product)}</span></div><div class="store-card-footer"><div><small>${labels.price}</small><strong>${escapeHtml(displayPrice(product, locale))}</strong></div><span class="store-card-action"><b>${labels.view}</b><i aria-hidden="true">${icon("arrow-up-right")}</i></span></div></div></a></article>`;
  }).join("");
}

function documentLink(href: string | null, label: string) {
  return href ? `<a class="document-link" href="${escapeHtml(href)}" target="_blank" rel="noopener">${icon("document")}${label}${icon("arrow-up-right", "ui-icon document-arrow")}</a>` : `<span class="document-link disabled-link" aria-disabled="true">${icon("document")}${label}</span>`;
}

export function productInitialMarkup(locale: SiteLocale, product: ProductRow) {
  const name = localizedName(product, locale);
  const category = localizedCategory(product, locale);
  const labels = locale === "me" ? { store: "Prodavnica", stock: "Na stanju", request: "Na upit", help: "Potrebna vam je pomoć pri izboru opreme?", ask: "Pitajte stručnjaka", warranty: "Zvanična garancija", delivery: "Brza dostava", support: "Stručna podrška", sheet: "Tehnički list", notice: "Tehničko uputstvo", parts: "Djelovi proizvoda" } : { store: "Store", stock: "In stock", request: "On request", help: "Need help choosing equipment?", ask: "Ask an expert", warranty: "Official warranty", delivery: "Fast delivery", support: "Expert support", sheet: "Technical data sheet", notice: "Technical notice", parts: "Product parts" };
  const categorySlug = product.category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `<nav class="product-breadcrumb" aria-label="Breadcrumb"><a href="/${locale}/store">${labels.store}</a><span>/</span><a href="/${locale}/store/category/${categorySlug}">${escapeHtml(category)}</a><span>/</span><span aria-current="page">${escapeHtml(name)}</span></nav><section class="product-detail"><div class="product-media-panel" data-reveal><div class="product-media-stage"><img src="${escapeHtml(product.image_url)}" alt="${escapeHtml(name)}" width="700" height="600"></div><div class="product-actions">${documentLink(product.technical_data_sheet_url, labels.sheet)}${documentLink(product.technical_notice_url, labels.notice)}${documentLink(product.product_parts_url, labels.parts)}</div></div><aside class="product-info-panel" data-reveal><p class="eyebrow">${escapeHtml(category)}</p><h1>${escapeHtml(name)}</h1><div class="product-price">${escapeHtml(displayPrice(product, locale))}</div><p class="stock-status">${product.in_stock ? labels.stock : labels.request}</p><p class="product-description">${escapeHtml(localizedDescription(product, locale))}</p><div class="product-order-box"><p>${labels.help}</p><a class="button button-primary" href="tel:+38267880676"><span>${labels.ask}</span>${icon("phone")}</a><div class="product-benefits"><span>${icon("shield-check")}<b>${labels.warranty}</b></span><span>${icon("truck")}<b>${labels.delivery}</b></span><span>${icon("headset")}<b>${labels.support}</b></span></div></div></aside></section>`;
}

export function injectMarkup(html: string, targetId: string, markup: string) {
  const matcher = new RegExp(`(<(?:div|main)(?:[^>]*?)\\bid=["']${targetId}["'](?:[^>]*)>)([\\s\\S]*?)(</(?:div|main)>)`, "i");
  return html.replace(matcher, `$1${markup}$3`);
}
