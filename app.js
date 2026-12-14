(() => {
  document.querySelectorAll('[data-framer-name="Navigation"]').forEach((navigation) => navigation.remove());
  const aboutStatement = document.querySelector('#about [data-framer-name="Statement Text"] h2');
  if (aboutStatement) aboutStatement.style.setProperty("font-size", "19.5px", "important");

  const howItWorks = document.querySelector('[data-framer-name="How It Works"]');
  howItWorks?.querySelectorAll('article h3, article [aria-hidden="true"]').forEach((element) => element.remove());

  const hero = document.querySelector('header[data-framer-name="Hero"]');
  if (hero) {
    const storeButton = document.createElement("a");
    storeButton.className = "hero-store-button";
    storeButton.href = "store.html";
    storeButton.textContent = "Equipment Store";
    hero.append(storeButton);
  }

  const isCatalogPage = document.body.classList.contains("catalog-page");
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = isCatalogPage
    ? '<a class="site-header__logo" href="index.html" aria-label="Aquatech Vision home"><img src="assets/aquatechvision-logo-v2.png" alt="Aquatech Vision"><span>Aquatech Vision</span></a><nav class="site-header__nav" aria-label="Primary navigation"><a href="index.html">Home</a><a href="store.html">Equipment Store</a><a href="index.html#about">About Us</a><a href="index.html#services">Services</a><a href="index.html#contact">Contact</a></nav><a class="site-header__cta" href="store.html">Equipment Store</a><button class="site-header__menu" type="button" aria-expanded="false" aria-label="Open menu"><span></span><span></span></button>'
    : '<a class="site-header__logo" href="#top" aria-label="Aquatech Vision home"><img src="assets/aquatechvision-logo-v2.png" alt="Aquatech Vision"><span>Aquatech Vision</span></a><nav class="site-header__nav" aria-label="Primary navigation"><a href="#top">Home</a><a href="#equipment-store">Equipment Store</a><a href="#about">About Us</a><a href="#services">Services</a><a href="#contact">Contact</a></nav><a class="site-header__cta" href="store.html">Equipment Store</a><button class="site-header__menu" type="button" aria-expanded="false" aria-label="Open menu"><span></span><span></span></button>';
  document.body.prepend(header);
  document.body.id = "top";

  const nav = header.querySelector(".site-header__nav");
  const menu = header.querySelector(".site-header__menu");
  const headerOffset = () => header.getBoundingClientRect().height + 20;
  const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    menu.setAttribute("aria-expanded", String(open));
  });
  header.querySelectorAll('a[href^="#"]').forEach((link) => link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    window.scrollTo({ top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset()), behavior: "smooth" });
    nav.classList.remove("is-open");
    menu.setAttribute("aria-expanded", "false");
  }));

  document.querySelectorAll("footer").forEach((footer) => footer.id = "contact");

  document.querySelectorAll("footer.footer").forEach((footer) => {
    const footerNav = footer.querySelector("nav");
    if (footerNav) {
      footerNav.innerHTML = '<a href="index.html">Home</a><a href="store.html">Equipment Store</a><a href="index.html#about">About Us</a><a href="index.html#services">Services</a><a href="index.html#contact">Contact</a>';
    }
    const footerSocial = footer.querySelector(".footer-social");
    if (footerSocial) {
      footerSocial.innerHTML = '<a href="https://www.instagram.com/aquatechvision/" target="_blank" rel="noopener"><svg class="ui-icon" aria-hidden="true"><use href="assets/icons.svg#instagram"></use></svg><span>Instagram</span></a>';
    }
  });

  if (!isCatalogPage && typeof STORE_CATALOG !== "undefined") {
    const productGrid = document.querySelector(".equipment-preview__grid");
    if (productGrid) {
      const picks = [1, 8, 16, 25, 33, 42, 49, 57, 63, 71, 77, 85];
      const products = STORE_CATALOG.flatMap((category) => category.products.map((product) => ({ product, category: category.category })));
      productGrid.innerHTML = picks.map((index) => products[index % products.length]).map(({ product, category }, index) => {
        const price = typeof productMetaPrice === "function" ? productMetaPrice(product) : product.price;
        const query = new URLSearchParams({ category, product: product.name });
        return `<a class="equipment-card" href="product.html?${query}"><span class="equipment-card__badge">${index === 0 ? "Expert choice" : "In stock"}</span><img src="${product.image}" alt="${product.name}"><div><small>${category}</small><h3>${product.name}</h3><strong>${price == null ? "Price on request" : `${price} EUR`}</strong><i>↗</i></div></a>`;
      }).join("");
    }
  }

  document.querySelectorAll('[data-framer-name="Newsletter"]').forEach((element) => element.remove());
  document.querySelectorAll('[data-framer-name="Quick Links"]').forEach((element) => {
    element.innerHTML = '<p class="av-footer-title">Quick Links</p><nav class="av-footer-quicklinks"><a href="#top">Home</a><a href="#equipment-store">Equipment Store</a><a href="#about">About Us</a><a href="#services">Services</a><a href="#contact">Contact</a></nav>';
  });
  document.querySelectorAll('[data-framer-name="Socials"]').forEach((element) => {
    element.innerHTML = '<a class="av-instagram" href="https://www.instagram.com/aquatechvision/" target="_blank" rel="noopener" aria-label="AquatechVision on Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="1"></circle></svg><span>Instagram</span></a>';
  });
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node; (node = walker.nextNode()); ) {
    if (!/AquatechVision/i.test(node.nodeValue)) continue;
    for (let el = node.parentElement; el && el !== document.body; el = el.parentElement) {
      const size = el.style.getPropertyValue("--framer-font-size");
      const match = size.match(/([\d.]+)px/);
      if (match && /AquatechVision/.test(el.textContent)) el.style.setProperty("--framer-font-size", `${Number(match[1]) / 2}px`);
    }
  }
})();
