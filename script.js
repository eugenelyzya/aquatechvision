(() => {
  const header = document.querySelector("[data-header]");
  const menuButton = document.querySelector(".menu-button");
  const nav = document.querySelector(".desktop-nav");

  const closeMenu = () => {
    menuButton?.setAttribute("aria-expanded", "false");
    nav?.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };

  menuButton?.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!open));
    nav?.classList.toggle("is-open", !open);
    document.body.classList.toggle("menu-open", !open);
  });

  nav?.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 980) closeMenu();
  });

  const updateHeader = () => header?.classList.toggle("is-scrolled", window.scrollY > 24);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const sectionIntentKey = "pool-life-section-intent";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const getHeaderOffset = () => {
    const headerHeight = header?.getBoundingClientRect().height || 76;
    return headerHeight + (window.innerWidth <= 760 ? 18 : 28);
  };

  const getHashTarget = (hash) => {
    if (!hash || hash === "#") return null;
    try {
      return document.querySelector(hash);
    } catch {
      return null;
    }
  };

  const scrollToSection = (hash, { updateHistory = true, replaceHistory = false } = {}) => {
    const target = getHashTarget(hash);
    if (!target) return false;

    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - getHeaderOffset());
    window.scrollTo({ top, behavior: reducedMotion.matches ? "auto" : "smooth" });

    if (updateHistory && window.location.hash !== hash) {
      const method = replaceHistory ? "replaceState" : "pushState";
      window.history[method](null, "", hash);
    }

    target.classList.remove("is-section-arrival");
    requestAnimationFrame(() => target.classList.add("is-section-arrival"));
    window.setTimeout(() => target.classList.remove("is-section-arrival"), 1100);
    return true;
  };

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    let url;
    try {
      url = new URL(link.href, window.location.href);
    } catch {
      return;
    }

    if (url.origin !== window.location.origin || !url.hash) return;
    const currentPath = window.location.pathname.replace(/\/$/, "/index.html");
    const destinationPath = url.pathname.replace(/\/$/, "/index.html");

    if (currentPath === destinationPath && getHashTarget(url.hash)) {
      event.preventDefault();
      closeMenu();
      scrollToSection(url.hash);
      return;
    }

    if (destinationPath.endsWith("/index.html")) {
      event.preventDefault();
      try {
        window.sessionStorage.setItem(sectionIntentKey, url.hash);
      } catch {
        window.location.assign(url.href);
        return;
      }
      window.location.assign(url.href.slice(0, url.href.indexOf("#")));
    }
  });

  document.querySelectorAll("[data-current-year]").forEach((node) => {
    node.textContent = new Date().getFullYear();
  });

  function initMotion() {
    if (!window.gsap || !window.ScrollTrigger) return;
    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 981px)"
      },
      (context) => {
        const { motion, desktop } = context.conditions;
        if (!motion) return;

        const heroContent = document.querySelector("[data-hero-content]");
        if (heroContent) {
          gsap.from(heroContent.children, {
            autoAlpha: 0,
            y: 28,
            duration: 0.85,
            ease: "power3.out",
            stagger: 0.07,
            clearProps: "visibility,transform"
          });
        }

        const heroBackground = document.querySelector(".hero-background");
        if (heroBackground && desktop) {
          gsap.to(heroBackground, {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: ".hero-premium",
              start: "top top",
              end: "bottom top",
              scrub: 0.8
            }
          });
        }

        document.querySelectorAll("[data-parallax-media]").forEach((media) => {
          gsap.fromTo(media, { yPercent: -8 }, {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: media.closest("[data-parallax-section]") || media,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.9
            }
          });
        });

        revealElements();
      }
    );

    function revealElements(root = document) {
      const elements = Array.from(root.querySelectorAll("[data-reveal]:not([data-motion-ready])"));
      elements.forEach((element) => element.setAttribute("data-motion-ready", "true"));
      if (!elements.length) return;
      gsap.set(elements, { autoAlpha: 0, y: 34 });
      const show = (batch) => gsap.to(batch, {
        autoAlpha: 1,
        y: 0,
        duration: 0.68,
        stagger: 0.045,
        ease: "power3.out",
        overwrite: "auto"
      });

      ScrollTrigger.batch(elements, {
        start: "top 88%",
        end: "bottom 12%",
        interval: 0.08,
        batchMax: 4,
        onEnter: show,
        onEnterBack: show,
        onLeaveBack: (batch) => gsap.to(batch, {
          autoAlpha: 0,
          y: 22,
          duration: 0.24,
          stagger: 0.02,
          ease: "power2.in",
          overwrite: "auto"
        })
      });
    }

    window.PoolLifeMotion = {
      refresh(root = document) {
        revealElements(root);
        requestAnimationFrame(() => ScrollTrigger.refresh());
      }
    };

    window.addEventListener("languagechange", () => requestAnimationFrame(() => ScrollTrigger.refresh()));

    const refreshForAssets = () => requestAnimationFrame(() => ScrollTrigger.refresh());
    window.addEventListener("load", refreshForAssets, { once: true });
    document.fonts?.ready.then(refreshForAssets);
  }

  const restoreSectionIntent = () => {
    let pendingHash = "";
    try {
      pendingHash = window.sessionStorage.getItem(sectionIntentKey) || "";
      if (pendingHash) window.sessionStorage.removeItem(sectionIntentKey);
    } catch {
      pendingHash = "";
    }

    const requestedHash = pendingHash || window.location.hash;
    if (!requestedHash || !getHashTarget(requestedHash)) return;

    if (pendingHash) window.scrollTo({ top: 0, behavior: "auto" });
    window.setTimeout(() => {
      window.ScrollTrigger?.refresh();
      scrollToSection(requestedHash, { updateHistory: true, replaceHistory: true });
    }, pendingHash ? 90 : 40);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMotion, { once: true });
    document.addEventListener("DOMContentLoaded", restoreSectionIntent, { once: true });
  } else {
    initMotion();
    restoreSectionIntent();
  }
})();
