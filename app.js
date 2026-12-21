(() => {
  const brandTitle = "Aquatech Vision";
  const unbrandedTitle = document.title
    .replace(/^Aquatech\s+Vision\s*[|–—-]\s*/i, "")
    .replace(/\s*[|–—-]\s*Aquatech\s+Vision$/i, "")
    .trim();
  document.title = unbrandedTitle && unbrandedTitle.toLowerCase() !== brandTitle.toLowerCase()
    ? `${brandTitle} | ${unbrandedTitle}`
    : brandTitle;

  const routeLocale = window.location.pathname.match(/^\/(me|en)(?:\/|$)/)?.[1];
  const localizedHref = (path = "/") => {
    if (!routeLocale) return path === "/" ? "index.html" : path === "/store" ? "store.html" : path;
    return path === "/" ? `/${routeLocale}` : `/${routeLocale}${path}`;
  };
  const articleRoutes = {
    "how-often-should-you-clean-your-pool.html": "/articles/how-often-should-you-clean-your-pool",
    "beginners-guide-to-pool-water-chemistry.html": "/articles/beginners-guide-to-pool-water-chemistry",
    "basics-of-pool-water-balance.html": "/articles/basics-of-pool-water-balance",
    "spring-pool-opening-checklist.html": "/articles/spring-pool-opening-checklist"
  };
  if (routeLocale) document.querySelectorAll("a[href]").forEach((link) => {
    const href = link.getAttribute("href");
    if (href && articleRoutes[href]) link.setAttribute("href", localizedHref(articleRoutes[href]));
  });
  const tabIcon = "assets/aquatechvisiondrop.png";
  const favicon = document.querySelector('link[rel~="icon"]') || document.head.appendChild(document.createElement("link"));
  favicon.rel = "icon";
  favicon.type = "image/png";
  favicon.href = tabIcon;
  const touchIcon = document.querySelector('link[rel="apple-touch-icon"]') || document.head.appendChild(document.createElement("link"));
  touchIcon.rel = "apple-touch-icon";
  touchIcon.href = tabIcon;

  document.querySelectorAll('[data-av-name="Navigation"]').forEach((navigation) => navigation.remove());
  const aboutStatement = document.querySelector('#about [data-av-name="Statement Text"] h2');
  if (aboutStatement) aboutStatement.style.setProperty("font-size", "19.5px", "important");

  const aboutSection = document.querySelector("#about");
  if (aboutSection) aboutSection.remove();

  const howItWorks = document.querySelector('[data-av-name="How It Works"]');
  howItWorks?.querySelectorAll('article h3, article [aria-hidden="true"]').forEach((element) => element.remove());

  // The former About section is removed, so restart the visible section count at Services.
  document.querySelectorAll('#main [data-av-name="Section Header"]').forEach((sectionHeader, index) => {
    const number = sectionHeader.querySelector('[data-av-name="Num"] p');
    if (number) number.textContent = String(index + 1).padStart(2, "0");
  });

  document.querySelectorAll('#services a').forEach((serviceLink) => {
    serviceLink.removeAttribute("href");
    serviceLink.removeAttribute("target");
    serviceLink.style.cursor = "default";
  });

  const serviceImages = {
    "Equipment Sales": ["assets/services/equipment-sales.jpg", "Pool equipment consultation"],
    "Equipment Installation": ["assets/services/equipment-installation.png", "Pool equipment installation"],
    "Pool Maintenance": ["assets/services/pool-maintenance.jpeg", "Pool maintenance technician"],
    "Pool Design & Construction": ["assets/services/pool-design-construction.jpeg", "Pool design and construction"],
  };
  const servicePreloads = new Map(Object.values(serviceImages).map(([source]) => {
    const preload = new Image();
    preload.decoding = "async";
    preload.fetchPriority = "high";
    preload.src = source;
    return [source, preload];
  }));
  document.querySelectorAll('#services [data-av-name="Service Card"]').forEach((serviceCard) => {
    const serviceTitle = serviceCard.querySelector('[data-av-name="Title"]')?.textContent.trim();
    const image = serviceImages[serviceTitle];
    if (!image) return;
    serviceCard.querySelectorAll('img').forEach((serviceImage) => {
      const imageFrame = serviceImage.parentElement;
      imageFrame?.classList.add("av-service-image-frame");
      imageFrame?.style.setProperty("--av-service-image", `url("${image[0]}")`);
      serviceImage.loading = "eager";
      serviceImage.decoding = "async";
      serviceImage.fetchPriority = "high";
      serviceImage.src = image[0];
      serviceImage.removeAttribute("srcset");
      serviceImage.removeAttribute("sizes");
      serviceImage.alt = image[1];
      const markReady = () => imageFrame?.classList.add("av-service-image-ready");
      if (serviceImage.complete && serviceImage.naturalWidth) markReady();
      serviceImage.addEventListener("load", markReady, { once: true });
      serviceImage.addEventListener("error", () => {
        if (serviceImage.dataset.retry) return;
        serviceImage.dataset.retry = "true";
        serviceImage.src = `${image[0]}?retry=1`;
      }, { once: true });
    });
  });

  document.querySelectorAll('[data-av-name="FAQ List"]').forEach((faqList) => {
    const faqEntries = [
      ["How often should my pool be cleaned?", "For most pools, regular weekly cleaning helps keep the water clear, balanced, and ready to enjoy. The ideal schedule can vary depending on pool size, usage, and surroundings."],
      ["What does regular pool maintenance include?", "Regular maintenance includes skimming debris, vacuuming, brushing pool surfaces, cleaning filters, checking circulation equipment, and balancing water chemistry."],
      ["Do you offer pool repairs?", "Yes. We diagnose and repair pumps, filters, pipes, valves, lighting, and other essential pool equipment."],
      ["Do you test pool water?", "Yes. We test and balance chlorine, pH, alkalinity, and other key water parameters to keep your pool safe and clear."],
      ["Do you offer regular service plans?", "Yes. We offer flexible regular service plans tailored to your pool, its equipment, and seasonal needs."],
    ];
    faqList.innerHTML = faqEntries.map(([question, answer], index) => `
      <div class="av-faq-item">
        <button class="av-faq-question" type="button" aria-expanded="false" aria-controls="faq-answer-${index}">
          <span>${question}</span><span class="av-faq-icon" aria-hidden="true">+</span>
        </button>
        <div class="av-faq-panel" id="faq-answer-${index}" aria-hidden="true"><div class="av-faq-answer"><p>${answer}</p></div></div>
      </div>`).join("");

    const faqItems = [...faqList.querySelectorAll(".av-faq-item")];
    const closeItem = (item) => {
      const button = item.querySelector(".av-faq-question");
      const panel = item.querySelector(".av-faq-panel");
      if (button.getAttribute("aria-expanded") !== "true") return;
      panel.style.height = `${panel.getBoundingClientRect().height}px`;
      requestAnimationFrame(() => { panel.style.height = "0px"; });
      button.setAttribute("aria-expanded", "false");
      panel.setAttribute("aria-hidden", "true");
      item.classList.remove("is-open");
    };
    const openItem = (item) => {
      const button = item.querySelector(".av-faq-question");
      const panel = item.querySelector(".av-faq-panel");
      panel.style.height = "0px";
      requestAnimationFrame(() => { panel.style.height = `${panel.scrollHeight}px`; });
      button.setAttribute("aria-expanded", "true");
      panel.setAttribute("aria-hidden", "false");
      item.classList.add("is-open");
      panel.addEventListener("transitionend", () => {
        if (button.getAttribute("aria-expanded") === "true") panel.style.height = "auto";
      }, { once: true });
    };
    faqItems.forEach((item) => {
      item.querySelector(".av-faq-question").addEventListener("click", () => {
        const shouldOpen = !item.classList.contains("is-open");
        faqItems.forEach((otherItem) => closeItem(otherItem));
        if (shouldOpen) openItem(item);
      });
    });
  });

  let reviews = [
    {
      quote: "Aquatech Vision helped us select the right equipment and explained every detail clearly. Our pool now runs quietly and efficiently.",
      name: "Ryan Mitchell",
      role: "Homeowner",
      image: "assets/tidara/5DxgkRZAHnNzyFruhkv4ukGkg.jpg?width=240&height=179",
    },
    {
      quote: "The installation was organised, precise, and finished exactly when promised. It was a pleasure working with such a professional team.",
      name: "David Romero",
      role: "Villa Owner",
      image: "assets/tidara/zyntindeHSLAE8P06rXuMGiILTQ.jpg?width=240&height=240",
    },
    {
      quote: "Regular maintenance keeps the water crystal clear all season. We finally enjoy our pool without worrying about the technical side.",
      name: "Marcus Bell",
      role: "Homeowner",
      image: "assets/tidara/Ax98V5eMcdqjd5QEnUtucB552I.jpg?width=240&height=240",
    },
    {
      quote: "From planning through commissioning, the communication was excellent. The finished pool is exactly what we envisioned.",
      name: "James Carter",
      role: "Property Manager",
      image: "assets/tidara/42jkta0Ba5KgZOS2UgX6TXa8rc.jpg?width=240&height=240",
    },
  ];
  document.querySelectorAll('section[data-av-name="Client Reviews"] [data-av-name="Testimonials"]').forEach((testimonial) => {
    const review = testimonial.querySelector('[data-av-name="Review"]');
    const previous = testimonial.querySelector('button[data-av-name="Previous"]');
    const next = testimonial.querySelector('button[data-av-name="Next"]');
    if (!review || !previous || !next) return;
    let reviewIndex = 0;
    const renderReview = () => {
      const current = reviews[reviewIndex];
      const quote = review.querySelector('[data-av-name="Quote Text"] p');
      const avatar = review.querySelector('[data-av-name="Avatar"] img');
      const name = review.querySelector('[data-av-name="Author"] [data-av-name="Name"] p');
      const role = review.querySelector('[data-av-name="Author"] [data-av-name="Role"] p');
      const thumbnails = review.querySelector('[data-av-name="Thumbnails"]');
      const english = window.i18n?.getCurrentLanguage?.() === "en";
      if (quote) quote.textContent = english ? (current.quote_en || current.quote) : (current.quote_me || current.quote);
      if (avatar) { avatar.src = current.image; avatar.alt = current.name; }
      if (name) name.textContent = current.name;
      if (role) role.textContent = english ? (current.role_en || current.role) : (current.role_me || current.role);
      if (thumbnails) {
        const slots = [...thumbnails.querySelectorAll("button")];
        slots.forEach((button, slot) => {
          const targetIndex = (reviewIndex + slot + 1) % reviews.length;
          const item = reviews.length > 1 ? reviews[targetIndex] : null;
          button.hidden = !item || slot >= 4 || slot >= reviews.length - 1;
          if (!item) return;
          const image = button.querySelector("img");
          if (image) { image.src = item.image; image.alt = item.name; }
          button.style.opacity = "1.45";
          button.onclick = () => { reviewIndex = targetIndex; renderReview(); };
        });
      }
      review.classList.remove("av-review-changing");
      void review.offsetWidth;
      review.classList.add("av-review-changing");
    };
    previous.addEventListener("click", () => { reviewIndex = (reviewIndex + reviews.length - 1) % reviews.length; renderReview(); });
    next.addEventListener("click", () => { reviewIndex = (reviewIndex + 1) % reviews.length; renderReview(); });
    window.addEventListener("reviewschange", () => { reviewIndex = 0; renderReview(); });
    window.addEventListener("languagechange", renderReview);
    renderReview();
  });
  fetch("/api/reviews").then((response) => response.ok ? response.json() : []).then((items) => { if (items.length) { reviews = items.map((item) => ({ ...item, image: item.image_url })); window.dispatchEvent(new Event("reviewschange")); } }).catch(() => {});

  const hero = document.querySelector('header[data-av-name="Hero"]');
  if (hero) {
    const heroTitle = hero.querySelector('[data-av-name="Title"] h1');
    if (heroTitle) heroTitle.textContent = "Welcome to Aquatech Vision";

    hero.querySelectorAll('[data-av-component-type="RichTextContainer"]').forEach((container) => {
      if (!/equipment\s*[·•]\s*maintenance\s*[·•]\s*building/i.test(container.textContent)) return;
      container.classList.add("hero-service-label");
      const text = container.querySelector("p");
      if (text) text.innerHTML = "<span>Equipment</span><i>·</i><span>Maintenance</span><i>·</i><span>Building</span>";
    });

    hero.querySelectorAll('[data-av-component-type="RichTextContainer"]').forEach((container) => {
      if (container.textContent.includes("Firma AQUATECH VISION DOO Iz Ulcinja")) container.style.display = "none";
    });

    const leftCompanyCopy = document.createElement("p");
    leftCompanyCopy.className = "hero-left-company-copy";
    leftCompanyCopy.textContent = "Firma AQUATECH VISION DOO Iz Ulcinja se uspešno bavi prodajom bazenske opreme renomiranah svetskih proizvođača. Osluškujući potrebe tržišta, započeli smo jedan projekat koji se pokazao veoma uspešnim. Svojim klijentima nudimo usluge planiranja, projektovanja, ugradnje opreme i održavanje vode u bazenima hemijskim sredstvima najpoznatijih svetskih brendova, iz Španije.";
    hero.append(leftCompanyCopy);

    const storeButton = document.createElement("a");
    storeButton.className = "hero-store-button";
    storeButton.href = localizedHref("/store");
    storeButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z"></path><path d="M8 9V6a4 4 0 0 1 8 0v3"></path></svg><span>STORE</span>';
    hero.append(storeButton);
  }

  const isCatalogPage = document.body.classList.contains("catalog-page");
  const isInnerPage = isCatalogPage || document.body.classList.contains("article-page");
  const translate = (key, fallback) => window.i18n?.t(key) || fallback;
  const languageSwitch = `<div class="site-header__languages" data-i18n-aria-label="languageSelector" aria-label="Choose language"><button type="button" data-lang="me" aria-pressed="false">ME</button><button type="button" data-lang="en" aria-pressed="false">EN</button></div>`;
  const header = document.createElement("header");
  header.className = "site-header";
  const homeHref = localizedHref("/");
  const storeHref = localizedHref("/store");
  header.innerHTML = isInnerPage
    ? `<a class="site-header__logo" href="${homeHref}" aria-label="Aquatech Vision home"><img src="assets/aquatech-vision-logo.png" alt="Aquatech Vision"></a><nav class="site-header__nav" aria-label="Primary navigation"><a href="${homeHref}" data-i18n="navHome">${translate("navHome", "Home")}</a><a href="${storeHref}" data-i18n="navStoreShort">${translate("navStoreShort", "Store")}</a><a href="${homeHref}#top" data-i18n="navAbout">${translate("navAbout", "About Us")}</a><a href="${homeHref}#services" data-i18n="navServicesShort">${translate("navServicesShort", "Services")}</a><a href="${homeHref}#contact" data-i18n="navContact">${translate("navContact", "Contact")}</a></nav>${languageSwitch}<button class="site-header__menu" type="button" aria-expanded="false" data-i18n-aria-label="menuLabel" aria-label="Open menu"><span></span><span></span></button>`
    : `<a class="site-header__logo" href="#top" aria-label="Aquatech Vision home"><img src="assets/aquatech-vision-logo.png" alt="Aquatech Vision"></a><nav class="site-header__nav" aria-label="Primary navigation"><a href="#top" data-i18n="navHome">${translate("navHome", "Home")}</a><a href="${storeHref}" data-i18n="navStoreShort">${translate("navStoreShort", "Store")}</a><a href="#top" data-i18n="navAbout">${translate("navAbout", "About Us")}</a><a href="#services" data-i18n="navServicesShort">${translate("navServicesShort", "Services")}</a><a href="#contact" data-i18n="navContact">${translate("navContact", "Contact")}</a></nav>${languageSwitch}<button class="site-header__menu" type="button" aria-expanded="false" data-i18n-aria-label="menuLabel" aria-label="Open menu"><span></span><span></span></button>`;
  document.body.prepend(header);
  document.body.id = "top";

  const nav = header.querySelector(".site-header__nav");
  const menu = header.querySelector(".site-header__menu");
  const headerOffset = () => header.getBoundingClientRect().height + 20;
  const updateHeader = () => header.classList.toggle("is-scrolled", isInnerPage || window.scrollY > 24);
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

  document.querySelectorAll('footer[data-av-name]').forEach((footer) => {
    footer.classList.add("av-footer-compact");
    footer.querySelector('[data-av-name="Services"]')?.remove();
    footer.querySelector('[data-av-name="Wordmark"]')?.remove();
    footer.querySelector('.av-footer-location')?.remove();

    footer.querySelectorAll('[data-av-name="AquatechVision"] span').forEach((wordmark) => {
      wordmark.textContent = "Aquatech Vision";
    });
    footer.querySelectorAll('[data-av-name="Copyright"] span').forEach((copyright) => {
      copyright.textContent = "© 2026 Aquatech Vision. All rights reserved.";
    });

  });
  const sharedFooterLinks = isInnerPage
    ? `<a href="${homeHref}" data-i18n="navHome">${translate("navHome", "Home")}</a><a href="${storeHref}" data-i18n="navStoreShort">${translate("navStoreShort", "Store")}</a><a href="${homeHref}#top" data-i18n="navAbout">${translate("navAbout", "About Us")}</a><a href="${homeHref}#services" data-i18n="navServicesShort">${translate("navServicesShort", "Services")}</a><a href="${homeHref}#contact" data-i18n="navContact">${translate("navContact", "Contact")}</a>`
    : `<a href="#top" data-i18n="navHome">${translate("navHome", "Home")}</a><a href="#equipment-store" data-i18n="navStoreShort">${translate("navStoreShort", "Store")}</a><a href="#top" data-i18n="navAbout">${translate("navAbout", "About Us")}</a><a href="#services" data-i18n="navServicesShort">${translate("navServicesShort", "Services")}</a><a href="#contact" data-i18n="navContact">${translate("navContact", "Contact")}</a>`;
  document.querySelectorAll("footer").forEach((footer) => {
    footer.className = "av-shared-footer";
    footer.id = "contact";
    footer.innerHTML = `<div class="av-shared-footer__row"><p class="av-shared-footer__title" data-i18n="quickLinks">${translate("quickLinks", "Quick Links")}</p><nav class="av-shared-footer__links" aria-label="Footer navigation">${sharedFooterLinks}</nav><a class="av-shared-footer__instagram" href="https://www.instagram.com/aquatechvision/" target="_blank" rel="noopener" aria-label="Aquatech Vision on Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="1"></circle></svg>Instagram</a></div><p class="av-shared-footer__copyright">© 2026 Aquatech Vision. All rights reserved.</p>`;
  });
  document.querySelectorAll('.av-shared-footer a[href^="#"]').forEach((link) => link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    window.scrollTo({ top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset()), behavior: "smooth" });
  }));

  document.querySelectorAll('a[data-av-name="Phone"]').forEach((phone) => {
    const location = phone.cloneNode(true);
    location.classList.add("av-location-quote");
    location.dataset.avName = "Location";
    location.href = "https://maps.app.goo.gl/qaydCZbkpMJ6PcpE8";
    location.target = "_blank";
    location.rel = "noopener";
    const iconBox = location.querySelector('[data-av-name="Icon Box"]');
    if (iconBox) iconBox.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.04 7-12a7 7 0 1 0-14 0c0 5.96 7 12 7 12Z"></path><circle cx="12" cy="9" r="2.4"></circle></svg>';
    const label = location.querySelector('[data-av-name="Number"] span');
    const detail = location.querySelector('[data-av-name="Hours"] span');
    if (label) label.textContent = "Location";
    if (detail) detail.textContent = "Vellezerit Frasheri, Ulcinj";
    phone.insertAdjacentElement("afterend", location);
  });

  document.querySelectorAll('a[href="./contact"]').forEach((quoteButton) => {
    if (/get a free quote/i.test(quoteButton.textContent)) {
      quoteButton.href = "tel:+38267182456";
      quoteButton.removeAttribute("target");
    }
  });

  document.querySelectorAll("footer.footer").forEach((footer) => {
    const footerNav = footer.querySelector("nav");
    if (footerNav) {
      footerNav.innerHTML = '<a href="index.html">Home</a><a href="store.html">Equipment Store</a><a href="index.html#top">About Us</a><a href="index.html#services">Services</a><a href="index.html#contact">Contact</a>';
    }
    const footerSocial = footer.querySelector(".footer-social");
    if (footerSocial) {
      footerSocial.innerHTML = '<a href="https://www.instagram.com/aquatechvision/" target="_blank" rel="noopener"><svg class="ui-icon" aria-hidden="true"><use href="assets/icons.svg#instagram"></use></svg><span>Instagram</span></a>';
    }
  });

  // The home-page selection follows the same product database as the store.
  // Featured items have priority; remaining slots use random pumps.
  let homeCatalog = null;
  const escapeHomeProduct = (value) => String(value ?? "").replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[character]);
  function renderHomeProducts(catalog) {
    const productGrid = document.querySelector(".equipment-preview__grid");
    const previewSection = productGrid?.closest(".equipment-preview");
    const allProducts = catalog.flatMap((category) => category.products.map((product) => ({ product, category })));
    const picks = allProducts.filter(({ product }) => product.featured);
    const featuredIds = new Set(picks.map(({ product }) => product.id || product.slug || product.name));
    const pumpFallback = allProducts
      .filter(({ product, category }) => category.category === "Pumps" && !featuredIds.has(product.id || product.slug || product.name))
      .sort(() => Math.random() - 0.5);
    const selected = [...picks, ...pumpFallback].slice(0, 16);
    if (!productGrid) return;
    previewSection?.removeAttribute("hidden");
    if (!selected.length) return;
    const english = window.i18n?.getCurrentLanguage?.() === "en";
    productGrid.innerHTML = selected.map(({ product, category }) => {
      const price = typeof productMetaPrice === "function" ? productMetaPrice(product) : product.price;
      const name = english ? (product.name_en || product.name) : product.name;
      const categoryLabel = english ? (category.label_en || category.category) : (category.label_me || category.category);
      const query = new URLSearchParams({ category: category.category, product: product.name });
      if (product.slug) query.set("slug", product.slug);
      const stock = product.in_stock === false ? (english ? "On request" : "Na upit") : (english ? "In stock" : "Na stanju");
      const href = routeLocale && product.slug ? `/${routeLocale}/product/${encodeURIComponent(product.slug)}` : `product.html?${query}`;
      return `<a class="equipment-card" href="${href}"><span class="equipment-card__badge">${escapeHomeProduct(stock)}</span><img loading="lazy" decoding="async" src="${escapeHomeProduct(product.image)}" alt="${escapeHomeProduct(name)}"><div><small>${escapeHomeProduct(categoryLabel)}</small><h3>${escapeHomeProduct(name)}</h3><strong>${price == null ? (english ? "Price on request" : "Cijena na upit") : `${price} EUR`}</strong><i>↗</i></div></a>`;
    }).join("");
  }
  window.addEventListener("aquatechproductschange", (event) => {
    if (isCatalogPage) return;
    homeCatalog = event.detail.catalog;
    renderHomeProducts(homeCatalog);
  });
  window.addEventListener("languagechange", () => { if (!isCatalogPage && homeCatalog) renderHomeProducts(homeCatalog); });

  document.querySelectorAll('[data-av-name="Newsletter"]').forEach((element) => element.remove());
  document.querySelectorAll('[data-av-name="Quick Links"]').forEach((element) => {
    element.innerHTML = '<p class="av-footer-title">Quick Links</p><nav class="av-footer-quicklinks"><a href="#top">Home</a><a href="#equipment-store">Equipment Store</a><a href="#top">About Us</a><a href="#services">Services</a><a href="#contact">Contact</a></nav>';
  });
  document.querySelectorAll('.av-footer-quicklinks a[href^="#"]').forEach((link) => link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    window.scrollTo({ top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset()), behavior: "smooth" });
  }));
  document.querySelectorAll('[data-av-name="Socials"]').forEach((element) => {
    element.innerHTML = '<a class="av-instagram" href="https://www.instagram.com/aquatechvision/" target="_blank" rel="noopener" aria-label="AquatechVision on Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="1"></circle></svg><span>Instagram</span></a>';
  });
  document.querySelectorAll('footer[data-av-name]').forEach((footer) => {
    const socials = footer.querySelector('[data-av-name="Socials"]');
    if (socials) {
      socials.classList.add("av-footer-instagram");
      footer.append(socials);
    }
  });
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node; (node = walker.nextNode()); ) {
    if (!/AquatechVision/i.test(node.nodeValue)) continue;
    for (let el = node.parentElement; el && el !== document.body; el = el.parentElement) {
      const size = el.style.getPropertyValue("--av-font-size");
      const match = size.match(/([\d.]+)px/);
      if (match && /AquatechVision/.test(el.textContent)) el.style.setProperty("--av-font-size", `${Number(match[1]) / 2}px`);
    }
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const heroPhoto = hero?.querySelector('[data-av-name="Hero Photo"] img');
  if (hero && !reducedMotion) {
    const heroTitle = hero.querySelector('[data-av-name="Title"]');
    const heroMotionItems = [heroTitle, hero.querySelector(".hero-left-company-copy"), hero.querySelector(".hero-store-button")].filter(Boolean);
    heroMotionItems.forEach((item, index) => {
      item.classList.add("av-hero-entrance");
      item.style.setProperty("--av-motion-delay", `${index * 110}ms`);
    });
    const scrollCue = document.createElement("div");
    scrollCue.className = "av-hero-scroll-cue";
    scrollCue.setAttribute("aria-hidden", "true");
    scrollCue.innerHTML = '<small>Scroll to explore</small><span></span>';
    hero.append(scrollCue);
    requestAnimationFrame(() => hero.classList.add("av-hero-motion-ready"));

    let parallaxFrame = 0;
    const updateHeroParallax = () => {
      parallaxFrame = 0;
      if (!heroPhoto) return;
      const progress = Math.max(0, Math.min(1, window.scrollY / hero.offsetHeight));
      heroPhoto.style.setProperty("--av-parallax-y", `${Math.round(progress * 52)}px`);
    };
    updateHeroParallax();
    window.addEventListener("scroll", () => {
      if (!parallaxFrame) parallaxFrame = requestAnimationFrame(updateHeroParallax);
    }, { passive: true });
  }

  if (!reducedMotion && "IntersectionObserver" in window) {
    const motionGroups = [
      ['.equipment-preview__head', 0],
      ['.equipment-card', 70],
      ['.equipment-preview__trust', 0],
      ['[data-av-name="How It Works"] [data-av-name="Section Header"]', 0],
      ['[data-av-name="How It Works"] [data-av-name="Step 1"], [data-av-name="How It Works"] [data-av-name="Step 2"]', 110],
      ['#services [data-av-name="Section Header"]', 0],
      ['#services [data-av-name="Service Card"]', 95],
      ['section[data-av-name="Client Reviews"] [data-av-name="Section Header"], section[data-av-name="Client Reviews"] [data-av-name="Testimonials"]', 100],
      ['section[data-av-name="FAQ"] [data-av-name="Section Header"], section[data-av-name="FAQ"] .av-faq-item', 75],
      ['section[data-av-name="Latest Articles"] [data-av-name="Section Header"], section[data-av-name="Latest Articles"] [data-av-name="Blog Card"]', 85],
    ];
    const revealTargets = [];
    motionGroups.forEach(([selector, stagger]) => {
      [...document.querySelectorAll(selector)].filter((item) => item.getClientRects().length > 0).forEach((item, index) => {
        if (item.dataset.motionReveal) return;
        item.dataset.motionReveal = "";
        item.style.setProperty("--av-reveal-delay", `${Math.min(index * stagger, 420)}ms`);
        revealTargets.push(item);
      });
    });
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("av-is-revealed");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -7%" });
    revealTargets.forEach((target) => revealObserver.observe(target));
  }
})();
