// Elight Jewellers — Main Controller, Router & Event Orchestrator
import {
  DEFAULT_BANNERS,
  DEFAULT_CATEGORIES,
  DEFAULT_ORDERS,
  DEFAULT_PRODUCTS,
  DEFAULT_SETTINGS,
  FAQS,
  REVIEWS,
  loadState,
  saveState
} from './data.js';
import { esc, renderCartDrawer, renderProductCard, renderStorefront, rs } from './store.js';
import { renderAdmin } from './admin.js';

const root = document.documentElement;
const loadingScreenEl = document.getElementById('loadingScreen');
const loadingStartedAt = performance.now();
let loadingScreenDismissalScheduled = false;

function applyTheme() {
  const saved = localStorage.getItem('el_v2_theme');
  root.setAttribute('data-bs-theme', saved === 'dark' ? 'dark' : 'light');
}
applyTheme();

const state = {
  settings: loadState('settings', DEFAULT_SETTINGS),
  banners: loadState('banners', DEFAULT_BANNERS),
  categories: loadState('categories', DEFAULT_CATEGORIES),
  products: loadState('products', DEFAULT_PRODUCTS),
  orders: loadState('orders', DEFAULT_ORDERS),
  cart: loadState('cart', {}),
  reviews: REVIEWS,
  faqs: FAQS,
  filterCat: 'All',
  searchQuery: '',
  sortBy: 'featured',
  activeSlide: 0,
  adminUnlocked: sessionStorage.getItem('el_v2_unlocked') === '1',
  adminTab: 'overview',
  adminProductSearch: '',
  adminOrderFilter: 'All',
  editingProductId: null,
  editingBannerId: null,
  draftProdImage: '',
  draftBannerImage: '',
  uploadTarget: null
};

const webpImagePaths = new Map([
  ['images/banner-1.jpg', 'images/banner-1.webp'],
  ['images/banner-2.jpg', 'images/banner-2.webp'],
  ['images/banner-3.jpg', 'images/banner-3.webp'],
  ['images/prod-bangles.jpg', 'images/prod-bangles.webp'],
  ['images/prod-bridal-necklace.jpg', 'images/prod-bridal-necklace.webp'],
  ['images/prod-anklet.jpg', 'images/prod-anklet.webp'],
  ['images/prod-giftset.jpg', 'images/prod-giftset.webp'],
  ['images/prod-jhumka.jpg', 'images/prod-jhumka.webp'],
  ['images/prod-kada.jpg', 'images/prod-kada.webp'],
  ['images/prod-mangalsutra.jpg', 'images/prod-mangalsutra.webp']
]);

for (const items of [state.banners, state.categories, state.products]) {
  for (const item of items) {
    if (typeof item.image === 'string' && webpImagePaths.has(item.image)) {
      item.image = webpImagePaths.get(item.image);
    }
  }
}

const appEl = document.getElementById('app');
const cartBodyEl = document.getElementById('cartBody');
const modalBodyEl = document.getElementById('quickModalBody');
const fileInputEl = document.getElementById('imageFileInput');
const jsonInputEl = document.getElementById('jsonFileInput');

let heroTimer = null;
let lastRouteAdmin = null;

function toast(msg) {
  document.getElementById('toastMsg').textContent = msg;
  bootstrap.Toast.getOrCreateInstance(document.getElementById('appToast')).show();
}

function persistAll() {
  saveState('settings', state.settings);
  saveState('banners', state.banners);
  saveState('products', state.products);
  saveState('orders', state.orders);
  saveState('cart', state.cart);
}

function stopHeroAutoplay() {
  if (heroTimer) {
    clearInterval(heroTimer);
    heroTimer = null;
  }
}

function startHeroAutoplay() {
  stopHeroAutoplay();
  const isAdmin = location.hash === '#admin';
  const activeCount = state.banners.filter((b) => b.active !== false).length;
  if (isAdmin || !state.settings.heroAutoplay || activeCount <= 1) return;

  const intervalMs = Math.max(500, Number(state.settings.heroIntervalMs) || 3500);
  heroTimer = setInterval(() => {
    goToSlide(state.activeSlide + 1);
  }, intervalMs);
}

function goToSlide(nextIndex) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  const counter = document.querySelector('.hero-counter');
  if (!slides.length) return;

  const total = slides.length;
  state.activeSlide = ((nextIndex % total) + total) % total;

  slides.forEach((el, idx) => {
    const isAct = idx === state.activeSlide;
    el.classList.toggle('active', isAct);
    el.setAttribute('aria-hidden', String(!isAct));
  });
  dots.forEach((el, idx) => el.classList.toggle('active', idx === state.activeSlide));
  if (counter) {
    counter.textContent = `${String(state.activeSlide + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  }
}

function refreshCartUI() {
  cartBodyEl.innerHTML = renderCartDrawer(state);
  const badge = document.getElementById('cartCountBadge');
  if (badge) {
    badge.textContent = Object.values(state.cart).reduce((a, b) => a + b, 0);
  }
}

function refreshProductGridOnly() {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  const q = state.searchQuery.trim().toLowerCase();
  let filtered = state.products.filter((p) => {
    const matchCat = state.filterCat === 'All' || p.category === state.filterCat;
    const matchQ =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.sku && p.sku.toLowerCase().includes(q));
    return matchCat && matchQ;
  });

  if (state.sortBy === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  else if (state.sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  else if (state.sortBy === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name));

  grid.innerHTML = filtered.length
    ? filtered.map((p) => renderProductCard(p)).join('')
    : `<div class="col-12 text-center py-5">
         <p class="body-lg text-muted-token mb-3">No jewellery pieces match your current filter.</p>
         <button class="btn btn-primary-action" data-reset-filter>Show All Jewellery</button>
       </div>`;

  document.querySelectorAll('.cat-card').forEach((el) => {
    el.classList.toggle('active', el.dataset.cat === state.filterCat);
  });
  document.querySelectorAll('[data-cat-chip]').forEach((el) => {
    el.classList.toggle('active', el.dataset.catChip === state.filterCat);
  });
  const filterSel = document.getElementById('shopFilter');
  if (filterSel) filterSel.value = state.filterCat;
}

function render(preserveScroll = true) {
  const isAdmin = location.hash === '#admin';
  const prevY = window.scrollY;
  appEl.innerHTML = isAdmin ? renderAdmin(state) : renderStorefront(state);
  refreshCartUI();

  if (loadingScreenEl && !loadingScreenDismissalScheduled) {
    loadingScreenDismissalScheduled = true;
    const heroImage = appEl.querySelector('.hero-slide.active img');
    const imageReady = heroImage
      ? heroImage.decode().catch((error) => {
          console.error('Unable to decode the hero image.', error);
        })
      : Promise.resolve();
    const minDuration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 450;
    const minimumWait = new Promise((resolve) => {
      window.setTimeout(
        resolve,
        Math.max(0, minDuration - (performance.now() - loadingStartedAt))
      );
    });
    Promise.all([imageReady, minimumWait]).then(() => loadingScreenEl.classList.add('is-hidden'));
  }

  if (preserveScroll) {
    window.scrollTo({ top: prevY, behavior: 'instant' });
  }

  if (!isAdmin) {
    const heroEl = document.getElementById('home');
    if (heroEl) {
      heroEl.addEventListener('mouseenter', stopHeroAutoplay);
      heroEl.addEventListener('mouseleave', startHeroAutoplay);
    }
    startHeroAutoplay();
  } else {
    stopHeroAutoplay();
  }
}

function handleRoute() {
  const isAdmin = location.hash === '#admin';
  if (isAdmin !== lastRouteAdmin) {
    lastRouteAdmin = isAdmin;
    render(false);
    if (!isAdmin && location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView();
      else window.scrollTo(0, 0);
    } else {
      window.scrollTo(0, 0);
    }
  }
}

// Global Click Delegation
document.addEventListener('click', (e) => {
  const btn = e.target.closest(
    '[data-theme-toggle],[data-hero-prev],[data-hero-next],[data-hero-dot],[data-cat],[data-cat-chip],[data-reset-filter],[data-view-product],[data-add-cart],[data-place-order],[data-newsletter-sub],[data-admin-unlock],[data-admin-lock],[data-admin-tab],[data-new-product],[data-edit-product],[data-del-product],[data-save-product],[data-stock-step],[data-upload-target],[data-save-timing],[data-new-banner],[data-edit-banner],[data-toggle-banner],[data-del-banner],[data-save-banner],[data-order-filter],[data-view-order],[data-save-settings],[data-export-json],[data-import-json-trigger],[data-reset-demo]'
  );
  if (!btn) return;
  const d = btn.dataset;

  if ('themeToggle' in d) {
    const next = root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
    localStorage.setItem('el_v2_theme', next);
    applyTheme();
  } else if ('heroPrev' in d) {
    goToSlide(state.activeSlide - 1);
    startHeroAutoplay();
  } else if ('heroNext' in d) {
    goToSlide(state.activeSlide + 1);
    startHeroAutoplay();
  } else if ('heroDot' in d) {
    goToSlide(Number(d.heroDot));
    startHeroAutoplay();
  } else if ('cat' in d) {
    state.filterCat = d.cat;
    refreshProductGridOnly();
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  } else if ('catChip' in d) {
    state.filterCat = d.catChip;
    refreshProductGridOnly();
  } else if ('resetFilter' in d) {
    state.filterCat = 'All';
    state.searchQuery = '';
    const s = document.getElementById('shopSearch');
    if (s) s.value = '';
    refreshProductGridOnly();
  } else if ('viewProduct' in d) {
    const p = state.products.find((x) => x.id == d.viewProduct);
    if (!p) return;
    const soldOut = Number(p.stock) <= 0;
    modalBodyEl.innerHTML = `
      <div class="row g-0">
        <div class="col-md-6 bg-black">
          <img src="${esc(p.image)}" alt="${esc(p.name)}" style="width:100%;height:100%;max-height:480px;object-fit:cover;">
        </div>
        <div class="col-md-6 p-4 d-flex flex-column">
          <div class="d-flex justify-content-between align-items-start mb-2">
            <span class="overline-text">${esc(p.category)}</span>
            <button class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <h2 class="headline-md mb-2">${esc(p.name)}</h2>
          <div class="mb-3">
            <span class="headline-sm">${rs(p.price)}</span>
            ${p.mrp > p.price ? `<span class="body-sm text-decoration-line-through text-muted-token ms-2">${rs(p.mrp)}</span>` : ''}
          </div>
          <p class="body-md text-muted-token">${esc(p.description || 'Handcrafted Indian jewellery with waterproof, anti-tarnish polish.')}</p>
          <ul class="list-unstyled body-sm text-muted-token border-top border-bottom py-2 mb-4">
            <li><strong>SKU:</strong> ${esc(p.sku || 'EL-' + p.id)}</li>
            <li><strong>Weight:</strong> ${p.weight} g</li>
            <li><strong>Availability:</strong> ${soldOut ? 'Out of Stock' : `${p.stock} pieces ready to dispatch`}</li>
          </ul>
          <button class="btn btn-primary-action mt-auto w-100" data-add-cart="${p.id}" ${soldOut ? 'disabled' : ''}>
            ${soldOut ? 'Currently Sold Out' : 'Add to Bag'}
          </button>
        </div>
      </div>`;
    bootstrap.Modal.getOrCreateInstance(document.getElementById('quickModal')).show();
  } else if ('addCart' in d) {
    const p = state.products.find((x) => x.id == d.addCart);
    if (!p) return;
    const delta = Number(d.delta || 1);
    const nextQty = Math.min(p.stock, (state.cart[p.id] || 0) + delta);
    if (nextQty <= 0) delete state.cart[p.id];
    else state.cart[p.id] = nextQty;
    saveState('cart', state.cart);
    refreshCartUI();
    if (!btn.closest('#cartDrawer')) toast(`${p.name} added to your bag.`);
  } else if ('placeOrder' in d) {
    const form = document.getElementById('checkoutForm');
    if (!form || !form.reportValidity()) return;
    const fd = Object.fromEntries(new FormData(form));
    const items = state.products
      .filter((p) => state.cart[p.id] > 0)
      .map((p) => ({ id: p.id, name: p.name, price: p.price, qty: state.cart[p.id] }));
    if (!items.length) return;

    const total = items.reduce((s, it) => s + it.price * it.qty, 0);
    items.forEach((it) => {
      const prod = state.products.find((p) => p.id === it.id);
      if (prod) prod.stock = Math.max(0, prod.stock - it.qty);
    });

    const nextId = state.orders.length ? Math.max(...state.orders.map((o) => Number(o.id))) + 1 : 1001;
    const now = new Date();
    const dateStr = now.toISOString().slice(0, 16).replace('T', ' ');
    state.orders.unshift({
      id: nextId,
      date: dateStr,
      name: fd.name,
      phone: fd.phone,
      address: fd.address,
      pay: fd.pay,
      status: 'Pending',
      items,
      total
    });
    state.cart = {};
    persistAll();
    bootstrap.Offcanvas.getOrCreateInstance(document.getElementById('cartDrawer')).hide();
    render();
    toast(`Order #${nextId} confirmed! View it anytime in Admin Panel.`);
  } else if ('newsletterSub' in d) {
    const f = document.getElementById('newsletterForm');
    if (f && f.reportValidity()) {
      f.reset();
      toast('Welcome! You are subscribed to private trunk previews.');
    }
  } else if ('adminUnlock' in d) {
    const f = document.getElementById('pinLoginForm');
    if (!f || !f.reportValidity()) return;
    const entered = new FormData(f).get('pin');
    if (String(entered).trim() === String(state.settings.adminPin)) {
      state.adminUnlocked = true;
      sessionStorage.setItem('el_v2_unlocked', '1');
      render(false);
    } else {
      toast('Incorrect PIN. Please try again.');
    }
  } else if ('adminLock' in d) {
    state.adminUnlocked = false;
    sessionStorage.removeItem('el_v2_unlocked');
    render(false);
  } else if ('adminTab' in d) {
    state.adminTab = d.adminTab;
    state.draftProdImage = '';
    state.draftBannerImage = '';
    render(false);
  } else if ('newProduct' in d) {
    state.adminTab = 'products';
    state.editingProductId = null;
    state.draftProdImage = '';
    render(false);
    document.getElementById('productFormCard')?.scrollIntoView({ behavior: 'smooth' });
  } else if ('editProduct' in d) {
    state.editingProductId = Number(d.editProduct);
    state.draftProdImage = '';
    render();
    document.getElementById('productFormCard')?.scrollIntoView({ behavior: 'smooth' });
  } else if ('delProduct' in d) {
    if (btn.textContent.trim() !== 'Confirm?') {
      btn.textContent = 'Confirm?';
      return;
    }
    const id = Number(d.delProduct);
    state.products = state.products.filter((p) => p.id !== id);
    delete state.cart[id];
    if (state.editingProductId === id) state.editingProductId = null;
    persistAll();
    render();
    toast('Product deleted.');
  } else if ('saveProduct' in d) {
    const f = document.getElementById('adminProductForm');
    if (!f || !f.reportValidity()) return;
    const v = Object.fromEntries(new FormData(f));
    const payload = {
      name: v.name.trim(),
      category: v.category,
      sku: v.sku.trim() || `EL-${Date.now().toString().slice(-4)}`,
      price: Number(v.price),
      mrp: Number(v.mrp || v.price),
      weight: Number(v.weight),
      stock: Number(v.stock),
      tag: v.tag,
      image: v.image.trim(),
      description: v.description.trim()
    };
    if (state.editingProductId) {
      const target = state.products.find((p) => p.id === state.editingProductId);
      if (target) Object.assign(target, payload);
      state.editingProductId = null;
      toast('Product updated.');
    } else {
      state.products.unshift({ id: Date.now(), ...payload });
      toast('New jewellery piece added.');
    }
    state.draftProdImage = '';
    persistAll();
    render();
  } else if ('stockStep' in d) {
    const prod = state.products.find((p) => p.id == d.stockStep);
    if (!prod) return;
    prod.stock = Math.max(0, Number(prod.stock) + Number(d.step));
    saveState('products', state.products);
    render();
  } else if ('uploadTarget' in d) {
    state.uploadTarget = d.uploadTarget;
    fileInputEl.click();
  } else if ('saveTiming' in d) {
    const f = document.getElementById('bannerTimingForm');
    if (!f || !f.reportValidity()) return;
    const fd = new FormData(f);
    state.settings.heroTransitionMs = Math.max(100, Number(fd.get('heroTransitionMs')) || 500);
    state.settings.heroIntervalMs = Math.max(500, Number(fd.get('heroIntervalMs')) || 3500);
    state.settings.heroAutoplay = fd.has('heroAutoplay');
    saveState('settings', state.settings);
    toast(`Carousel timing updated (${state.settings.heroTransitionMs}ms transition).`);
  } else if ('newBanner' in d) {
    state.editingBannerId = null;
    state.draftBannerImage = '';
    render();
  } else if ('editBanner' in d) {
    state.editingBannerId = d.editBanner;
    state.draftBannerImage = '';
    render();
  } else if ('toggleBanner' in d) {
    const b = state.banners.find((x) => x.id === d.toggleBanner);
    if (!b) return;
    b.active = b.active === false;
    saveState('banners', state.banners);
    render();
  } else if ('delBanner' in d) {
    if (btn.textContent.trim() !== 'Confirm?') {
      btn.textContent = 'Confirm?';
      return;
    }
    state.banners = state.banners.filter((b) => b.id !== d.delBanner);
    if (state.editingBannerId === d.delBanner) state.editingBannerId = null;
    saveState('banners', state.banners);
    render();
    toast('Banner slide removed.');
  } else if ('saveBanner' in d) {
    const f = document.getElementById('adminBannerForm');
    if (!f || !f.reportValidity()) return;
    const v = Object.fromEntries(new FormData(f));
    const payload = {
      kicker: v.kicker.trim(),
      title: v.title.trim(),
      subtitle: v.subtitle.trim(),
      ctaText: v.ctaText.trim(),
      targetCategory: v.targetCategory,
      image: v.image.trim(),
      active: true
    };
    if (state.editingBannerId) {
      const b = state.banners.find((x) => x.id === state.editingBannerId);
      if (b) Object.assign(b, payload);
      state.editingBannerId = null;
      toast('Banner slide updated.');
    } else {
      state.banners.push({ id: 'b' + Date.now(), ...payload });
      toast('New banner slide added.');
    }
    state.draftBannerImage = '';
    saveState('banners', state.banners);
    render();
  } else if ('orderFilter' in d) {
    state.adminOrderFilter = d.orderFilter;
    render();
  } else if ('viewOrder' in d) {
    const o = state.orders.find((x) => x.id == d.viewOrder);
    if (!o) return;
    const waText = encodeURIComponent(
      `Namaste ${o.name}, your Elight Jewellers order #${o.id} (${rs(o.total)}) is currently *${o.status}*. Thank you for shopping with us!`
    );
    modalBodyEl.innerHTML = `
      <div class="p-4">
        <div class="d-flex justify-content-between align-items-start border-bottom pb-3 mb-3">
          <div>
            <div class="overline-text">Order Summary</div>
            <h2 class="headline-md mb-0">Order #${o.id}</h2>
            <div class="body-sm text-muted-token">${esc(o.date || '')}</div>
          </div>
          <button class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="row g-3 mb-3">
          <div class="col-md-6">
            <div class="overline-text text-muted-token">Customer &amp; Delivery</div>
            <div class="label-lg">${esc(o.name)}</div>
            <div class="body-sm">${esc(o.phone)}</div>
            <div class="body-sm text-muted-token mt-1">${esc(o.address)}</div>
          </div>
          <div class="col-md-6">
            <div class="overline-text text-muted-token">Payment &amp; Status</div>
            <div class="body-md">Method: <strong>${esc(o.pay)}</strong></div>
            <div class="body-md">Status: <strong>${esc(o.status)}</strong></div>
            <div class="body-md">Total: <strong class="headline-sm">${rs(o.total)}</strong></div>
          </div>
        </div>
        <div class="border-top pt-3 mb-3">
          <div class="overline-text text-muted-token mb-2">Ordered Jewellery Pieces</div>
          ${(o.items || [])
            .map(
              (it) => `
            <div class="d-flex justify-content-between py-1 border-bottom body-md">
              <span>${esc(it.name)} × ${it.qty}</span>
              <span class="label-lg">${rs(it.price * it.qty)}</span>
            </div>`
            )
            .join('')}
        </div>
        <div class="d-flex justify-content-end gap-2">
          <a class="btn btn-primary-action btn-sm" target="_blank" rel="noopener" href="https://wa.me/91${esc(String(o.phone).replace(/\D/g, '').slice(-10))}?text=${waText}">
            <i class="bi bi-whatsapp"></i> Send WhatsApp Update
          </a>
        </div>
      </div>`;
    bootstrap.Modal.getOrCreateInstance(document.getElementById('quickModal')).show();
  } else if ('saveSettings' in d) {
    const f = document.getElementById('adminSettingsForm');
    if (!f || !f.reportValidity()) return;
    const v = Object.fromEntries(new FormData(f));
    Object.assign(state.settings, {
      brandName: v.brandName.trim(),
      adminPin: v.adminPin.trim(),
      announcement: v.announcement.trim(),
      phone: v.phone.trim(),
      whatsappNumber: v.whatsappNumber.trim(),
      email: v.email.trim(),
      hours: v.hours.trim(),
      aboutTitle: v.aboutTitle.trim(),
      aboutStory: v.aboutStory.trim()
    });
    saveState('settings', state.settings);
    toast('Store settings saved.');
    render();
  } else if ('exportJson' in d) {
    const blob = new Blob(
      [
        JSON.stringify(
          {
            settings: state.settings,
            banners: state.banners,
            products: state.products,
            orders: state.orders
          },
          null,
          2
        )
      ],
      { type: 'application/json' }
    );
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `elight-jewellers-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    toast('Backup JSON downloaded.');
  } else if ('importJsonTrigger' in d) {
    jsonInputEl.click();
  } else if ('resetDemo' in d) {
    if (btn.textContent.trim() !== 'Confirm Reset?') {
      btn.textContent = 'Confirm Reset?';
      return;
    }
    state.settings = structuredClone(DEFAULT_SETTINGS);
    state.banners = structuredClone(DEFAULT_BANNERS);
    state.products = structuredClone(DEFAULT_PRODUCTS);
    state.orders = structuredClone(DEFAULT_ORDERS);
    state.cart = {};
    persistAll();
    render(false);
    toast('Restored default Traditional Indian & Bridal demo data.');
  }
});

// Input & Select Listeners
document.addEventListener('input', (e) => {
  const t = e.target;
  if (t.id === 'shopSearch') {
    state.searchQuery = t.value;
    refreshProductGridOnly();
  } else if (t.id === 'adminProdSearch') {
    state.adminProductSearch = t.value;
    const pos = t.selectionStart;
    render();
    const nextInput = document.getElementById('adminProdSearch');
    if (nextInput) {
      nextInput.focus();
      nextInput.setSelectionRange(pos, pos);
    }
  } else if (t.id === 'prodImageInput') {
    const img = document.getElementById('prodPreviewImg');
    if (img) img.src = t.value;
  } else if (t.id === 'bannerImageInput') {
    const img = document.getElementById('bannerPreviewImg');
    if (img) img.src = t.value;
  }
});

document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.id === 'shopFilter') {
    state.filterCat = t.value;
    refreshProductGridOnly();
  } else if (t.id === 'shopSort') {
    state.sortBy = t.value;
    refreshProductGridOnly();
  } else if (t.dataset.orderStatus) {
    const ord = state.orders.find((o) => o.id == t.dataset.orderStatus);
    if (ord) {
      ord.status = t.value;
      saveState('orders', state.orders);
      toast(`Order #${ord.id} marked as ${ord.status}.`);
    }
  }
});

// Compressed Image Upload for Products & Banners
fileInputEl.addEventListener('change', async (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 1280 / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext('2d').drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/webp', 0.8);

    if (state.uploadTarget === 'product') {
      state.draftProdImage = dataUrl;
      const inp = document.getElementById('prodImageInput');
      const prev = document.getElementById('prodPreviewImg');
      if (inp) inp.value = dataUrl;
      if (prev) prev.src = dataUrl;
    } else if (state.uploadTarget === 'banner') {
      state.draftBannerImage = dataUrl;
      const inp = document.getElementById('bannerImageInput');
      const prev = document.getElementById('bannerPreviewImg');
      if (inp) inp.value = dataUrl;
      if (prev) prev.src = dataUrl;
    }
    toast('Photo uploaded & optimized.');
  } catch {
    toast('Could not process that image. Please try JPG or PNG.');
  }
});

// JSON Backup Import
jsonInputEl.addEventListener('change', async (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    if (parsed.settings) state.settings = { ...DEFAULT_SETTINGS, ...parsed.settings };
    if (Array.isArray(parsed.banners)) state.banners = parsed.banners;
    if (Array.isArray(parsed.products)) state.products = parsed.products;
    if (Array.isArray(parsed.orders)) state.orders = parsed.orders;
    persistAll();
    render(false);
    toast('Backup imported successfully.');
  } catch {
    toast('Invalid JSON backup file.');
  }
});

window.addEventListener('hashchange', handleRoute);
handleRoute();
