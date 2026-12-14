(() => {
  document.querySelectorAll('[data-framer-name="Navigation"]').forEach((navigation) => navigation.remove());
  const aboutStatement = document.querySelector('#about [data-framer-name="Statement Text"] h2');
  if (aboutStatement) aboutStatement.style.setProperty("font-size", "19.5px", "important");

  const aboutSection = document.querySelector("#about");
  if (aboutSection) aboutSection.remove();

  const howItWorks = document.querySelector('[data-framer-name="How It Works"]');
  howItWorks?.querySelectorAll('article h3, article [aria-hidden="true"]').forEach((element) => element.remove());

  document.querySelectorAll('#services a').forEach((serviceLink) => {
    serviceLink.removeAttribute("href");
    serviceLink.removeAttribute("target");
    serviceLink.style.cursor = "default";
  });

  const serviceImages = {
    "Equipment Sales": ["assets/services/equipment-sales.png", "Pool equipment consultation"],
    "Equipment Installation": ["assets/services/equipment-installation.png", "Pool equipment installation"],
    "Pool Maintenance": ["assets/services/pool-maintenance.jpeg", "Pool maintenance technician"],
    "Pool Design & Construction": ["assets/services/pool-design-construction.jpeg", "Pool design and construction"],
  };
  document.querySelectorAll('#services [data-framer-name="Service Card"]').forEach((serviceCard) => {
    const serviceTitle = serviceCard.querySelector('[data-framer-name="Title"]')?.textContent.trim();
    const image = serviceImages[serviceTitle];
    if (!image) return;
    serviceCard.querySelectorAll('img').forEach((serviceImage) => {
      serviceImage.src = image[0];
      serviceImage.removeAttribute("srcset");
      serviceImage.alt = image[1];
    });
  });

  document.querySelectorAll('[data-framer-name="FAQ List"]').forEach((faqList) => {
    const faqItems = [...faqList.querySelectorAll('[data-framer-name="FAQ Item"]')];
    const faqAnswers = {
      "How often should my pool be cleaned?": "For most pools, regular weekly cleaning helps keep the water clear, balanced, and ready to enjoy. The ideal schedule can vary depending on pool size, usage, and surroundings.",
      "What does regular pool maintenance include?": "Regular maintenance includes skimming debris, vacuuming, brushing pool surfaces, cleaning filters, checking circulation equipment, and balancing water chemistry.",
      "Do you offer pool repairs?": "Yes. We diagnose and repair pumps, filters, pipes, valves, lighting, and other essential pool equipment.",
      "Do you test pool water?": "Yes. We test and balance chlorine, pH, alkalinity, and other key water parameters to keep your pool safe and clear.",
      "Do you offer regular service plans?": "Yes. We offer flexible regular service plans tailored to your pool, its equipment, and seasonal needs.",
    };
    const setFaqState = (item, open) => {
      const button = item.querySelector('button[data-framer-name="Question Row"]');
      const card = item.querySelector('[data-framer-name="Open"], [data-framer-name="Closed"]');
      let answer = item.querySelector('[data-framer-name="Answer"]');
      const icon = button?.querySelector('svg');
      if (!button || !card) return;
      if (!answer) {
        answer = document.createElement("div");
        answer.className = "av-faq-answer";
        answer.dataset.framerName = "Answer";
        answer.textContent = faqAnswers[button.textContent.trim()] || "";
        card.append(answer);
      }
      answer.classList.add("av-faq-answer");
      button.setAttribute("aria-expanded", String(open));
      answer.style.setProperty("display", "block", "important");
      answer.style.setProperty("max-height", open ? "520px" : "0", "important");
      answer.style.setProperty("opacity", "1", "important");
      answer.style.setProperty("visibility", "visible", "important");
      answer.style.setProperty("margin-top", open ? "16px" : "0", "important");
      card.style.setProperty("background-color", open ? "var(--token-IOehkZIM1)" : "rgba(255, 255, 255, 0)", "important");
      card.style.setProperty("gap", "0", "important");
      card.classList.toggle("av-faq-open", open);
      if (icon) icon.style.transform = open ? "rotate(45deg)" : "rotate(0deg)";
    };

    faqItems.forEach((item) => {
      const button = item.querySelector('button[data-framer-name="Question Row"]');
      if (!button) return;
      setFaqState(item, false);
      button.addEventListener("click", () => {
        const willOpen = button.getAttribute("aria-expanded") !== "true";
        faqItems.forEach((otherItem) => setFaqState(otherItem, otherItem === item && willOpen));
      });
    });
  });

  const hero = document.querySelector('header[data-framer-name="Hero"]');
  if (hero) {
    const heroTitle = hero.querySelector('[data-framer-name="Title"] h1');
    if (heroTitle) heroTitle.textContent = "Welcome to Aquatech Vision";

    hero.querySelectorAll('[data-framer-component-type="RichTextContainer"]').forEach((container) => {
      if (container.textContent.includes("Firma AQUATECH VISION DOO Iz Ulcinja")) container.style.display = "none";
    });

    const leftCompanyCopy = document.createElement("p");
    leftCompanyCopy.className = "hero-left-company-copy";
    leftCompanyCopy.textContent = "Firma AQUATECH VISION DOO Iz Ulcinja se uspešno bavi prodajom bazenske opreme renomiranah svetskih proizvođača. Osluškujući potrebe tržišta, započeli smo jedan projekat koji se pokazao veoma uspešnim. Svojim klijentima nudimo usluge planiranja, projektovanja, ugradnje opreme i održavanje vode u bazenima hemijskim sredstvima najpoznatijih svetskih brendova, iz Španije.";
    hero.append(leftCompanyCopy);

    const storeButton = document.createElement("a");
    storeButton.className = "hero-store-button";
    storeButton.href = "store.html";
    storeButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h16l-1 11H5L4 9Z"></path><path d="M8 9V6a4 4 0 0 1 8 0v3"></path></svg><span>STORE</span>';
    hero.append(storeButton);
  }

  const isCatalogPage = document.body.classList.contains("catalog-page");
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = isCatalogPage
    ? '<a class="site-header__logo" href="index.html" aria-label="Aquatech Vision home"><img src="assets/aquatechvision-logo-v2.png" alt="Aquatech Vision"></a><nav class="site-header__nav" aria-label="Primary navigation"><a href="index.html">Home</a><a href="store.html">Store</a><a href="index.html#top">About Us</a><a href="index.html#services">Services</a><a href="index.html#contact">Contact</a></nav><a class="site-header__cta" href="store.html">Store</a><button class="site-header__menu" type="button" aria-expanded="false" aria-label="Open menu"><span></span><span></span></button>'
    : '<a class="site-header__logo" href="#top" aria-label="Aquatech Vision home"><img src="assets/aquatechvision-logo-v2.png" alt="Aquatech Vision"></a><nav class="site-header__nav" aria-label="Primary navigation"><a href="#top">Home</a><a href="#equipment-store">Store</a><a href="#top">About Us</a><a href="#services">Services</a><a href="#contact">Contact</a></nav><a class="site-header__cta" href="store.html">Store</a><button class="site-header__menu" type="button" aria-expanded="false" aria-label="Open menu"><span></span><span></span></button>';
  document.body.prepend(header);
  document.body.id = "top";
  header.querySelector(".site-header__cta")?.remove();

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

  document.querySelectorAll('footer[data-framer-name]').forEach((footer) => {
    footer.classList.add("av-footer-compact");
    footer.querySelector('[data-framer-name="Services"]')?.remove();
    footer.querySelector('[data-framer-name="Wordmark"]')?.remove();
    footer.querySelector('.av-footer-location')?.remove();

    footer.querySelectorAll('[data-framer-name="AquatechVision"] span').forEach((wordmark) => {
      wordmark.textContent = "Aquatech Vision";
    });
    footer.querySelectorAll('[data-framer-name="Copyright"] span').forEach((copyright) => {
      copyright.textContent = "© 2026 Aquatech Vision. All rights reserved.";
    });

  });

  document.querySelectorAll('a[data-framer-name="Phone"]').forEach((phone) => {
    const location = phone.cloneNode(true);
    location.classList.add("av-location-quote");
    location.dataset.framerName = "Location";
    location.href = "https://maps.app.goo.gl/qaydCZbkpMJ6PcpE8";
    location.target = "_blank";
    location.rel = "noopener";
    const iconBox = location.querySelector('[data-framer-name="Icon Box"]');
    if (iconBox) iconBox.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.04 7-12a7 7 0 1 0-14 0c0 5.96 7 12 7 12Z"></path><circle cx="12" cy="9" r="2.4"></circle></svg>';
    const label = location.querySelector('[data-framer-name="Number"] span');
    const detail = location.querySelector('[data-framer-name="Hours"] span');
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

  if (!isCatalogPage && typeof STORE_CATALOG !== "undefined") {
    const productGrid = document.querySelector(".equipment-preview__grid");
    if (productGrid) {
      const picks = [93, 1, 8, 16, 25, 33, 42, 101, 108, 49, 57, 63, 71, 77, 85, 110];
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
    element.innerHTML = '<p class="av-footer-title">Quick Links</p><nav class="av-footer-quicklinks"><a href="#top">Home</a><a href="#equipment-store">Equipment Store</a><a href="#top">About Us</a><a href="#services">Services</a><a href="#contact">Contact</a></nav>';
  });
  document.querySelectorAll('.av-footer-quicklinks a[href^="#"]').forEach((link) => link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    window.scrollTo({ top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset()), behavior: "smooth" });
  }));
  document.querySelectorAll('[data-framer-name="Socials"]').forEach((element) => {
    element.innerHTML = '<a class="av-instagram" href="https://www.instagram.com/aquatechvision/" target="_blank" rel="noopener" aria-label="AquatechVision on Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="1"></circle></svg><span>Instagram</span></a>';
  });
  document.querySelectorAll('footer[data-framer-name]').forEach((footer) => {
    const socials = footer.querySelector('[data-framer-name="Socials"]');
    if (socials) {
      socials.classList.add("av-footer-instagram");
      footer.append(socials);
    }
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
