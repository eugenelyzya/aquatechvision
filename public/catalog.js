const tabsRoot = document.querySelector("#categoryTabs");
const gridRoot = document.querySelector("#productGrid");
const summaryRoot = document.querySelector("#categorySummary");
const searchInput = document.querySelector("#productSearch");
const clearSearch = document.querySelector("#clearSearch");
const emptyState = document.querySelector("#emptyState");
const catalogTotal = document.querySelector("[data-catalog-total]");
const viewButtons = document.querySelectorAll("[data-view]");
const categoryScrollButtons = document.querySelectorAll("[data-category-scroll]");
const customSort = document.querySelector("[data-custom-sort]");
const sortTrigger = customSort?.querySelector(".custom-sort-trigger");
const sortCurrent = customSort?.querySelector("[data-sort-current]");
const sortOptions = customSort?.querySelectorAll("[data-sort-value]") || [];
const STORE_CATEGORY_ORDER = ["Pumps"];
const ALL_CATEGORY = "all";

const catalogSource = window.AquatechProducts?.getCatalog?.() || STORE_CATALOG;
const catalogLoadedFromDatabase = catalogSource !== STORE_CATALOG;
const orderedCatalog = [...catalogSource].sort((first, second) => {
  const rank = (category) => {
    const index = STORE_CATEGORY_ORDER.indexOf(category);
    return index === -1 ? STORE_CATEGORY_ORDER.length : index;
  };
  return rank(first.category) - rank(second.category);
});

const catalogEntries = orderedCatalog.flatMap((category) => category.products
  .filter((product) => !HIDDEN_PRODUCTS.has(product.name))
  .map((product) => ({ product, category })));

const params = new URLSearchParams(window.location.search);
const requestedCategory = window.__AQUATECH_CATEGORY || params.get("category");
let activeCategory = requestedCategory === ALL_CATEGORY || orderedCatalog.some((item) => item.category === requestedCategory)
  ? requestedCategory
  : orderedCatalog[0]?.category;
let searchQuery = "";
let sortMode = "price-desc";
const SORT_LABEL_KEYS = {
  "price-asc": "sortPriceAsc",
  "price-desc": "sortPriceDesc",
  name: "sortName"
};

if (catalogTotal) catalogTotal.textContent = `${catalogEntries.length}+`;

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;"
  })[character]);
}

function productUrl(product, category) {
  const locale = window.location.pathname.match(/^\/(me|en)(?:\/|$)/)?.[1];
  if (locale && product.slug) return `/${locale}/product/${encodeURIComponent(product.slug)}`;
  const query = new URLSearchParams({ category, product: product.name });
  if (product.slug) query.set("slug", product.slug);
  return `product.html?${query.toString()}`;
}

function formatPrice(product) {
  const price = productMetaPrice(product);
  return price == null ? window.i18n.t("priceOnRequest") : `${price} EUR`;
}

function productName(product) {
  return productMetaName(product, window.i18n.getCurrentLanguage());
}

function categoryName(category) {
  if (category?.category === ALL_CATEGORY) return window.i18n.t("categoryAll");
  if (window.i18n.getCurrentLanguage() === "en" && category?.label_en) return category.label_en;
  if (window.i18n.getCurrentLanguage() === "me" && category?.label_me) return category.label_me;
  return window.i18n.categoryLabel(category?.category || category);
}

function productThumb(product) {
  return typeof PRODUCT_THUMBNAILS === "undefined"
    ? product.image
    : PRODUCT_THUMBNAILS[product.image] || product.image;
}

function currentLocale() {
  return window.i18n.getCurrentLanguage() === "me" ? "sr-Latn-ME" : window.i18n.getCurrentLanguage();
}

function productBrand(product) {
  const knownBrand = product.name.match(/Kripsol|Hayward|Blueocean|Filtreau|DAB|Gemas|Starmatrix|Chint/i)?.[0];
  return knownBrand || "Aquatech Vision Select";
}

function productCode(product) {
  const hash = [...product.name].reduce((total, character) => (total * 31 + character.charCodeAt(0)) >>> 0, 7);
  return `PL-${hash.toString(36).toUpperCase().slice(-5).padStart(5, "0")}`;
}

function sortEntries(entries) {
  const sorted = [...entries];
  if (sortMode === "price-asc") {
    return sorted.sort((a, b) => (productMetaPrice(a.product) ?? Number.MAX_SAFE_INTEGER) - (productMetaPrice(b.product) ?? Number.MAX_SAFE_INTEGER));
  }
  if (sortMode === "price-desc") {
    return sorted.sort((a, b) => (productMetaPrice(b.product) ?? -1) - (productMetaPrice(a.product) ?? -1));
  }
  if (sortMode === "name") {
    return sorted.sort((a, b) => productName(a.product).localeCompare(productName(b.product), currentLocale()));
  }
  return sorted.sort((a, b) => {
    const firstHasPrice = productMetaPrice(a.product) != null;
    const secondHasPrice = productMetaPrice(b.product) != null;
    return firstHasPrice === secondHasPrice ? 0 : firstHasPrice ? -1 : 1;
  });
}

function renderCategories() {
  if (!tabsRoot) return;
  const categories = [{ category: ALL_CATEGORY }, ...orderedCatalog];
  tabsRoot.innerHTML = categories.map((category) => {
    const isActive = category.category === activeCategory;
    const label = categoryName(category);
    const count = category.category === ALL_CATEGORY
      ? catalogEntries.length
      : catalogEntries.filter((entry) => entry.category.category === category.category).length;
    return `<button type="button" role="tab" aria-selected="${isActive}" class="${isActive ? "active" : ""}" data-category="${escapeHtml(category.category)}"><span>${escapeHtml(label)}</span><small>${count}</small></button>`;
  }).join("");
  requestAnimationFrame(() => {
    tabsRoot.querySelector("button.active")?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    updateCategoryRail();
  });
}

function updateCategoryRail() {
  if (!tabsRoot || categoryScrollButtons.length !== 2) return;
  const maxScroll = Math.max(0, tabsRoot.scrollWidth - tabsRoot.clientWidth);
  categoryScrollButtons[0].disabled = tabsRoot.scrollLeft <= 2;
  categoryScrollButtons[1].disabled = tabsRoot.scrollLeft >= maxScroll - 2;
}

function updateSortUi() {
  if (sortCurrent) sortCurrent.textContent = window.i18n.t(SORT_LABEL_KEYS[sortMode]);
  sortOptions.forEach((option) => {
    const isActive = option.dataset.sortValue === sortMode;
    option.classList.toggle("active", isActive);
    option.setAttribute("aria-selected", String(isActive));
  });
}

function closeSort() {
  customSort?.classList.remove("is-open");
  sortTrigger?.setAttribute("aria-expanded", "false");
}

function visibleProducts() {
  const query = searchQuery.trim().toLocaleLowerCase(currentLocale());
  let entries = query || activeCategory === ALL_CATEGORY
    ? catalogEntries
    : catalogEntries.filter((entry) => entry.category.category === activeCategory);

  if (query) {
    entries = entries.filter(({ product, category }) => {
      const haystack = `${product.name} ${productName(product)} ${categoryName(category)} ${productBrand(product)}`;
      return haystack.toLocaleLowerCase(currentLocale()).includes(query);
    });
  }
  return sortEntries(entries);
}

function renderProducts() {
  if (!gridRoot || !summaryRoot) return;
  const entries = visibleProducts();
  const activeLabel = activeCategory === ALL_CATEGORY
    ? window.i18n.t("categoryAll")
    : categoryName(orderedCatalog.find((category) => category.category === activeCategory));

  summaryRoot.textContent = searchQuery
    ? window.i18n.t("searchResultsAll", { count: entries.length })
    : window.i18n.t(activeCategory === ALL_CATEGORY ? "productsAvailable" : "productsIn", { count: entries.length, category: activeLabel });

  gridRoot.innerHTML = entries.map(({ product, category }, index) => {
    const name = productName(product);
    const label = categoryName(category);
    const hasPrice = productMetaPrice(product) != null;
    const inStock = product.in_stock !== false;
    const image = productThumb(product);
    const fallback = image === product.image ? "" : ` data-fallback-src="${escapeHtml(product.image)}"`;
    const srcset = image === product.image ? "" : ` srcset="${escapeHtml(image)} 420w" sizes="(max-width: 640px) 150px, (max-width: 980px) 45vw, (max-width: 1240px) 30vw, 22vw"`;
    const loading = index < 4 ? "eager" : "lazy";
    const priority = index < 4 ? ' fetchpriority="high"' : "";
    return `
      <article class="store-card" data-reveal>
        <a href="${productUrl(product, category.category)}" aria-label="${escapeHtml(name)}">
          <div class="store-card-media">
            <span class="card-number">${String(index + 1).padStart(2, "0")}</span>
            <span class="stock-pill ${inStock ? "" : "is-request"}">${escapeHtml(window.i18n.t(inStock ? "inStockBadge" : "consultLabel"))}</span>
            <img src="${escapeHtml(image)}"${srcset}${fallback} alt="${escapeHtml(name)}" loading="${loading}"${priority} decoding="async" width="420" height="360" />
          </div>
          <div class="store-card-content">
            <p>${escapeHtml(label)}</p>
            <h2>${escapeHtml(name)}</h2>
            <div class="product-meta"><span>${escapeHtml(productBrand(product))}</span><span>${productCode(product)}</span></div>
            <div class="store-card-footer"><div><small>${escapeHtml(window.i18n.t("priceLabel"))}</small><strong>${escapeHtml(formatPrice(product))}</strong></div><span class="store-card-action"><b>${escapeHtml(window.i18n.t("viewProduct"))}</b><i aria-hidden="true"><svg class="ui-icon"><use href="assets/icons.svg#arrow-up-right" /></svg></i></span></div>
          </div>
        </a>
      </article>`;
  }).join("");

  emptyState.hidden = entries.length > 0;
  gridRoot.hidden = entries.length === 0;
  window.AquatechMotion?.refresh(gridRoot);
}

gridRoot?.addEventListener("error", (event) => {
  const image = event.target.closest("img[data-fallback-src]");
  if (!image || image.dataset.fallbackUsed) return;
  image.dataset.fallbackUsed = "true";
  image.src = image.dataset.fallbackSrc;
}, true);

function renderStore() {
  renderCategories();
  updateSortUi();
  renderProducts();
}

tabsRoot?.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  searchQuery = "";
  if (searchInput) searchInput.value = "";
  if (clearSearch) clearSearch.hidden = true;
  const nextUrl = new URL(window.location.href);
  nextUrl.searchParams.set("category", activeCategory);
  window.history.replaceState({}, "", nextUrl);
  renderStore();
});

searchInput?.addEventListener("input", () => {
  searchQuery = searchInput.value;
  clearSearch.hidden = !searchQuery;
  renderProducts();
});

clearSearch?.addEventListener("click", () => {
  searchInput.value = "";
  searchQuery = "";
  clearSearch.hidden = true;
  searchInput.focus();
  renderProducts();
});

sortTrigger?.addEventListener("click", () => {
  const open = !customSort.classList.contains("is-open");
  customSort.classList.toggle("is-open", open);
  sortTrigger.setAttribute("aria-expanded", String(open));
});

customSort?.addEventListener("click", (event) => {
  const option = event.target.closest("[data-sort-value]");
  if (!option) return;
  sortMode = option.dataset.sortValue;
  updateSortUi();
  closeSort();
  renderProducts();
  sortTrigger.focus();
});

document.addEventListener("click", (event) => {
  if (customSort && !customSort.contains(event.target)) closeSort();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && customSort?.classList.contains("is-open")) {
    closeSort();
    sortTrigger?.focus();
  }
});

categoryScrollButtons.forEach((button) => button.addEventListener("click", () => {
  const direction = button.dataset.categoryScroll === "next" ? 1 : -1;
  tabsRoot?.scrollBy({ left: direction * Math.max(240, tabsRoot.clientWidth * 0.7), behavior: "smooth" });
}));

tabsRoot?.addEventListener("scroll", updateCategoryRail, { passive: true });
window.addEventListener("resize", updateCategoryRail);

viewButtons.forEach((button) => button.addEventListener("click", () => {
  viewButtons.forEach((item) => item.classList.toggle("active", item === button));
  gridRoot.classList.toggle("is-list", button.dataset.view === "list");
}));

window.addEventListener("languagechange", renderStore);
window.addEventListener("aquatechproductschange", () => {
  if (!catalogLoadedFromDatabase) window.location.reload();
});
renderStore();
