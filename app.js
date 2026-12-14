(() => {
  document.querySelectorAll('[data-framer-name="Navigation"]').forEach((navigation) => navigation.remove());
  const aboutStatement = document.querySelector('#about [data-framer-name="Statement Text"] h2');
  if (aboutStatement) aboutStatement.style.setProperty("font-size", "19.5px", "important");

  const hero = document.querySelector('header[data-framer-name="Hero"]');
  if (hero) {
    const storeButton = document.createElement("a");
    storeButton.className = "hero-store-button";
    storeButton.href = "#services";
    storeButton.textContent = "Equipment Store";
    hero.append(storeButton);
  }

  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = '<a class="site-header__logo" href="#top" aria-label="AquatechVision home"><img src="assets/aquatechvision-logo-v2.png" alt="AquatechVision"></a><nav class="site-header__nav" aria-label="Primary navigation"><a href="#top">Home</a><a href="#about">About Us</a><a href="#services">Services</a><a href="#contact">Contact</a></nav><a class="site-header__cta" href="#contact">Contact us</a><button class="site-header__menu" type="button" aria-expanded="false" aria-label="Open menu"><span></span><span></span></button>';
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
