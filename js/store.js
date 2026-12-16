// Elight Jewellers — Storefront Rendering & Helpers (Exact Elegance Avenue Editorial Layout)

export const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const rs = (n) => '₹' + Number(n || 0).toLocaleString('en-IN');

export function renderStorefront(state) {
  const {
    settings,
    banners,
    categories,
    products,
    cart,
    filterCat,
    searchQuery,
    sortBy,
    activeSlide
  } = state;

  const activeBanners = banners.filter((b) => b.active !== false);
  const safeSlide = activeBanners.length ? activeSlide % activeBanners.length : 0;
  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);

  const q = searchQuery.trim().toLowerCase();
  let filtered = products.filter((p) => {
    const matchCat = filterCat === 'All' || p.category === filterCat;
    const matchQ =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.sku && p.sku.toLowerCase().includes(q));
    return matchCat && matchQ;
  });

  if (sortBy === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  else if (sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  else if (sortBy === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name));

  const heroHtml = activeBanners.length
    ? `
    <section class="hero-wrap">
      <header id="home" class="hero-carousel" style="--el-hero-transition: ${Number(settings.heroTransitionMs) || 500}ms">
        ${activeBanners
          .map(
            (b, idx) => `
          <div class="hero-slide ${idx === safeSlide ? 'active' : ''}" data-slide="${idx}" aria-hidden="${idx !== safeSlide}">
            <img
              src="${esc(b.image)}"
              alt="${esc(b.title)}"
              loading="${idx === safeSlide ? 'eager' : 'lazy'}"
              fetchpriority="${idx === safeSlide ? 'high' : 'low'}"
              decoding="async">
            <div class="hero-overlay">
              <div class="container">
                <div class="col-lg-7">
                  ${b.kicker ? `<span class="el-chip mb-3">${esc(b.kicker)}</span>` : ''}
                  <h1 class="headline-display text-white mb-2">${esc(b.title)}</h1>
                  <p class="body-lg text-white-50 mb-4" style="max-width: 520px;">${esc(b.subtitle)}</p>
                  <div class="d-flex flex-wrap align-items-center gap-3">
                    <button class="btn btn-primary-action" data-cat="${esc(b.targetCategory || 'All')}">${esc(b.ctaText || 'Shop Collection')}</button>
                    <a class="btn hero-btn-ghost" href="#shop">Browse Catalogue</a>
                  </div>
                </div>
              </div>
            </div>
          </div>`
          )
          .join('')}
        ${
          activeBanners.length > 1
            ? `
          <button class="hero-nav-btn hero-nav-prev" data-hero-prev aria-label="Previous slide">
            <i class="bi bi-chevron-left"></i>
          </button>
          <button class="hero-nav-btn hero-nav-next" data-hero-next aria-label="Next slide">
            <i class="bi bi-chevron-right"></i>
          </button>
          <div class="hero-controls" role="tablist" aria-label="Banner slides">
            ${activeBanners
              .map(
                (_, idx) =>
                  `<button class="hero-dot ${idx === safeSlide ? 'active' : ''}" data-hero-dot="${idx}" aria-label="Go to slide ${idx + 1}"></button>`
              )
              .join('')}
          </div>
          <div class="hero-counter">${String(safeSlide + 1).padStart(2, '0')} / ${String(activeBanners.length).padStart(2, '0')}</div>`
            : ''
        }
      </header>
    </section>`
    : '';

  const categoryNames = ['All', ...new Set(categories.map((c) => c.id))];

  return `
    <!-- Cocoa-Brown Editorial Announcement Bar -->
    <div class="band-primary text-center utility-text py-2 px-3">
      ${esc(settings.announcement)}
    </div>

    <!-- Clean White Navigation Band -->
    <nav class="navbar navbar-expand-lg sticky-top el-navbar py-3">
      <div class="container">
        <a class="navbar-brand headline-md text-decoration-none d-flex align-items-center gap-2" href="#home">
          <span class="text-primary-cocoa"><i class="bi bi-gem"></i></span>
          <span>${esc(settings.brandName)}</span>
        </a>

        <div class="d-flex align-items-center gap-3 order-lg-3 ms-auto">
          <button class="btn-tertiary-link text-decoration-none" data-theme-toggle title="Switch Light / Dark Mode" aria-label="Toggle theme">
            <i class="bi bi-circle-half"></i>
          </button>
          <a class="btn-tertiary-link text-decoration-none d-none d-sm-inline-flex align-items-center gap-1" href="#admin">
            <i class="bi bi-shield-lock"></i> Admin
          </a>
          <button class="btn btn-secondary-outline btn-sm" data-bs-toggle="offcanvas" data-bs-target="#cartDrawer">
            <i class="bi bi-bag"></i>
            <span>Bag (<span id="cartCountBadge">${cartCount}</span>)</span>
          </button>
          <button class="navbar-toggler border-0" data-bs-toggle="collapse" data-bs-target="#navMenu" aria-label="Menu">
            <span class="navbar-toggler-icon"></span>
          </button>
        </div>

        <div class="collapse navbar-collapse justify-content-center order-lg-2" id="navMenu">
          <ul class="navbar-nav gap-lg-3">
            <li class="nav-item"><a class="nav-link" href="#categories">Categories</a></li>
            <li class="nav-item"><a class="nav-link" href="#shop">Shop</a></li>
            <li class="nav-item"><a class="nav-link" href="#collections">Bridal &amp; Festive</a></li>
            <li class="nav-item"><a class="nav-link" href="#about">Heritage</a></li>
            <li class="nav-item"><a class="nav-link" href="#reviews">Reviews</a></li>
            <li class="nav-item"><a class="nav-link" href="#contact">Contact</a></li>
            <li class="nav-item d-sm-none"><a class="nav-link text-primary-cocoa" href="#admin">Admin Portal</a></li>
          </ul>
        </div>
      </div>
    </nav>

    <!-- Full-Width 3-Slide Hero Banner Carousel (500ms transition) -->
    ${heroHtml}

    <!-- Quiet Promise Band -->
    <section class="border-bottom py-4">
      <div class="container">
        <div class="row row-cols-2 row-cols-md-4 text-center g-3">
          <div class="col"><span class="headline-sm">Waterproof Shine</span></div>
          <div class="col"><span class="headline-sm">Anti-Tarnish Finish</span></div>
          <div class="col"><span class="headline-sm">Hypoallergenic Safe</span></div>
          <div class="col"><span class="headline-sm">6-Month Warranty</span></div>
        </div>
      </div>
    </section>

    <!-- Shop by Category -->
    <section id="categories" class="container section-airy">
      <div class="text-center mb-5">
        <div class="overline-text mb-1">Curated Silhouettes</div>
        <h2 class="headline-lg mb-2">Shop by Category</h2>
        <p class="body-md text-muted-token mb-0">Explore handcrafted bridal, festive, and everyday heritage silhouettes</p>
      </div>
      <div class="row row-cols-2 row-cols-md-4 row-cols-lg-7 g-3 justify-content-center">
        ${categories
          .map(
            (c) => `
          <div class="col">
            <div class="cat-card h-100 ${filterCat === c.id ? 'active' : ''}" data-cat="${esc(c.id)}" role="button" tabindex="0">
              <div class="media-frame mb-2" style="aspect-ratio: 1/1;">
                <img src="${esc(c.image)}" alt="${esc(c.label)}" loading="lazy">
              </div>
              <div class="text-center label-md">
                ${esc(c.label)}
              </div>
            </div>
          </div>`
          )
          .join('')}
      </div>
    </section>

    <!-- Product Catalog -->
    <section id="shop" class="section-airy section-bordered">
      <div class="container">
        <div class="row align-items-end g-3 mb-4">
          <div class="col-lg-5">
            <div class="overline-text mb-1">Signature Collection</div>
            <h2 class="headline-lg mb-0">Our Jewellery</h2>
          </div>
          <div class="col-lg-7">
            <div class="row g-2 justify-content-lg-end">
              <div class="col-sm-5">
                <div class="input-group">
                  <span class="input-group-text"><i class="bi bi-search"></i></span>
                  <input type="search" id="shopSearch" class="form-control" placeholder="Search mangalsutra, kundan..." value="${esc(searchQuery)}">
                </div>
              </div>
              <div class="col-6 col-sm-4">
                <select id="shopFilter" class="form-select" aria-label="Filter by category">
                  ${categoryNames
                    .map((c) => `<option value="${esc(c)}" ${c === filterCat ? 'selected' : ''}>${esc(c === 'All' ? 'All Categories' : c)}</option>`)
                    .join('')}
                </select>
              </div>
              <div class="col-6 col-sm-3">
                <select id="shopSort" class="form-select" aria-label="Sort products">
                  <option value="featured" ${sortBy === 'featured' ? 'selected' : ''}>Featured</option>
                  <option value="price-asc" ${sortBy === 'price-asc' ? 'selected' : ''}>Price: Low–High</option>
                  <option value="price-desc" ${sortBy === 'price-desc' ? 'selected' : ''}>Price: High–Low</option>
                  <option value="name" ${sortBy === 'name' ? 'selected' : ''}>Name A–Z</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <!-- Subtle Pill Category Filter Chips -->
        <div class="d-flex flex-wrap gap-2 mb-4">
          ${categoryNames
            .map(
              (c) =>
                `<button class="el-chip ${filterCat === c ? 'active' : ''}" data-cat-chip="${esc(c)}">${esc(c === 'All' ? 'All Pieces' : c)}</button>`
            )
            .join('')}
        </div>

        <div class="row g-4" id="productGrid">
          ${
            filtered.length
              ? filtered.map((p) => renderProductCard(p)).join('')
              : `<div class="col-12 text-center py-5">
                   <p class="body-lg text-muted-token mb-3">No jewellery pieces match your current filter.</p>
                   <button class="btn btn-primary-action" data-reset-filter>Show All Jewellery</button>
                 </div>`
          }
        </div>
      </div>
    </section>

    <!-- Bridal & Festive Editorial Feature -->
    <section id="collections" class="container section-airy">
      <div class="row g-4">
        <div class="col-md-6">
          <div class="card collection-card h-100">
            <div class="media-frame mb-3" style="aspect-ratio: 16/10;">
              <img src="images/banner-1.webp" alt="Bridal Trousseau Collection" loading="lazy">
            </div>
            <div class="overline-text mb-1">Wedding Trousseau</div>
            <h3 class="headline-md mb-2">Bridal Kundan &amp; Chokers</h3>
            <p class="body-md text-muted-token mb-3">Regal neckpieces, maang tikkas, and bridal bangle stacks crafted for haldi, sangeet, and pheras.</p>
            <div class="mt-auto">
              <button class="btn btn-secondary-outline" data-cat="Bridal Sets">Explore Bridal Sets</button>
            </div>
          </div>
        </div>
        <div class="col-md-6">
          <div class="card collection-card h-100">
            <div class="media-frame mb-3" style="aspect-ratio: 16/10;">
              <img src="images/banner-3.webp" alt="Festive Velvet Gift Hampers" loading="lazy">
            </div>
            <div class="overline-text mb-1">Auspicious Gifting</div>
            <h3 class="headline-md mb-2">Shagun Velvet Gift Sets</h3>
            <p class="body-md text-muted-token mb-3">Thoughtfully curated hampers in deep velvet boxes — ideal for weddings, anniversaries, and festivals.</p>
            <div class="mt-auto">
              <button class="btn btn-secondary-outline" data-cat="Gift Sets">View Gift Sets</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Brand Heritage -->
    <section id="about" class="section-airy section-bordered">
      <div class="container">
        <div class="row g-5 align-items-center">
          <div class="col-lg-6">
            <div class="media-frame" style="aspect-ratio: 4/3; border: 1px solid var(--el-border);">
              <img src="images/banner-2.webp" alt="${esc(settings.aboutTitle)}" loading="lazy">
            </div>
          </div>
          <div class="col-lg-6">
            <div class="overline-text mb-2">Our Heritage</div>
            <h2 class="headline-lg mb-3">${esc(settings.aboutTitle)}</h2>
            <p class="body-lg mb-3">${esc(settings.aboutLead)}</p>
            <p class="body-md text-muted-token mb-4">${esc(settings.aboutStory)}</p>
            <div class="row g-3 border-top pt-4">
              <div class="col-4">
                <div class="headline-md text-primary-cocoa">100%</div>
                <div class="body-sm text-muted-token">Nickel-Free Safe</div>
              </div>
              <div class="col-4">
                <div class="headline-md text-primary-cocoa">4–5 Days</div>
                <div class="body-sm text-muted-token">Pan-India Delivery</div>
              </div>
              <div class="col-4">
                <div class="headline-md text-primary-cocoa">6 Months</div>
                <div class="body-sm text-muted-token">Polish Warranty</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Customer Reviews -->
    <section id="reviews" class="container section-airy">
      <div class="text-center mb-5">
        <div class="overline-text mb-1">Client Love</div>
        <h2 class="headline-lg mb-2">Worn &amp; Cherished</h2>
        <p class="body-md text-muted-token mb-0">Stories from brides and everyday patrons across India</p>
      </div>
      <div class="row g-4">
        ${state.reviews
          .map(
            (r) => `
          <div class="col-md-4">
            <div class="card h-100 text-center">
              <div class="mx-auto mb-3 rounded-circle overflow-hidden border" style="width: 76px; height: 76px;">
                <img src="${esc(r.image)}" alt="${esc(r.name)}" loading="lazy" decoding="async" style="width:100%;height:100%;object-fit:cover;">
              </div>
              <div class="text-primary-cocoa mb-2 body-sm">
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
              </div>
              <p class="body-md fst-italic mb-3">“${esc(r.quote)}”</p>
              <div class="mt-auto">
                <div class="label-lg">${esc(r.name)}</div>
                <div class="body-sm text-muted-token">${esc(r.badge)}</div>
              </div>
            </div>
          </div>`
          )
          .join('')}
      </div>
    </section>

    <!-- FAQ -->
    <section class="section-airy section-bordered">
      <div class="container" style="max-width: 760px;">
        <div class="text-center mb-5">
          <div class="overline-text mb-1">Assistance</div>
          <h2 class="headline-lg">Good to Know</h2>
        </div>
        <div class="accordion" id="faqAccordion">
          ${state.faqs
            .map(
              (item, idx) => `
            <div class="accordion-item">
              <h3 class="accordion-header">
                <button class="accordion-button ${idx === 0 ? '' : 'collapsed'}" type="button" data-bs-toggle="collapse" data-bs-target="#faq${idx}">
                  ${esc(item.q)}
                </button>
              </h3>
              <div id="faq${idx}" class="accordion-collapse collapse ${idx === 0 ? 'show' : ''}" data-bs-parent="#faqAccordion">
                <div class="accordion-body body-md text-muted-token">${esc(item.a)}</div>
              </div>
            </div>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- Cocoa Footer -->
    <footer id="contact" class="band-primary section-airy">
      <div class="container">
        <div class="row g-4">
          <div class="col-lg-4">
            <h3 class="headline-md text-white d-flex align-items-center gap-2 mb-2"><i class="bi bi-gem"></i> ${esc(settings.brandName)}</h3>
            <p class="body-md text-white-50 mb-2">Traditional Indian &amp; Bridal Jewellery — timeless heritage craft for weddings and daily rituals.</p>
            <p class="body-sm text-white-50 mb-0"><i class="bi bi-clock me-1"></i> ${esc(settings.hours)}</p>
          </div>
          <div class="col-lg-4">
            <h4 class="headline-sm text-white mb-2">Concierge &amp; Orders</h4>
            <p class="body-md text-white-50 mb-3">
              <i class="bi bi-telephone me-2"></i>${esc(settings.phone)}<br>
              <i class="bi bi-envelope me-2"></i>${esc(settings.email)}
            </p>
            <a class="btn btn-primary-action btn-sm" href="https://wa.me/${esc(settings.whatsappNumber)}" target="_blank" rel="noopener">
              <i class="bi bi-whatsapp"></i> Chat on WhatsApp
            </a>
          </div>
          <div class="col-lg-4">
            <h4 class="headline-sm text-white mb-2">Private Trunk Invites</h4>
            <p class="body-sm text-white-50 mb-2">Receive festive previews &amp; bridal catalogue alerts.</p>
            <form id="newsletterForm" class="d-flex gap-2" onsubmit="return false">
              <input type="email" name="email" class="form-control" placeholder="Your email address" required>
              <button class="btn btn-primary-action flex-shrink-0" data-newsletter-sub>Join</button>
            </form>
            <div class="mt-4 pt-3 border-top border-white border-opacity-10 d-flex justify-content-between align-items-center">
              <span class="body-sm text-white-50">© ${new Date().getFullYear()} ${esc(settings.brandName)}</span>
              <a class="body-sm text-white text-decoration-underline" href="#admin">Client Admin Panel</a>
            </div>
          </div>
        </div>
      </div>
    </footer>

    <!-- Compact Floating Concierge Support Button -->
    <a class="floating-concierge" href="https://wa.me/${esc(settings.whatsappNumber)}" target="_blank" rel="noopener" aria-label="Chat with Jewellery Concierge">
      <i class="bi bi-whatsapp"></i>
      <span>Concierge</span>
    </a>
  `;
}

export function renderProductCard(p) {
  const soldOut = Number(p.stock) <= 0;
  const tagClass = soldOut ? 'el-chip-error' : '';
  const tagText = soldOut ? 'Sold Out' : p.tag || (p.stock <= 4 ? `Only ${p.stock} left` : '');

  return `
    <div class="col-6 col-md-4 col-lg-3">
      <div class="product-card h-100 d-flex flex-column">
        <div class="media-frame mb-3" style="aspect-ratio: 3/4;">
          ${tagText ? `<span class="el-chip product-tag ${tagClass}">${esc(tagText)}</span>` : ''}
          <img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy">
        </div>
        <div class="d-flex flex-column flex-grow-1">
          <div class="body-sm text-muted-token mb-1">${esc(p.category)}</div>
          <h3 class="headline-sm mb-1">${esc(p.name)}</h3>
          <div class="body-md mb-3">
            <span>${rs(p.price)}</span>
            ${p.mrp && p.mrp > p.price ? `<span class="body-sm text-decoration-line-through text-muted-token ms-1">${rs(p.mrp)}</span>` : ''}
          </div>
          <div class="mt-auto d-flex flex-wrap gap-2 align-items-center">
            <button class="btn btn-primary-action btn-sm flex-grow-1" data-add-cart="${p.id}" ${soldOut ? 'disabled' : ''}>
              ${soldOut ? 'Sold Out' : 'Add to Bag'}
            </button>
            <button class="btn btn-secondary-outline btn-sm" data-view-product="${p.id}">Details</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function renderCartDrawer(state) {
  const items = state.products.filter((p) => state.cart[p.id] > 0);
  if (!items.length) {
    return `
      <div class="text-center py-5">
        <i class="bi bi-bag display-4 text-muted-token"></i>
        <p class="body-md text-muted-token mt-3">Your jewellery bag is currently empty.</p>
        <button class="btn btn-primary-action btn-sm" data-bs-dismiss="offcanvas">Explore Collection</button>
      </div>`;
  }

  const total = items.reduce((sum, p) => sum + p.price * state.cart[p.id], 0);
  return `
    <div class="d-flex flex-column gap-3 mb-4">
      ${items
        .map(
          (p) => `
        <div class="d-flex gap-3 align-items-center border-bottom pb-3">
          <img src="${esc(p.image)}" alt="${esc(p.name)}" class="admin-thumb flex-shrink-0">
          <div class="flex-grow-1 min-width-0">
            <div class="label-lg text-truncate">${esc(p.name)}</div>
            <div class="body-sm text-muted-token">${rs(p.price)} × ${state.cart[p.id]}</div>
          </div>
          <div class="d-flex align-items-center gap-1">
            <button class="btn btn-secondary-outline btn-sm px-2" data-add-cart="${p.id}" data-delta="-1" aria-label="Decrease">−</button>
            <span class="px-2 label-md">${state.cart[p.id]}</span>
            <button class="btn btn-secondary-outline btn-sm px-2" data-add-cart="${p.id}" data-delta="1" aria-label="Increase">+</button>
          </div>
        </div>`
        )
        .join('')}
    </div>
    <div class="d-flex justify-content-between align-items-center py-2 border-top border-bottom mb-3">
      <span class="label-lg">Estimated Total</span>
      <span class="headline-md">${rs(total)}</span>
    </div>
    <form id="checkoutForm" onsubmit="return false">
      <div class="mb-2">
        <label class="label-md mb-1">Full Name</label>
        <input class="form-control" name="name" required placeholder="e.g. Ananya Sharma">
      </div>
      <div class="mb-2">
        <label class="label-md mb-1">Mobile Number</label>
        <input class="form-control" name="phone" type="tel" required placeholder="10-digit mobile number">
      </div>
      <div class="mb-2">
        <label class="label-md mb-1">Delivery Address &amp; PIN Code</label>
        <textarea class="form-control" name="address" rows="2" required placeholder="House/Street, City, State - PIN"></textarea>
      </div>
      <div class="mb-3">
        <label class="label-md mb-1">Payment Mode</label>
        <select class="form-select" name="pay">
          <option value="UPI">UPI (GPay / PhonePe / Paytm)</option>
          <option value="Card or net banking">Card or Net Banking</option>
          <option value="Bank transfer">Direct Bank Transfer</option>
          <option value="Cash on Delivery">Cash on Delivery</option>
        </select>
      </div>
      <button class="btn btn-primary-action w-100" data-place-order>Confirm Order (${rs(total)})</button>
    </form>
  `;
}
