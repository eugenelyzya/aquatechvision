const navToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
navToggle?.addEventListener('click', () => {
  const open = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('open', !open);
});
document.querySelectorAll('.main-nav a').forEach((link) => link.addEventListener('click', () => {
  navToggle?.setAttribute('aria-expanded', 'false'); nav?.classList.remove('open');
}));
const revealItems = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((items) => items.forEach(({isIntersecting, target}) => {
  if (isIntersecting) { target.classList.add('is-visible'); observer.unobserve(target); }
}), { threshold: 0.12 });
revealItems.forEach((item) => observer.observe(item));
document.querySelector('.site-header')?.classList.add('loaded');

const productCard = (product) => `<a class="catalog-card" href="product.html?handle=${encodeURIComponent(product.handle)}"><div class="catalog-card__image">${product.image ? `<img src="${product.image}" alt="${product.title}" loading="lazy" />` : '<span>ATV</span>'}</div><div class="catalog-card__meta"><span>${categoryOf(product)}</span><b>${product.price === '€0.00' ? 'Na upit' : product.price}</b></div><h3>${product.title}</h3><span class="catalog-card__link">Pogledaj proizvod <i>↗</i></span></a>`;
const featured = document.querySelector('#featured-products');
if (featured) featured.innerHTML = PRODUCTS.slice(0, 12).map(productCard).join('');

const allProducts = document.querySelector('#all-products');
if (allProducts) {
  let active = 'Sve'; const filters = ['Sve', ...new Set(PRODUCTS.map(categoryOf))];
  const filterHost = document.querySelector('#category-filters');
  const input = document.querySelector('#catalog-search'); const count = document.querySelector('#catalog-count');
  filterHost.innerHTML = filters.map((name) => `<button class="${name === active ? 'active' : ''}" type="button" data-filter="${name}">${name}</button>`).join('');
  const render = () => { const query = input.value.trim().toLowerCase(); const visible = PRODUCTS.filter((p) => (active === 'Sve' || categoryOf(p) === active) && p.title.toLowerCase().includes(query)); allProducts.innerHTML = visible.map(productCard).join(''); count.textContent = `${visible.length} proizvoda`; };
  filterHost.addEventListener('click', (event) => { if (!event.target.matches('button')) return; active = event.target.dataset.filter; filterHost.querySelectorAll('button').forEach((button) => button.classList.toggle('active', button.dataset.filter === active)); render(); });
  input.addEventListener('input', render); render();
}
const detail = document.querySelector('#product-detail');
if (detail) {
  const handle = new URLSearchParams(location.search).get('handle'); const product = PRODUCTS.find((item) => item.handle === handle);
  if (!product) detail.innerHTML = '<section class="missing-product"><h1>Proizvod nije pronađen.</h1><a class="button button-dark" href="catalog.html">Nazad u katalog</a></section>';
  else { document.title = `${product.title} | AquaTech Vision`; const description = product.description ? `<p>${product.description}</p>` : ''; detail.innerHTML = `<section class="product-detail"><a class="back-link" href="catalog.html">← Nazad u katalog</a><div class="product-detail__visual">${product.image ? `<img src="${product.image}" alt="${product.title}" />` : '<span>ATV</span>'}</div><div class="product-detail__copy"><p class="eyebrow"><span></span>${categoryOf(product)}</p><h1>${product.title}</h1><p class="product-price">${product.price === '€0.00' ? 'Cijena na upit' : product.price}</p><p class="availability">● Dostupno</p>${description ? `<div class="product-note"><strong>Opis proizvoda</strong>${description}</div>` : ''}<a class="button button-primary" href="mailto:aquatechvision23@gmail.com?subject=${encodeURIComponent(product.title)}">Zatražite ponudu <b>↗</b></a></div></section>`; }
}
