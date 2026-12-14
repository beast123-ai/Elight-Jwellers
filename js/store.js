// Elight Jewellers — Storefront Rendering & Helpers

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

  // Filter & sort products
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
    <header id="home" class="hero-carousel" style="--el-hero-transition: ${Number(settings.heroTransitionMs) || 500}ms">
      ${activeBanners
        .map(
          (b, idx) => `
        <div class="hero-slide ${idx === safeSlide ? 'active' : ''}" data-slide="${idx}" aria-hidden="${idx !== safeSlide}">
          <img src="${esc(b.image)}" alt="${esc(b.title)}">
          <div class="hero-overlay">
            <div class="container">
              <div class="col-lg-8">
                ${b.kicker ? `<span class="hero-kicker">${esc(b.kicker)}</span>` : ''}
                <h1 class="display-3 text-white mb-3">${esc(b.title)}</h1>
                <p class="lead text-white-50 mb-4" style="max-width: 560px;">${esc(b.subtitle)}</p>
                <div class="d-flex flex-wrap gap-3">
                  <button class="btn btn-gold" data-cat="${esc(b.targetCategory || 'All')}">${esc(b.ctaText || 'Shop Collection')}</button>
                  <a class="btn btn-line text-white border-white" href="#shop">Browse All</a>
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
    </header>`
    : '';

  const categoryNames = ['All', ...new Set(categories.map((c) => c.id))];

  return `
    <!-- Announcement Strip -->
    <div class="band text-center small py-2 px-3" style="letter-spacing: 0.04em;">
      ${esc(settings.announcement)}
    </div>

    <!-- Sticky Luxury Navbar -->
    <nav class="navbar navbar-expand-lg sticky-top el-navbar py-2">
      <div class="container">
        <a class="navbar-brand serif fs-3 d-flex align-items-center gap-2" href="#home">
          <span class="text-gold"><i class="bi bi-gem"></i></span>
          <span>${esc(settings.brandName)}</span>
        </a>

        <div class="d-flex align-items-center gap-2 order-lg-3 ms-auto">
          <button class="btn btn-line btn-sm" data-theme-toggle title="Toggle Light / Dark theme" aria-label="Toggle theme">
            <i class="bi bi-circle-half"></i>
          </button>
          <a class="btn btn-line btn-sm d-none d-sm-inline-flex align-items-center gap-1" href="#admin">
            <i class="bi bi-shield-lock"></i> Admin
          </a>
          <button class="btn btn-gold btn-sm d-inline-flex align-items-center gap-2" data-bs-toggle="offcanvas" data-bs-target="#cartDrawer">
            <i class="bi bi-bag"></i>
            <span>Cart (<span id="cartCountBadge">${cartCount}</span>)</span>
          </button>
          <button class="navbar-toggler border-0" data-bs-toggle="collapse" data-bs-target="#navMenu" aria-label="Menu">
            <span class="navbar-toggler-icon"></span>
          </button>
        </div>

        <div class="collapse navbar-collapse justify-content-center order-lg-2" id="navMenu">
          <ul class="navbar-nav gap-lg-2">
            <li class="nav-item"><a class="nav-link" href="#categories">Categories</a></li>
            <li class="nav-item"><a class="nav-link" href="#shop">Shop</a></li>
            <li class="nav-item"><a class="nav-link" href="#collections">Bridal & Festive</a></li>
            <li class="nav-item"><a class="nav-link" href="#about">Heritage</a></li>
            <li class="nav-item"><a class="nav-link" href="#reviews">Reviews</a></li>
            <li class="nav-item"><a class="nav-link" href="#contact">Contact</a></li>
            <li class="nav-item d-sm-none"><a class="nav-link text-gold" href="#admin">Admin Portal</a></li>
          </ul>
        </div>
      </div>
    </nav>

    <!-- 3-Slide Hero Banner Carousel (500ms transition) -->
    ${heroHtml}

    <!-- Trust Highlights -->
    <div class="soft border-bottom py-3">
      <div class="container">
        <div class="row row-cols-2 row-cols-md-4 text-center g-3">
          <div class="col"><i class="bi bi-droplet-half text-gold me-2"></i><span class="serif fs-5">Waterproof Shine</span></div>
          <div class="col"><i class="bi bi-stars text-gold me-2"></i><span class="serif fs-5">Anti-Tarnish Finish</span></div>
          <div class="col"><i class="bi bi-heart-pulse text-gold me-2"></i><span class="serif fs-5">Skin Friendly</span></div>
          <div class="col"><i class="bi bi-patch-check text-gold me-2"></i><span class="serif fs-5">6 Month Warranty</span></div>
        </div>
      </div>
    </div>

    <!-- Shop by Category -->
    <section id="categories" class="container py-5">
      <div class="text-center mb-4">
        <div class="small text-uppercase text-gold mb-1" style="letter-spacing:0.2em;">Curated Silhouettes</div>
        <h2 class="display-6">Shop by Category</h2>
        <p class="opacity-75 mb-0">Tap any category to explore bridal, festive, and daily heritage pieces</p>
      </div>
      <div class="row row-cols-2 row-cols-md-4 row-cols-lg-7 g-3 justify-content-center">
        ${categories
          .map(
            (c) => `
          <div class="col">
            <div class="cat-card h-100 ${filterCat === c.id ? 'active' : ''}" data-cat="${esc(c.id)}" role="button" tabindex="0">
              <div class="media-frame" style="aspect-ratio: 1/1;">
                <img src="${esc(c.image)}" alt="${esc(c.label)}" loading="lazy">
              </div>
              <div class="p-2 text-center small fw-medium text-uppercase" style="letter-spacing:0.06em;">
                ${esc(c.label)}
              </div>
            </div>
          </div>`
          )
          .join('')}
      </div>
    </section>

    <!-- Product Catalog -->
    <section id="shop" class="soft py-5 border-top border-bottom">
      <div class="container">
        <div class="row align-items-end g-3 mb-4">
          <div class="col-lg-5">
            <div class="small text-uppercase text-gold mb-1" style="letter-spacing:0.2em;">Signature Collection</div>
            <h2 class="display-6 mb-0">Our Jewellery</h2>
          </div>
          <div class="col-lg-7">
            <div class="row g-2 justify-content-lg-end">
              <div class="col-sm-5">
                <div class="input-group">
                  <span class="input-group-text bg-transparent"><i class="bi bi-search"></i></span>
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

        <div class="row g-4" id="productGrid">
          ${
            filtered.length
              ? filtered.map((p) => renderProductCard(p)).join('')
              : `<div class="col-12 text-center py-5">
                   <p class="lead opacity-75 mb-3">No jewellery pieces match your current filter.</p>
                   <button class="btn btn-gold" data-reset-filter>Show All Jewellery</button>
                 </div>`
          }
        </div>
      </div>
    </section>

    <!-- Bridal & Festive Dual Feature -->
    <section id="collections" class="band py-5">
      <div class="container py-2">
        <div class="row g-4">
          <div class="col-md-6">
            <div class="collection-card h-100">
              <div class="media-frame mb-3" style="aspect-ratio: 16/10;">
                <img src="images/banner-1.jpg" alt="Bridal Trousseau Collection" loading="lazy">
              </div>
              <div class="small text-uppercase text-gold mb-1" style="letter-spacing:0.18em;">Wedding Trousseau</div>
              <h3 class="h2 text-white">Bridal Kundan & Chokers</h3>
              <p class="text-white-50">Regal neckpieces, maang tikkas, and bridal bangle stacks crafted for haldi, sangeet, and pheras.</p>
              <button class="btn btn-gold" data-cat="Bridal Sets">Explore Bridal Sets</button>
            </div>
          </div>
          <div class="col-md-6">
            <div class="collection-card h-100">
              <div class="media-frame mb-3" style="aspect-ratio: 16/10;">
                <img src="images/banner-3.jpg" alt="Festive Velvet Gift Hampers" loading="lazy">
              </div>
              <div class="small text-uppercase text-gold mb-1" style="letter-spacing:0.18em;">Auspicious Gifting</div>
              <h3 class="h2 text-white">Shagun Velvet Gift Sets</h3>
              <p class="text-white-50">Thoughtfully curated hampers in espresso velvet boxes — ideal for weddings, anniversaries, and festivals.</p>
              <button class="btn btn-gold" data-cat="Gift Sets">View Gift Sets</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Brand Heritage -->
    <section id="about" class="container py-5">
      <div class="row g-5 align-items-center">
        <div class="col-lg-6">
          <div class="media-frame" style="aspect-ratio: 4/3;">
            <img src="images/banner-2.jpg" alt="${esc(settings.aboutTitle)}" loading="lazy">
          </div>
        </div>
        <div class="col-lg-6">
          <div class="small text-uppercase text-gold mb-2" style="letter-spacing:0.2em;">Our Heritage</div>
          <h2 class="display-6 mb-3">${esc(settings.aboutTitle)}</h2>
          <p class="lead">${esc(settings.aboutLead)}</p>
          <p class="opacity-75 mb-4">${esc(settings.aboutStory)}</p>
          <div class="row g-3 border-top pt-3">
            <div class="col-4">
              <div class="serif fs-3 text-gold">100%</div>
              <div class="small opacity-75">Nickel-Free Safe</div>
            </div>
            <div class="col-4">
              <div class="serif fs-3 text-gold">4–5 Days</div>
              <div class="small opacity-75">Pan-India Delivery</div>
            </div>
            <div class="col-4">
              <div class="serif fs-3 text-gold">6 Months</div>
              <div class="small opacity-75">Polish Warranty</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Customer Reviews -->
    <section id="reviews" class="soft py-5 border-top">
      <div class="container">
        <div class="text-center mb-4">
          <div class="small text-uppercase text-gold mb-1" style="letter-spacing:0.2em;">Client Love</div>
          <h2 class="display-6">Worn & Cherished</h2>
          <p class="opacity-75 mb-0">Stories from brides and everyday patrons across India</p>
        </div>
        <div class="row g-4">
          ${state.reviews
            .map(
              (r) => `
            <div class="col-md-4">
              <div class="card h-100 p-4 text-center">
                <div class="mx-auto mb-3 rounded-circle overflow-hidden border" style="width: 82px; height: 82px;">
                  <img src="${esc(r.image)}" alt="${esc(r.name)}" style="width:100%;height:100%;object-fit:cover;">
                </div>
                <div class="text-gold mb-2">
                  <i class="bi bi-star-fill"></i>
                  <i class="bi bi-star-fill"></i>
                  <i class="bi bi-star-fill"></i>
                  <i class="bi bi-star-fill"></i>
                  <i class="bi bi-star-fill"></i>
                </div>
                <p class="fst-italic opacity-85 mb-3">“${esc(r.quote)}”</p>
                <div class="mt-auto">
                  <div class="fw-semibold">${esc(r.name)}</div>
                  <div class="small opacity-75">${esc(r.badge)}</div>
                </div>
              </div>
            </div>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="container py-5" style="max-width: 780px;">
      <div class="text-center mb-4">
        <div class="small text-uppercase text-gold mb-1" style="letter-spacing:0.2em;">Assistance</div>
        <h2 class="display-6">Good to Know</h2>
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
              <div class="accordion-body opacity-85">${esc(item.a)}</div>
            </div>
          </div>`
          )
          .join('')}
      </div>
    </section>

    <!-- Footer -->
    <footer id="contact" class="band py-5">
      <div class="container">
        <div class="row g-4">
          <div class="col-lg-4">
            <h3 class="text-white d-flex align-items-center gap-2"><i class="bi bi-gem text-gold"></i> ${esc(settings.brandName)}</h3>
            <p class="text-white-50 mb-2">Traditional Indian & Bridal Jewellery — timeless heritage craft for weddings and daily rituals.</p>
            <p class="small text-white-50 mb-0"><i class="bi bi-clock me-1 text-gold"></i> ${esc(settings.hours)}</p>
          </div>
          <div class="col-lg-4">
            <h4 class="h5 text-white">Concierge & Orders</h4>
            <p class="text-white-50 mb-3">
              <i class="bi bi-telephone me-2 text-gold"></i>${esc(settings.phone)}<br>
              <i class="bi bi-envelope me-2 text-gold"></i>${esc(settings.email)}
            </p>
            <a class="btn btn-gold btn-sm" href="https://wa.me/${esc(settings.whatsappNumber)}" target="_blank" rel="noopener">
              <i class="bi bi-whatsapp me-1"></i> Chat on WhatsApp
            </a>
          </div>
          <div class="col-lg-4">
            <h4 class="h5 text-white">Private Trunk Invites</h4>
            <p class="small text-white-50">Receive festive previews & bridal catalogue alerts.</p>
            <form id="newsletterForm" class="d-flex gap-2" onsubmit="return false">
              <input type="email" name="email" class="form-control" placeholder="Your email address" required>
              <button class="btn btn-gold flex-shrink-0" data-newsletter-sub>Join</button>
            </form>
            <div class="mt-3 pt-2 border-top border-white border-opacity-10 d-flex justify-content-between align-items-center">
              <span class="small text-white-50">© ${new Date().getFullYear()} ${esc(settings.brandName)}</span>
              <a class="small text-gold text-decoration-none" href="#admin"><i class="bi bi-shield-lock me-1"></i>Client Admin Panel</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  `;
}

export function renderProductCard(p) {
  const soldOut = Number(p.stock) <= 0;
  const tagClass = soldOut ? 'sold-out' : p.tag === 'Bridal Pick' ? 'gold-tag' : '';
  const tagText = soldOut ? 'Sold Out' : p.tag || (p.stock <= 4 ? `Only ${p.stock} left` : '');

  return `
    <div class="col-6 col-md-4 col-lg-3">
      <div class="card h-100 border-0 bg-transparent product-card">
        <div class="media-frame" style="aspect-ratio: 3/4;">
          ${tagText ? `<span class="product-tag ${tagClass}">${esc(tagText)}</span>` : ''}
          <img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy">
          <div class="quick-actions-bar d-none d-md-flex gap-2">
            <button class="btn btn-light btn-sm flex-fill" data-view-product="${p.id}">Quick View</button>
          </div>
        </div>
        <div class="card-body px-1 pt-3 pb-2 text-center d-flex flex-column">
          <div class="small text-uppercase opacity-75" style="font-size:11px;letter-spacing:0.1em;">${esc(p.category)}</div>
          <h3 class="h5 mt-1 mb-1">${esc(p.name)}</h3>
          <div class="mb-3">
            <span class="fw-semibold">${rs(p.price)}</span>
            ${p.mrp && p.mrp > p.price ? `<span class="small text-decoration-line-through opacity-50 ms-1">${rs(p.mrp)}</span>` : ''}
          </div>
          <div class="mt-auto d-flex gap-2 justify-content-center">
            <button class="btn btn-line btn-sm" data-view-product="${p.id}">Details</button>
            <button class="btn btn-gold btn-sm" data-add-cart="${p.id}" ${soldOut ? 'disabled' : ''}>
              ${soldOut ? 'Sold Out' : 'Add to Cart'}
            </button>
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
        <i class="bi bi-bag display-4 opacity-25"></i>
        <p class="mt-3 opacity-75">Your jewellery bag is currently empty.</p>
        <button class="btn btn-gold btn-sm" data-bs-dismiss="offcanvas">Explore Collection</button>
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
            <div class="fw-medium text-truncate">${esc(p.name)}</div>
            <div class="small opacity-75">${rs(p.price)} × ${state.cart[p.id]}</div>
          </div>
          <div class="d-flex align-items-center gap-1">
            <button class="btn btn-line btn-sm px-2" data-add-cart="${p.id}" data-delta="-1" aria-label="Decrease">−</button>
            <span class="px-2 small fw-semibold">${state.cart[p.id]}</span>
            <button class="btn btn-line btn-sm px-2" data-add-cart="${p.id}" data-delta="1" aria-label="Increase">+</button>
          </div>
        </div>`
        )
        .join('')}
    </div>
    <div class="d-flex justify-content-between align-items-center py-2 border-top border-bottom mb-3">
      <span class="text-uppercase small fw-semibold">Estimated Total</span>
      <span class="serif fs-3">${rs(total)}</span>
    </div>
    <form id="checkoutForm" onsubmit="return false">
      <div class="mb-2">
        <label class="form-label small mb-1">Full Name</label>
        <input class="form-control" name="name" required placeholder="e.g. Ananya Sharma">
      </div>
      <div class="mb-2">
        <label class="form-label small mb-1">Mobile Number</label>
        <input class="form-control" name="phone" type="tel" required placeholder="10-digit mobile number">
      </div>
      <div class="mb-2">
        <label class="form-label small mb-1">Delivery Address & PIN Code</label>
        <textarea class="form-control" name="address" rows="2" required placeholder="House/Street, City, State - PIN"></textarea>
      </div>
      <div class="mb-3">
        <label class="form-label small mb-1">Payment Mode</label>
        <select class="form-select" name="pay">
          <option value="UPI">UPI (GPay / PhonePe / Paytm)</option>
          <option value="Card or net banking">Card or Net Banking</option>
          <option value="Bank transfer">Direct Bank Transfer</option>
          <option value="Cash on Delivery">Cash on Delivery</option>
        </select>
      </div>
      <button class="btn btn-gold w-100" data-place-order>Confirm Order (${rs(total)})</button>
    </form>
  `;
}
