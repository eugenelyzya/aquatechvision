(() => {
  const api = window.AquatechProducts;
  const config = window.AQUATECH_SUPABASE || {};
  const $ = (selector) => document.querySelector(selector);
  const authCard = $("#authCard"), workspace = $("#workspace"), setupNote = $("#setupNote"), rows = $("#productRows");
  const panel = $("#productFormPanel"), form = $("#productForm"), message = $("#productMessage"), loginMessage = $("#loginMessage");
  let session = JSON.parse(localStorage.getItem("aquatech-admin-session") || "null");
  let products = [];

  const setMessage = (node, text, success = false) => { node.textContent = text || ""; node.classList.toggle("success", success); };
  const authHeaders = (extra = {}) => ({ apikey: config.anonKey, Authorization: `Bearer ${session?.access_token || config.anonKey}`, ...extra });
  const configured = api?.configured;

  function formatPrice(price) { return price == null ? "On request" : `${Number(price).toLocaleString("en-GB")} EUR`; }
  function escapeHtml(value) { return String(value || "").replace(/[&<>'"]/g, char => ({ "&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;","\"":"&quot;" })[char]); }
  function showWorkspace(show) { authCard.hidden = show; workspace.hidden = !show; $("#signOut").hidden = !show; }

  async function db(path, options = {}) {
    const response = await fetch(`${config.url}${path}`, { ...options, headers: authHeaders(options.headers) });
    if (!response.ok) throw new Error((await response.text()) || "Request failed");
    return response.status === 204 ? null : response.json();
  }

  async function loadProducts() {
    products = await db("/rest/v1/products?select=*&order=created_at.desc");
    $("#productCount").textContent = `${products.length} product${products.length === 1 ? "" : "s"}`;
    $("#emptyProducts").hidden = products.length > 0;
    rows.innerHTML = products.map(product => `<tr><td><img src="${escapeHtml(product.image_url)}" alt=""></td><td><strong>${escapeHtml(product.name)}</strong><br><small>${escapeHtml(product.name_en || "")}</small></td><td>${escapeHtml(product.category)}</td><td>${formatPrice(product.price)}</td><td><span class="status ${product.in_stock ? "" : "out"}">${product.in_stock ? "In stock" : "Out of stock"}</span></td><td><div class="row-actions"><button class="button secondary" data-edit="${product.id}">Edit</button></div></td></tr>`).join("");
  }

  function openForm(product = null) {
    panel.hidden = false; form.reset(); setMessage(message, "");
    $("#formTitle").textContent = product ? "Edit product" : "Add product";
    $("#deleteProduct").hidden = !product;
    $("#productId").value = product?.id || "";
    $("#name").value = product?.name || ""; $("#nameEn").value = product?.name_en || ""; $("#category").value = product?.category || "";
    $("#price").value = product?.price ?? ""; $("#description").value = product?.description || ""; $("#descriptionEn").value = product?.description_en || "";
    $("#imageUrl").value = product?.image_url || ""; $("#inStock").checked = product?.in_stock ?? true; $("#featured").checked = product?.featured ?? false;
    $("#technicalDataSheet").value = product?.technical_data_sheet_url || ""; $("#technicalNotice").value = product?.technical_notice_url || ""; $("#productParts").value = product?.product_parts_url || "";
    preview(product?.image_url || "");
    panel.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function preview(url) { const image = $("#imagePreview"); image.hidden = !url; if (url) image.src = url; }
  function formValue() { return {
    name: $("#name").value.trim(), name_en: $("#nameEn").value.trim() || null, category: $("#category").value.trim(),
    price: $("#price").value === "" ? null : Number($("#price").value), description: $("#description").value.trim(), description_en: $("#descriptionEn").value.trim(),
    image_url: $("#imageUrl").value.trim(), in_stock: $("#inStock").checked, featured: $("#featured").checked,
    technical_data_sheet_url: $("#technicalDataSheet").value.trim() || null, technical_notice_url: $("#technicalNotice").value.trim() || null, product_parts_url: $("#productParts").value.trim() || null,
    updated_at: new Date().toISOString()
  }; }
  async function uploadImage(file) {
    if (!file) return $("#imageUrl").value.trim();
    const cleanName = `${Date.now()}-${file.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-")}`;
    const response = await fetch(`${config.url}/storage/v1/object/product-images/${cleanName}`, { method: "POST", headers: authHeaders({ "Content-Type": file.type, "x-upsert": "false" }), body: file });
    if (!response.ok) throw new Error("Image upload failed");
    return `${config.url}/storage/v1/object/public/product-images/${cleanName}`;
  }

  $("#loginForm").addEventListener("submit", async event => {
    event.preventDefault(); if (!configured) return;
    setMessage(loginMessage, "Signing in…", true);
    try {
      const response = await fetch(`${config.url}/auth/v1/token?grant_type=password`, { method: "POST", headers: { apikey: config.anonKey, "Content-Type": "application/json" }, body: JSON.stringify({ email: $("#email").value, password: $("#password").value }) });
      if (!response.ok) throw new Error("Incorrect email or password");
      session = await response.json(); localStorage.setItem("aquatech-admin-session", JSON.stringify(session)); showWorkspace(true); await loadProducts();
    } catch (error) { setMessage(loginMessage, error.message); }
  });
  $("#signOut").addEventListener("click", () => { localStorage.removeItem("aquatech-admin-session"); session = null; showWorkspace(false); });
  $("#addProduct").addEventListener("click", () => openForm());
  $("#closeForm").addEventListener("click", () => { panel.hidden = true; });
  rows.addEventListener("click", event => { const button = event.target.closest("[data-edit]"); if (button) openForm(products.find(item => item.id === button.dataset.edit)); });
  $("#imageUrl").addEventListener("input", event => preview(event.target.value));
  $("#imageFile").addEventListener("change", event => { const [file] = event.target.files; if (file) preview(URL.createObjectURL(file)); });
  form.addEventListener("submit", async event => {
    event.preventDefault(); setMessage(message, "Saving…", true);
    try {
      const payload = formValue(); payload.image_url = await uploadImage($("#imageFile").files[0]);
      if (!payload.image_url) throw new Error("Add an image URL or upload an image.");
      const id = $("#productId").value;
      await db(`/rest/v1/products${id ? `?id=eq.${encodeURIComponent(id)}` : ""}`, { method: id ? "PATCH" : "POST", headers: { "Content-Type": "application/json", Prefer: "return=minimal" }, body: JSON.stringify(payload) });
      api.clearCache(); await loadProducts(); openForm(id ? products.find(item => item.id === id) : null); setMessage(message, "Product saved.", true);
    } catch (error) { setMessage(message, error.message); }
  });
  $("#deleteProduct").addEventListener("click", async () => {
    const id = $("#productId").value; if (!id || !confirm("Delete this product permanently?")) return;
    try { await db(`/rest/v1/products?id=eq.${encodeURIComponent(id)}`, { method: "DELETE" }); api.clearCache(); panel.hidden = true; await loadProducts(); } catch (error) { setMessage(message, error.message); }
  });
  $("#importLegacy").addEventListener("click", async () => {
    if (!confirm("Import the current static catalog into the database? Existing database products will remain.")) return;
    const legacySource = typeof STORE_CATALOG !== "undefined" ? STORE_CATALOG : [];
    const legacy = legacySource.flatMap(group => group.products.map(product => ({ name: product.name, name_en: product.name_en || null, category: group.category, price: product.price ?? null, image_url: product.image, description: typeof product.description === "string" ? product.description : product.description?.me || "", description_en: product.description?.en || "", in_stock: true, featured: false, technical_data_sheet_url: product.documents?.technicalDataSheet || null, technical_notice_url: product.documents?.technicalNotice || null, product_parts_url: product.documents?.productParts || null })));
    try { await db("/rest/v1/products", { method: "POST", headers: { "Content-Type": "application/json", Prefer: "return=minimal" }, body: JSON.stringify(legacy) }); api.clearCache(); await loadProducts(); alert(`${legacy.length} products imported.`); } catch (error) { alert(`Import failed: ${error.message}`); }
  });
  if (!configured) { setupNote.hidden = false; $("#loginForm button").disabled = true; setMessage(loginMessage, "Supabase has not been configured."); }
  else if (session?.access_token) { showWorkspace(true); loadProducts().catch(() => { localStorage.removeItem("aquatech-admin-session"); showWorkspace(false); }); }
})();
