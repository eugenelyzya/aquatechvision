const SEO_BASE_URL = "https://www.poolife.me/";
const SEO_SITE_NAME = "Pool Life";
const SEO_DEFAULT_IMAGE = "assets/Contact.jpg";
const SEO_LOGO_IMAGE = "assets/favicon-512.png";
const SEO_SOCIALS = [
  "https://www.facebook.com/profile.php?id=61556534633865",
  "https://www.instagram.com/poollife.mne/"
];

const SEO_COPY = {
  en: {
    homeTitle: "Pool Life | Pool Construction, Equipment and Chemicals in Montenegro",
    homeDescription: "Pool Life provides pool construction, pool maintenance, pool equipment, filters, pumps and certified pool chemicals in Montenegro.",
    storeTitle: "Pool Life Store | Pool Equipment and Pool Chemicals",
    storeDescription: "Buy pool equipment, pumps, filters, lighting, cleaning accessories and certified pool chemicals from Pool Life in Radanovici, Montenegro.",
    productDescription: "{product} from Pool Life Montenegro. Pool equipment, chemicals and professional service for reliable pool care.",
    keywords: "pool equipment, pool chemicals, pool construction, pool maintenance, Montenegro, Radanovici, pool pumps, pool filters"
  },
  ru: {
    homeTitle: "Pool Life Montenegro | Строительство бассейнов, оборудование и химия",
    homeDescription: "Pool Life выполняет строительство и обслуживание бассейнов, продает оборудование для бассейнов, насосы, фильтры и сертифицированную химию в Черногории.",
    storeTitle: "Оборудование для бассейнов и химия для бассейнов | Pool Life",
    storeDescription: "Купить оборудование для бассейнов, насосы, фильтры, освещение, аксессуары для чистки и сертифицированную химию в Pool Life, Радановичи, Черногория.",
    productDescription: "{product} от Pool Life Montenegro. Оборудование для бассейнов, химия и профессиональное обслуживание бассейнов.",
    keywords: "оборудование для бассейнов, химия для бассейнов, строительство бассейнов, обслуживание бассейнов, Черногория, Радановичи, насосы для бассейнов, фильтры для бассейнов"
  },
  me: {
    homeTitle: "Pool Life | Izgradnja bazena, oprema i hemija",
    homeDescription: "Pool Life pruža izgradnju i održavanje bazena, prodaju opreme za bazene, pumpi, filtera i sertifikovane hemije u Crnoj Gori.",
    storeTitle: "Pool Life prodavnica | Oprema i hemija za bazene",
    storeDescription: "Kupite opremu za bazene, pumpe, filtere, rasvjetu, dodatke za čišćenje i sertifikovanu hemiju u Pool Life, Radanovići, Crna Gora.",
    productDescription: "{product} iz Pool Life Montenegro. Oprema, hemija i profesionalno održavanje za pouzdanu njegu bazena.",
    keywords: "oprema za bazene, hemija za bazene, izgradnja bazena, održavanje bazena, Crna Gora, Radanovići, pumpe za bazene, filteri za bazene"
  }
};

function seoAbsoluteUrl(path = "") {
  return new URL(path, SEO_BASE_URL).toString();
}

function seoCurrentUrl() {
  const fileName = window.location.pathname.split("/").pop() || "index.html";
  const allowedSearch = window.location.search || "";
  return seoAbsoluteUrl(`${fileName}${allowedSearch}`);
}

function seoImageUrl(image = SEO_DEFAULT_IMAGE) {
  if (/^https?:\/\//i.test(image)) return image;
  return seoAbsoluteUrl(image);
}

function setMeta(selector, attributes) {
  let node = document.head.querySelector(selector);
  if (!node) {
    node = document.createElement("meta");
    document.head.appendChild(node);
  }
  Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
}

function setLink(rel, href, extra = {}) {
  let node = document.head.querySelector(`link[rel="${rel}"]${extra.hreflang ? `[hreflang="${extra.hreflang}"]` : ""}`);
  if (!node) {
    node = document.createElement("link");
    node.rel = rel;
    document.head.appendChild(node);
  }
  node.href = href;
  Object.entries(extra).forEach(([key, value]) => node.setAttribute(key, value));
}

function setJsonLd(id, data) {
  let node = document.getElementById(id);
  if (!node) {
    node = document.createElement("script");
    node.type = "application/ld+json";
    node.id = id;
    document.head.appendChild(node);
  }
  node.textContent = JSON.stringify(data);
}

function findProductFromUrl() {
  if (typeof STORE_CATALOG === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const categoryName = params.get("category");
  const productName = params.get("product");
  const category = STORE_CATALOG.find((item) => item.category === categoryName);
  const product = category?.products.find((item) => item.name === productName);
  if (!product || HIDDEN_PRODUCTS?.has(product.name)) return {};
  return { category, product };
}

function categoryFromUrl() {
  if (typeof STORE_CATALOG === "undefined") return null;
  const params = new URLSearchParams(window.location.search);
  const categoryName = params.get("category");
  return STORE_CATALOG.find((item) => item.category === categoryName) || null;
}

function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": seoAbsoluteUrl("#pool-life"),
    name: SEO_SITE_NAME,
    url: SEO_BASE_URL,
    image: seoImageUrl(),
    logo: seoImageUrl(SEO_LOGO_IMAGE),
    telephone: "+38267880676",
    priceRange: "EUR",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Radanovici bb",
      addressLocality: "Radanovici",
      addressCountry: "ME"
    },
    sameAs: SEO_SOCIALS,
    areaServed: "Montenegro",
    makesOffer: [
      "Pool construction",
      "Pool maintenance",
      "Pool equipment",
      "Pool chemicals"
    ]
  };
}

function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": seoAbsoluteUrl("#organization"),
    name: SEO_SITE_NAME,
    alternateName: "Pool Life Montenegro",
    url: SEO_BASE_URL,
    logo: seoImageUrl(SEO_LOGO_IMAGE),
    sameAs: SEO_SOCIALS
  };
}

function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": seoAbsoluteUrl("#website"),
    name: SEO_SITE_NAME,
    alternateName: "Pool Life Montenegro",
    url: SEO_BASE_URL,
    publisher: {
      "@id": seoAbsoluteUrl("#organization")
    }
  };
}

function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url
    }))
  };
}

function applySeo() {
  const language = window.i18n?.getCurrentLanguage?.() || "en";
  const copy = SEO_COPY[language] || SEO_COPY.en;
  const page = window.location.pathname.split("/").pop() || "index.html";
  const isStore = page === "store.html";
  const isProduct = page === "product.html";
  const { category, product } = isProduct ? findProductFromUrl() : {};
  const storeCategory = isStore ? categoryFromUrl() : null;

  let title = copy.homeTitle;
  let description = copy.homeDescription;
  let image = SEO_DEFAULT_IMAGE;
  let type = "website";

  if (isStore) {
    const categoryLabel = storeCategory ? window.i18n.categoryLabel(storeCategory.category) : "";
    title = categoryLabel ? `${categoryLabel} | ${copy.storeTitle}` : copy.storeTitle;
    description = categoryLabel ? `${categoryLabel}: ${copy.storeDescription}` : copy.storeDescription;
  }

  if (isProduct && product) {
    const productName = productMetaName(product, language);
    title = `${productName} | ${SEO_SITE_NAME}`;
    description = copy.productDescription.replace("{product}", productName);
    type = "product";
  }

  document.title = title;
  setMeta('meta[name="application-name"]', { name: "application-name", content: SEO_SITE_NAME });
  setMeta('meta[name="apple-mobile-web-app-title"]', { name: "apple-mobile-web-app-title", content: SEO_SITE_NAME });
  setMeta('meta[name="description"]', { name: "description", content: description });
  setMeta('meta[name="keywords"]', { name: "keywords", content: copy.keywords });
  setMeta('meta[name="robots"]', { name: "robots", content: "index, follow" });
  setMeta('meta[property="og:title"]', { property: "og:title", content: title });
  setMeta('meta[property="og:site_name"]', { property: "og:site_name", content: SEO_SITE_NAME });
  setMeta('meta[property="og:description"]', { property: "og:description", content: description });
  setMeta('meta[property="og:type"]', { property: "og:type", content: type });
  setMeta('meta[property="og:url"]', { property: "og:url", content: seoCurrentUrl() });
  setMeta('meta[property="og:image"]', { property: "og:image", content: seoImageUrl(image) });
  setMeta('meta[name="twitter:card"]', { name: "twitter:card", content: "summary_large_image" });
  setMeta('meta[name="twitter:title"]', { name: "twitter:title", content: title });
  setMeta('meta[name="twitter:description"]', { name: "twitter:description", content: description });
  setMeta('meta[name="twitter:image"]', { name: "twitter:image", content: seoImageUrl(image) });
  setLink("canonical", seoCurrentUrl());
  setLink("alternate", seoCurrentUrl(), { hreflang: "x-default" });

  setJsonLd("seo-organization", organizationSchema());
  setJsonLd("seo-website", websiteSchema());
  setJsonLd("seo-local-business", localBusinessSchema());

  if (isStore) {
    setJsonLd("seo-store", {
      "@context": "https://schema.org",
      "@type": "Store",
      name: `${SEO_SITE_NAME} Store`,
      url: seoAbsoluteUrl("store.html"),
      image: seoImageUrl(),
      telephone: "+38267880676",
      address: localBusinessSchema().address,
      sameAs: SEO_SOCIALS
    });
    setJsonLd("seo-breadcrumbs", breadcrumbSchema([
      { name: "Home", url: seoAbsoluteUrl("index.html") },
      { name: "Store", url: seoAbsoluteUrl("store.html") }
    ]));
  }

  if (isProduct && product) {
    const price = productMetaPrice(product);
    const productName = productMetaName(product, language);
    const productData = {
      "@context": "https://schema.org",
      "@type": "Product",
      name: productName,
      image: seoImageUrl(product.image),
      description,
      brand: {
        "@type": "Brand",
        name: "Pool Life"
      },
      category: window.i18n.categoryLabel(category.category)
    };
    if (price != null) {
      productData.offers = {
        "@type": "Offer",
        price,
        priceCurrency: "EUR",
        availability: "https://schema.org/InStock",
        url: seoCurrentUrl()
      };
    }
    setJsonLd("seo-product", productData);
    setJsonLd("seo-breadcrumbs", breadcrumbSchema([
      { name: "Home", url: seoAbsoluteUrl("index.html") },
      { name: "Store", url: seoAbsoluteUrl("store.html") },
      { name: productName, url: seoCurrentUrl() }
    ]));
  }
}

document.addEventListener("DOMContentLoaded", applySeo);
window.addEventListener("languagechange", applySeo);
applySeo();
