(() => {
  const $ = (selector) => document.querySelector(selector);
  let products = [];
  let productSearch = "";
  const message = (node, text, ok = false) => { node.textContent = text || ""; node.classList.toggle("success", ok); };
  const slug = (value) => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const selectView = (view) => { $("#productWorkspace").hidden = view !== "products"; $("#reviewsAdmin").hidden = view !== "reviews"; $("#adminSwitcher").querySelectorAll("[data-admin-view]").forEach((button) => button.classList.toggle("active", button.dataset.adminView === view)); if (view !== "products") { $("#productFormPanel").hidden = true; $("#productFormPanel").classList.remove("is-floating"); } };
  const show = (logged) => { $("#authCard").hidden = logged; $("#workspace").hidden = !logged; $("#signOut").hidden = !logged; $("#adminSwitcher").hidden = !logged; $("#setupNote").hidden = true; if (logged) selectView("products"); };
  const esc = (value) => String(value || "").replace(/[&<>'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[char]);
  const price = (value) => value == null ? "On request" : `${Number(value).toLocaleString("en-GB")} EUR`;

  async function responseBody(response) { const text = await response.text(); if (!text) return null; try { return JSON.parse(text); } catch { return { error: text }; } }
  async function request(url, options = {}) { const response = await fetch(url, { headers: { "Content-Type": "application/json", ...(options.headers || {}) }, ...options }); const body = await responseBody(response); if (!response.ok) throw new Error(body?.error || "Request failed"); return body; }
  function filteredProducts() { const query = productSearch.trim().toLocaleLowerCase(); return query ? products.filter((product) => `${product.name || ""} ${product.name_en || ""}`.toLocaleLowerCase().includes(query)) : products; }
  function renderProducts() {
    const visibleProducts = filteredProducts();
    $("#productCount").textContent = productSearch.trim() ? `${visibleProducts.length} of ${products.length} products` : `${products.length} products`;
    $("#emptyProducts").hidden = !!visibleProducts.length;
    $("#emptyProducts").textContent = productSearch.trim() ? "No products match this search." : "No products yet. Add one or import the current catalog.";
    $("#productRows").innerHTML = visibleProducts.map((product) => `<tr><td><img src="${esc(product.image_url)}" alt=""></td><td><strong>${esc(product.name)}</strong><br><small>${esc(product.name_en)}</small></td><td>${esc(product.category)}<br><small>${esc(product.category_me || product.category)}</small></td><td>${price(product.price)}</td><td>${product.in_stock ? "In stock" : "Out of stock"}</td><td><span class="row-actions"><button class="button secondary" data-edit="${product.id}">Edit</button><button class="button danger" data-delete="${product.id}">Delete</button></span></td></tr>`).join("");
  }
  async function load() { products = await request("/api/products"); renderProducts(); }
  function open(product) {
    $("#productFormPanel").hidden = false; $("#productFormPanel").classList.add("is-floating"); $("#productForm").reset(); $("#productId").value = product?.id || ""; $("#formTitle").textContent = product ? "Edit product" : "Add product"; $("#deleteProduct").hidden = !product;
    $("#name").value = product?.name || ""; $("#nameEn").value = product?.name_en || ""; $("#category").value = product?.category || ""; $("#price").value = product?.price ?? ""; $("#description").value = product?.description || ""; $("#descriptionEn").value = product?.description_en || ""; $("#imageUrl").value = product?.image_url || ""; $("#inStock").checked = product?.in_stock ?? true; $("#featured").checked = product?.featured ?? false; $("#technicalDataSheet").value = product?.technical_data_sheet_url || ""; $("#technicalNotice").value = product?.technical_notice_url || ""; $("#productParts").value = product?.product_parts_url || "";
  }
  async function removeProduct(id) {
    const product = products.find((item) => String(item.id) === String(id));
    if (!product || !confirm(`Delete “${product.name}”? This cannot be undone.`)) return;
    try { await request(`/api/products/${id}`, { method: "DELETE" }); if ($("#productId").value === String(id)) $("#productFormPanel").hidden = true; await load(); } catch (error) { message($("#productMessage"), error.message); }
  }
  $("#loginForm").addEventListener("submit", async (event) => { event.preventDefault(); try { await request("/api/auth/login", { method: "POST", body: JSON.stringify({ email: $("#email").value, password: $("#password").value }) }); show(true); await load(); } catch (error) { message($("#loginMessage"), error.message); } });
  $("#signOut").onclick = async () => { await request("/api/auth/logout", { method: "POST" }); show(false); };
  $("#adminSwitcher").onclick = (event) => { const button = event.target.closest("[data-admin-view]"); if (button) selectView(button.dataset.adminView); };
  $("#addProduct").onclick = () => open();
  $("#closeForm").onclick = () => { $("#productFormPanel").hidden = true; $("#productFormPanel").classList.remove("is-floating"); };
  $("#productSearch").addEventListener("input", (event) => { productSearch = event.target.value; renderProducts(); });
  $("#productRows").onclick = (event) => { const editId = event.target.closest("[data-edit]")?.dataset.edit; const deleteId = event.target.closest("[data-delete]")?.dataset.delete; if (editId) open(products.find((product) => String(product.id) === editId)); if (deleteId) removeProduct(deleteId); };
  $("#imageFile").addEventListener("change", () => { const file = $("#imageFile").files[0]; const preview = $("#imagePreview"); if (!file) { preview.hidden = true; preview.removeAttribute("src"); return; } preview.src = URL.createObjectURL(file); preview.hidden = false; });
  $("#productForm").addEventListener("submit", async (event) => {
    event.preventDefault(); const id = $("#productId").value;
    const existingProduct = products.find((product) => String(product.id) === String(id));
    const item = { name_me: $("#name").value.trim(), name_en: $("#nameEn").value.trim(), slug: existingProduct?.slug || slug($("#nameEn").value || $("#name").value), category: $("#category").value.trim(), price: $("#price").value ? Number($("#price").value) : null, description_me: $("#description").value, description_en: $("#descriptionEn").value, image_url: $("#imageUrl").value.trim(), in_stock: $("#inStock").checked ? 1 : 0, featured: $("#featured").checked ? 1 : 0, currency: "EUR", technical_data_sheet_url: $("#technicalDataSheet").value || null, technical_notice_url: $("#technicalNotice").value || null, product_parts_url: $("#productParts").value || null };
    try {
      const file = $("#imageFile").files[0];
      if (file) { const data = new FormData(); data.append("image", file); const upload = await fetch("/api/upload", { method: "POST", body: data }); const uploadBody = await responseBody(upload); if (!upload.ok) throw new Error(uploadBody?.error || "Image upload failed"); if (!uploadBody?.url) throw new Error("Image upload did not return a file URL."); item.image_url = uploadBody.url; }
      if (!item.image_url) throw new Error("Provide an image URL or upload an image.");
      const saved = await request(id ? `/api/products/${id}` : "/api/products", { method: id ? "PATCH" : "POST", body: JSON.stringify(item) }); await load(); open(saved); const savedMessage = $("#productMessage"); message(savedMessage, "Product saved.", true); savedMessage.classList.remove("is-saved"); requestAnimationFrame(() => savedMessage.classList.add("is-saved")); setTimeout(() => savedMessage.classList.remove("is-saved"), 1000);
    } catch (error) { message($("#productMessage"), error.message); }
  });
  $("#deleteProduct").onclick = () => removeProduct($("#productId").value);
  $("#importLegacy").hidden = true;
  request("/api/auth/me").then(() => { show(true); load(); }).catch(() => show(false));
})();
