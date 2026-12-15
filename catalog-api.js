(() => {
  const config = window.AQUATECH_SUPABASE || {};
  const configured = /^https:\/\/.+\.supabase\.co$/i.test(config.url || "") && !/YOUR-/i.test(config.anonKey || "");
  const cacheKey = "aquatech-products-v1";
  let currentCatalog = typeof STORE_CATALOG !== "undefined" ? STORE_CATALOG : [];

  const normalise = (row) => ({
    id: row.id,
    name: row.name,
    name_en: row.name_en || row.name,
    image: row.image_url,
    price: row.price,
    in_stock: row.in_stock,
    featured: row.featured,
    description: { me: row.description || "", en: row.description_en || row.description || "" },
    documents: {
      technicalDataSheet: row.technical_data_sheet_url || "",
      technicalNotice: row.technical_notice_url || "",
      productParts: row.product_parts_url || ""
    }
  });

  const toCatalog = (rows) => Object.values(rows.reduce((groups, row) => {
    const category = row.category || "Other";
    if (!groups[category]) groups[category] = { category, label: category, products: [] };
    groups[category].products.push(normalise(row));
    return groups;
  }, {}));

  const loadCache = () => {
    try {
      const cached = JSON.parse(sessionStorage.getItem(cacheKey));
      if (Array.isArray(cached)) currentCatalog = toCatalog(cached);
    } catch (_) { /* no cached catalog */ }
  };
  loadCache();

  async function request(path, options = {}) {
    if (!configured) throw new Error("Supabase is not configured");
    const token = options.token || config.anonKey;
    const response = await fetch(`${config.url}${path}`, {
      ...options,
      headers: { apikey: config.anonKey, Authorization: `Bearer ${token}`, ...(options.headers || {}) }
    });
    if (!response.ok) throw new Error((await response.text()) || "Database request failed");
    return response.status === 204 ? null : response.json();
  }

  async function refresh() {
    if (!configured) return currentCatalog;
    const rows = await request("/rest/v1/products?select=*&order=featured.desc,created_at.desc");
    currentCatalog = toCatalog(rows);
    sessionStorage.setItem(cacheKey, JSON.stringify(rows));
    window.dispatchEvent(new CustomEvent("aquatechproductschange", { detail: { catalog: currentCatalog } }));
    return currentCatalog;
  }

  window.AquatechProducts = {
    configured,
    getCatalog: () => currentCatalog,
    refresh,
    request,
    clearCache: () => sessionStorage.removeItem(cacheKey)
  };
  if (configured) refresh().catch((error) => console.warn("Aquatech product database is unavailable; using local catalog.", error));
})();
