(() => {
  const cacheKey = "aquatech-product-catalog-v3";
  const categoryLabel = (value) => ({ Pvc: "PVC", Desinfaction: "Disinfection" }[value] || String(value).replace(/([a-z])([A-Z])/g, "$1 $2"));
  const toCatalog = (rows) => Object.values(rows.reduce((groups, row) => {
    const category = row.category || "Other";
    if (!groups[category]) groups[category] = { category, label_me: row.category_me || category, label_en: categoryLabel(category), products: [] };
    groups[category].products.push({ id: row.id, slug: row.slug, name: row.name, name_en: row.name_en || row.name, image: row.image_url, price: row.price, in_stock: row.in_stock, featured: row.featured, category_me: row.category_me || category, description: { me: row.description || "", en: row.description_en || row.description || "" }, documents: { technicalDataSheet: row.technical_data_sheet_url || "", technicalNotice: row.technical_notice_url || "", productParts: row.product_parts_url || "" } });
    return groups;
  }, {}));
  const serverRows = Array.isArray(window.__AQUATECH_SERVER_PRODUCTS) ? window.__AQUATECH_SERVER_PRODUCTS : null;
  let currentCatalog = serverRows ? toCatalog(serverRows) : (typeof STORE_CATALOG !== "undefined" ? STORE_CATALOG : []);
  try {
    const cached = JSON.parse(sessionStorage.getItem(cacheKey));
    if (!serverRows && Array.isArray(cached)) currentCatalog = toCatalog(cached);
  } catch (_) { /* First visit or expired/invalid cache. */ }
  window.AquatechProducts = {
    getCatalog: () => currentCatalog,
    refresh: async () => {
      const response = await fetch("/api/products", { headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error("Product database is unavailable");
      const rows = await response.json();
      currentCatalog = toCatalog(rows);
      sessionStorage.setItem(cacheKey, JSON.stringify(rows));
      window.dispatchEvent(new CustomEvent("aquatechproductschange", { detail: { catalog: currentCatalog } }));
      return currentCatalog;
    }
  };
  if (!serverRows) window.AquatechProducts.refresh().catch(() => console.warn("Using the bundled catalog until the local database is seeded."));
})();
