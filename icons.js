(() => {
  "use strict";

  const icons = {
    "arrow-right": '<path d="M5 12h14M14 7l5 5-5 5" />',
    "arrow-up-right": '<path d="M7 17 17 7M8 7h9v9" />',
    "arrow-down-right": '<path d="m7 7 10 10M17 8v9H8" />',
    phone: '<path d="M7.2 3.8 4.8 5.2c-1.1.7-1.3 2-.8 3.3 2 5.2 6.3 9.5 11.5 11.5 1.3.5 2.6.3 3.3-.8l1.4-2.4-4.1-2.5-1.5 1.8c-2.8-1.3-5.4-3.9-6.7-6.7l1.8-1.5-2.5-4.1Z" />',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" />',
    "map-pin": '<path d="M20 10c0 5-5.3 9.4-8 11-2.7-1.6-8-6-8-11a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" />',
    "shield-check": '<path d="M12 3 19 6.2v5.2c0 4.5-2.7 7.7-7 9.6-4.3-1.9-7-5.1-7-9.6V6.2L12 3Z" /><path d="m8.6 12 2.2 2.2 4.8-4.8" />',
    truck: '<path d="M3 6h11v11H3zM14 10h3l4 4v3h-7z" /><circle cx="7" cy="18" r="2" /><circle cx="18" cy="18" r="2" />',
    headset: '<path d="M4 13v-1a8 8 0 0 1 16 0v1M4 12.5h2.2v5H5.5A1.5 1.5 0 0 1 4 16v-3.5ZM20 12.5h-2.2v5H20v.5a2 2 0 0 1-2 2h-3M12.5 20h2" />',
    facebook: '<path d="M14 21v-8h3l.5-4H14V7c0-1.2.4-2 2.2-2H18V1.5c-.6-.1-1.7-.2-3-.2-3 0-5 1.8-5 5.2V9H7v4h3v8" />',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.4" cy="6.7" r=".8" fill="currentColor" stroke="none" />',
    document: '<path d="M6 3h8l4 4v14H6z" /><path d="M14 3v5h5M9 13h6M9 17h5" />',
    "check-circle": '<circle cx="12" cy="12" r="9" /><path d="m8 12 2.6 2.6L16.5 9" />',
    droplet: '<path d="M12 3s6 6.3 6 11a6 6 0 0 1-12 0c0-4.7 6-11 6-11Z" /><path d="M9 15.5a3.4 3.4 0 0 0 3 1.6" />',
    gauge: '<path d="M4 17a8 8 0 1 1 16 0M6.5 17h11M12 13l4-4" /><circle cx="12" cy="13" r="1" />',
    blueprint: '<rect x="4" y="4" width="16" height="16" rx="2" /><path d="M8 4v16M8 9h12M12 9v4h4V9M8 16h4" />',
    compass: '<circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />',
    wrench: '<path d="M14.5 6.5a4 4 0 0 0-5.2 5.2l-5.5 5.5a2.1 2.1 0 1 0 3 3l5.5-5.5a4 4 0 0 0 5.2-5.2l-2.4 2.4-3-3 2.4-2.4Z" />',
    users: '<circle cx="9" cy="8" r="3" /><path d="M3.5 20v-2a4.5 4.5 0 0 1 4.5-4.5h2a4.5 4.5 0 0 1 4.5 4.5v2M15.5 5.5a3 3 0 0 1 0 5M16.8 13.7a4.5 4.5 0 0 1 3.7 4.4V20" />',
    certificate: '<circle cx="12" cy="9" r="5" /><path d="m9 13.1-1.1 7 4.1-2.2 4.1 2.2-1.1-7M9.7 9l1.5 1.5 3.1-3.1" />',
    "hard-hat": '<path d="M4 17h16M6 17v-2a6 6 0 0 1 12 0v2M9 14V8.5M15 14V8.5M12 6v8" />',
    sliders: '<path d="M4 7h6M14 7h6M4 17h10M18 17h2" /><circle cx="12" cy="7" r="2" /><circle cx="16" cy="17" r="2" />',
    "gear-check": '<circle cx="10" cy="12" r="3" /><path d="M10 3v2M10 19v2M3 12h2M15 12h2M5 5l1.5 1.5M5 19l1.5-1.5M15 5l-1.5 1.5M14.5 16.5l1.8 1.8L21 13.6" />'
  };

  function collectUses(root) {
    const result = [];
    if (root?.nodeType === 1 && root.matches?.('use[href*="icons.svg#"]')) result.push(root);
    root?.querySelectorAll?.('use[href*="icons.svg#"]').forEach((node) => result.push(node));
    return result;
  }

  function hydrate(root = document) {
    collectUses(root).forEach((use) => {
      const href = use.getAttribute("href") || use.getAttribute("xlink:href") || "";
      const icon = icons[href.split("#").pop()];
      const svg = use.closest("svg");
      if (!icon || !svg || svg.dataset.iconReady === "true") return;
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.innerHTML = icon;
      svg.dataset.iconReady = "true";
    });
  }

  hydrate();

  if (typeof MutationObserver !== "undefined") {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => mutation.addedNodes.forEach((node) => hydrate(node)));
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }

  window.PoolLifeIcons = { hydrate };
})();
