# AquaTech Vision — concept redesign

Static, dependency-free concept for a brighter and more premium AquaTech Vision storefront.

## Run locally

Open `index.html` directly in a browser, or serve the directory with any static server.

## Files

- `index.html` — accessible one-page storefront structure
- `styles.css` — responsive visual system and CSS-only motion
- `app.js` — mobile menu and scroll-reveal animation
- `catalog.js` — local snapshot of 76 publicly listed AquaTech Vision products
- `catalog.html` — filterable full catalog
- `product.html` — dynamic product-detail page (`?handle=<product-handle>`)
- `assets/aquatech-hero.png` — generated project-bound hero visual

The design intentionally uses no paid theme, no UI framework, and no external animation library. Product imagery is referenced from the source Shopify CDN so every card uses the currently published image; titles, handles, published availability and prices are saved in the local catalog snapshot. It can be ported into Shopify as Online Store 2.0 sections.
