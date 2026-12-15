const productRoot = document.querySelector("#productPage");
const params = new URLSearchParams(window.location.search);
const categoryName = params.get("category");
const productName = params.get("product");
const pathProductSlug = window.location.pathname.match(/^\/(?:me|en)\/product\/([^/?#]+)/)?.[1];
const productSlug = params.get("slug") || (pathProductSlug ? decodeURIComponent(pathProductSlug) : null);
const routeLocale = window.location.pathname.match(/^\/(me|en)(?:\/|$)/)?.[1];
const storeHref = routeLocale ? `/${routeLocale}/store` : "store.html";
let catalogSource = window.AquatechProducts?.getCatalog?.() || STORE_CATALOG;
let category = catalogSource.find((item) => item.category === categoryName || item.products.some((entry) => entry.slug === productSlug));
let product = category?.products.find((item) => item.slug === productSlug || item.name === productName);

if (!productRoot) throw new Error("Product page root was not found.");

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[character]);
}

function formatPrice(item) {
  const price = productMetaPrice(item);
  return price == null ? window.i18n.t("priceOnRequest") : `${price} EUR`;
}

function displayProductName(item) {
  return productMetaName(item, window.i18n.getCurrentLanguage());
}

function displayProductDescription(item) {
  if (!item.description) return window.i18n.t("productDefaultDescription");
  if (typeof item.description === "string") return item.description;
  return item.description[window.i18n.getCurrentLanguage()] || item.description.en || window.i18n.t("productDefaultDescription");
}

function displayCategoryName(item) {
  if (window.i18n.getCurrentLanguage() === "en" && item?.label_en) return item.label_en;
  if (window.i18n.getCurrentLanguage() === "me" && item?.label_me) return item.label_me;
  return window.i18n.categoryLabel(item?.category || "");
}

function icon(name, className = "ui-icon") {
  return `<svg class="${className}" aria-hidden="true"><use href="assets/icons.svg#${name}" /></svg>`;
}

function documentButton(item, key) {
  const href = item.documents?.[key];
  const label = window.i18n.t(key);
  if (!href) return `<span class="document-link disabled-link" aria-disabled="true">${icon("document")}${escapeHtml(label)}</span>`;
  return `<a class="document-link" href="${escapeHtml(href)}" target="_blank" rel="noopener">${icon("document")}${escapeHtml(label)}${icon("arrow-up-right", "ui-icon document-arrow")}</a>`;
}

function renderProduct() {
  if (!category || !product || HIDDEN_PRODUCTS.has(product.name)) {
    document.title = `${window.i18n.t("productNotFound")} | Aquatech Vision`;
    productRoot.innerHTML = `<section class="missing-product"><div><p class="eyebrow">404</p><h1>${escapeHtml(window.i18n.t("productNotFoundText"))}</h1><a class="button button-primary" href="${storeHref}"><span>${escapeHtml(window.i18n.t("backToStore"))}</span>${icon("arrow-right")}</a></div></section>`;
    return;
  }

  const name = displayProductName(product);
  const description = displayProductDescription(product);
  const categoryLabel = displayCategoryName(category);
  document.title = `${name} | Aquatech Vision`;
  productRoot.innerHTML = `
    <nav class="product-breadcrumb" aria-label="Breadcrumb"><a href="${storeHref}">${escapeHtml(window.i18n.t("navStore"))}</a><span>/</span><a href="${storeHref}?category=${encodeURIComponent(category.category)}">${escapeHtml(categoryLabel)}</a><span>/</span><span aria-current="page">${escapeHtml(name)}</span></nav>
    <section class="product-detail">
      <div class="product-media-panel" data-reveal>
        <div class="product-media-stage"><img src="${escapeHtml(product.image)}" alt="${escapeHtml(name)}" width="700" height="600" /></div>
        <div class="product-actions">${documentButton(product, "technicalDataSheet")}${documentButton(product, "technicalNotice")}${documentButton(product, "productParts")}</div>
      </div>
      <aside class="product-info-panel" data-reveal>
        <p class="eyebrow">${escapeHtml(categoryLabel)}</p>
        <h1>${escapeHtml(name)}</h1>
        <div class="product-price">${escapeHtml(formatPrice(product))}</div>
        <p class="stock-status">${escapeHtml(product.in_stock === false ? window.i18n.t("consultLabel") : window.i18n.t("stock"))}</p>
        <p class="product-description">${escapeHtml(description)}</p>
        <div class="product-order-box">
          <p>${escapeHtml(window.i18n.t("orderHelp"))}</p>
          <a class="button button-primary" href="tel:+38267880676"><span>${escapeHtml(window.i18n.t("askExpert"))}</span>${icon("phone")}</a>
          <div class="product-benefits"><span>${icon("shield-check")}<b>${escapeHtml(window.i18n.t("warrantyTitle"))}</b></span><span>${icon("truck")}<b>${escapeHtml(window.i18n.t("deliveryTitle"))}</b></span><span>${icon("headset")}<b>${escapeHtml(window.i18n.t("supportTitle"))}</b></span></div>
        </div>
      </aside>
    </section>`;
window.AquatechMotion?.refresh(productRoot);
}

window.addEventListener("languagechange", renderProduct);
window.addEventListener("aquatechproductschange", (event) => {
  catalogSource = event.detail.catalog;
  category = catalogSource.find((item) => item.category === categoryName || item.products.some((entry) => entry.slug === productSlug));
  product = category?.products.find((item) => item.slug === productSlug || item.name === productName);
  renderProduct();
});
renderProduct();
