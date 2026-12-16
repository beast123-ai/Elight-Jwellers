// Elight Jewellers — Client Admin Portal UI/UX (Elegance Avenue Editorial System)
import { esc, rs } from './store.js';

export function renderAdmin(state) {
  if (!state.adminUnlocked) {
    return `
      <div class="pin-gate">
        <div class="pin-card text-center">
          <div class="text-primary-cocoa fs-2 mb-2"><i class="bi bi-gem"></i></div>
          <div class="overline-text mb-1">Client Portal</div>
          <h1 class="headline-lg mb-2">${esc(state.settings.brandName)} Admin</h1>
          <p class="body-md text-muted-token mb-4">Enter your 4-digit store PIN to manage products, hero banners, orders, and brand settings.</p>
          <form id="pinLoginForm" onsubmit="return false">
            <input type="password" inputmode="numeric" name="pin" maxlength="8" class="form-control text-center mb-3" placeholder="Enter PIN (Demo: ${esc(state.settings.adminPin)})" autofocus required>
            <button class="btn btn-primary-action w-100 mb-3" data-admin-unlock>Unlock Dashboard</button>
          </form>
          <a href="#home" class="btn-tertiary-link"><i class="bi bi-arrow-left me-1"></i> Return to Storefront</a>
        </div>
      </div>`;
  }

  const { adminTab, products, banners, orders, settings } = state;
  const totalRevenue = orders.filter((o) => o.status !== 'Cancelled').reduce((s, o) => s + Number(o.total || 0), 0);
  const pendingOrders = orders.filter((o) => o.status === 'Pending').length;
  const lowStockCount = products.filter((p) => Number(p.stock) <= 4).length;

  const navItems = [
    { id: 'overview', icon: 'bi-speedometer2', label: 'Overview' },
    { id: 'products', icon: 'bi-box-seam', label: `Products (${products.length})` },
    { id: 'banners', icon: 'bi-images', label: `Hero Banners (${banners.length})` },
    { id: 'orders', icon: 'bi-receipt', label: `Orders (${orders.length})` },
    { id: 'settings', icon: 'bi-sliders', label: 'Store Settings' }
  ];

  return `
    <div class="admin-shell">
      <aside class="admin-sidebar">
        <div class="p-4 border-bottom border-white border-opacity-10">
          <div class="d-flex align-items-center gap-2">
            <i class="bi bi-gem fs-4"></i>
            <div>
              <div class="headline-sm text-white lh-1">${esc(settings.brandName)}</div>
              <span class="body-sm text-white-50">Client Admin Portal</span>
            </div>
          </div>
        </div>
        <nav class="admin-nav-list flex-grow-1 py-2" aria-label="Admin sections">
          ${navItems
            .map(
              (n) => `
            <button class="admin-nav-btn ${adminTab === n.id ? 'active' : ''}" data-admin-tab="${n.id}">
              <i class="bi ${n.icon}"></i>
              <span>${n.label}</span>
            </button>`
            )
            .join('')}
        </nav>
        <div class="p-3 border-top border-white border-opacity-10 d-none d-lg-flex flex-column gap-2">
          <a href="#home" class="btn btn-primary-action btn-sm w-100"><i class="bi bi-shop"></i> View Live Store</a>
          <button class="btn btn-secondary-outline btn-sm w-100" data-admin-lock><i class="bi bi-lock"></i> Lock Portal</button>
        </div>
      </aside>

      <div class="admin-main">
        <header class="admin-topbar d-flex flex-wrap justify-content-between align-items-center gap-2">
          <div>
            <h1 class="headline-md mb-0 text-capitalize">${adminTab === 'banners' ? 'Hero Banner Carousel' : adminTab}</h1>
            <div class="body-sm text-muted-token">Manage catalogue, slider timing, customer orders &amp; store appearance</div>
          </div>
          <div class="d-flex align-items-center gap-2">
            <button class="btn btn-secondary-outline btn-sm" data-theme-toggle title="Toggle Light / Dark"><i class="bi bi-circle-half"></i></button>
            <a href="#home" class="btn btn-secondary-outline btn-sm d-lg-none">View Store</a>
            <button class="btn btn-primary-action btn-sm" data-new-product><i class="bi bi-plus-lg"></i> Add Product</button>
          </div>
        </header>

        <main class="p-3 p-md-4 flex-grow-1">
          ${renderAdminTab(state, { totalRevenue, pendingOrders, lowStockCount })}
        </main>
      </div>
    </div>
  `;
}

function renderAdminTab(state, metrics) {
  const { adminTab, products, banners, orders, settings, categories } = state;

  if (adminTab === 'overview') {
    const recentOrders = orders.slice(0, 5);
    const lowStockProducts = products.filter((p) => Number(p.stock) <= 4);
    const catTotals = categories.map((c) => ({
      label: c.label,
      count: products.filter((p) => p.category === c.id).length
    }));
    const maxCat = Math.max(1, ...catTotals.map((c) => c.count));

    return `
      <div class="row g-3 mb-4">
        <div class="col-6 col-xl-3">
          <div class="kpi-card">
            <div class="overline-text text-muted-token">Revenue (Active Orders)</div>
            <div class="headline-lg mt-1">${rs(metrics.totalRevenue)}</div>
            <div class="body-sm text-accent-green mt-1"><i class="bi bi-graph-up-arrow me-1"></i>${orders.length} total orders</div>
          </div>
        </div>
        <div class="col-6 col-xl-3">
          <div class="kpi-card">
            <div class="overline-text text-muted-token">Pending Dispatch</div>
            <div class="headline-lg mt-1">${metrics.pendingOrders}</div>
            <div class="body-sm text-muted-token mt-1">Needs packing &amp; tracking</div>
          </div>
        </div>
        <div class="col-6 col-xl-3">
          <div class="kpi-card">
            <div class="overline-text text-muted-token">Live Catalogue</div>
            <div class="headline-lg mt-1">${products.length}</div>
            <div class="body-sm text-muted-token mt-1">${banners.filter((b) => b.active !== false).length} active hero banners</div>
          </div>
        </div>
        <div class="col-6 col-xl-3">
          <div class="kpi-card">
            <div class="overline-text text-muted-token">Low Stock Alerts</div>
            <div class="headline-lg mt-1 ${metrics.lowStockCount ? 'text-danger' : ''}">${metrics.lowStockCount}</div>
            <div class="body-sm text-muted-token mt-1">Items with ≤ 4 units left</div>
          </div>
        </div>
      </div>

      <div class="row g-4">
        <div class="col-lg-7">
          <div class="card h-100">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <h2 class="headline-sm mb-0">Recent Orders</h2>
              <button class="btn btn-secondary-outline btn-sm" data-admin-tab="orders">Manage All</button>
            </div>
            <div class="table-responsive">
              <table class="table align-middle mb-0">
                <thead><tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th><th></th></tr></thead>
                <tbody>
                  ${
                    recentOrders.length
                      ? recentOrders
                          .map(
                            (o) => `
                        <tr>
                          <td class="label-lg">#${o.id}</td>
                          <td>${esc(o.name)}<div class="body-sm text-muted-token">${esc(o.phone)}</div></td>
                          <td>${rs(o.total)}</td>
                          <td><span class="el-chip ${o.status === 'Cancelled' ? 'el-chip-error' : ''}">${esc(o.status)}</span></td>
                          <td class="text-end"><button class="btn btn-secondary-outline btn-sm" data-view-order="${o.id}">Details</button></td>
                        </tr>`
                          )
                          .join('')
                      : '<tr><td colspan="5" class="text-center text-muted-token py-4">No orders yet.</td></tr>'
                  }
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="col-lg-5 d-flex flex-column gap-4">
          <div class="card">
            <h2 class="headline-sm mb-3">Inventory by Category</h2>
            ${catTotals
              .map(
                (c) => `
              <div class="mb-2">
                <div class="d-flex justify-content-between body-sm mb-1">
                  <span>${esc(c.label)}</span>
                  <span class="label-md">${c.count}</span>
                </div>
                <div class="progress rounded-0" style="height: 6px; background-color: var(--el-tertiary);">
                  <div class="progress-bar" style="width: ${(c.count / maxCat) * 100}%; background-color: var(--el-primary);"></div>
                </div>
              </div>`
              )
              .join('')}
          </div>

          <div class="card">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <h2 class="headline-sm mb-0">Low Stock Watchlist</h2>
              <button class="btn btn-secondary-outline btn-sm" data-admin-tab="products">Restock</button>
            </div>
            ${
              lowStockProducts.length
                ? lowStockProducts
                    .map(
                      (p) => `
                  <div class="d-flex justify-content-between align-items-center py-2 border-bottom">
                    <div class="d-flex align-items-center gap-2">
                      <img src="${esc(p.image)}" class="admin-thumb" alt="${esc(p.name)}">
                      <div>
                        <div class="label-lg">${esc(p.name)}</div>
                        <div class="body-sm text-muted-token">${esc(p.category)}</div>
                      </div>
                    </div>
                    <span class="el-chip el-chip-error">${p.stock} left</span>
                  </div>`
                    )
                    .join('')
                : '<p class="body-sm text-muted-token mb-0">All products are comfortably stocked.</p>'
            }
          </div>
        </div>
      </div>
    `;
  }

  if (adminTab === 'products') {
    const pq = state.adminProductSearch.trim().toLowerCase();
    const filtered = products.filter(
      (p) =>
        !pq ||
        p.name.toLowerCase().includes(pq) ||
        p.category.toLowerCase().includes(pq) ||
        (p.sku && p.sku.toLowerCase().includes(pq))
    );
    const editingProd = products.find((p) => p.id === state.editingProductId) || null;

    return `
      <div class="row g-4">
        <div class="col-xl-8">
          <div class="card">
            <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
              <h2 class="headline-sm mb-0">Product Catalogue (${filtered.length})</h2>
              <div class="d-flex gap-2">
                <input type="search" id="adminProdSearch" class="form-control form-control-sm" placeholder="Search name, SKU, category..." value="${esc(state.adminProductSearch)}">
              </div>
            </div>
            <div class="table-responsive">
              <table class="table align-middle">
                <thead>
                  <tr><th>Photo</th><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th class="text-end">Actions</th></tr>
                </thead>
                <tbody>
                  ${
                    filtered.length
                      ? filtered
                          .map(
                            (p) => `
                        <tr>
                          <td>
                            <img src="${esc(p.image)}" alt="${esc(p.name)}" class="admin-thumb">
                          </td>
                          <td>
                            <div class="label-lg">${esc(p.name)}</div>
                            <div class="body-sm text-muted-token">${esc(p.sku || 'EL-' + p.id)} • ${p.weight}g ${p.tag ? `• ${esc(p.tag)}` : ''}</div>
                          </td>
                          <td class="body-md">${esc(p.category)}</td>
                          <td>
                            <div class="label-lg">${rs(p.price)}</div>
                            ${p.mrp > p.price ? `<div class="body-sm text-decoration-line-through text-muted-token">${rs(p.mrp)}</div>` : ''}
                          </td>
                          <td>
                            <div class="d-inline-flex align-items-center gap-1">
                              <button class="btn btn-secondary-outline btn-sm px-2 py-0" data-stock-step="${p.id}" data-step="-1">−</button>
                              <span class="el-chip ${p.stock <= 0 ? 'el-chip-error' : ''}">${p.stock}</span>
                              <button class="btn btn-secondary-outline btn-sm px-2 py-0" data-stock-step="${p.id}" data-step="1">+</button>
                            </div>
                          </td>
                          <td class="text-end text-nowrap">
                            <button class="btn btn-secondary-outline btn-sm" data-edit-product="${p.id}">Edit</button>
                            <button class="btn btn-tertiary-link text-danger ms-2" data-del-product="${p.id}">Delete</button>
                          </td>
                        </tr>`
                          )
                          .join('')
                      : '<tr><td colspan="6" class="text-center py-4 text-muted-token">No matching products found.</td></tr>'
                  }
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="col-xl-4">
          <div class="card" id="productFormCard">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <h2 class="headline-sm mb-0">${editingProd ? 'Edit Jewellery Piece' : 'Add New Product'}</h2>
              ${editingProd ? `<button class="btn btn-secondary-outline btn-sm" data-new-product>Cancel</button>` : ''}
            </div>
            <form id="adminProductForm" onsubmit="return false">
              <div class="mb-3 text-center">
                <img id="prodPreviewImg" src="${esc(state.draftProdImage || editingProd?.image || 'images/prod-bridal-necklace.webp')}" alt="Preview" style="width:120px;height:150px;object-fit:cover;border:1px solid var(--el-border);border-radius:var(--rounded-md);">
                <div class="mt-2 d-flex justify-content-center gap-2">
                  <button type="button" class="btn btn-secondary-outline btn-sm" data-upload-target="product"><i class="bi bi-upload"></i> Upload Photo</button>
                </div>
              </div>
              <div class="mb-2">
                <label class="label-md mb-1">Product Name</label>
                <input class="form-control" name="name" value="${esc(editingProd?.name || '')}" required placeholder="e.g. Kundan Bridal Choker">
              </div>
              <div class="row g-2 mb-2">
                <div class="col-6">
                  <label class="label-md mb-1">Category</label>
                  <select class="form-select" name="category">
                    ${categories.map((c) => `<option value="${esc(c.id)}" ${editingProd?.category === c.id ? 'selected' : ''}>${esc(c.label)}</option>`).join('')}
                  </select>
                </div>
                <div class="col-6">
                  <label class="label-md mb-1">SKU Code</label>
                  <input class="form-control" name="sku" value="${esc(editingProd?.sku || '')}" placeholder="EL-BR-011">
                </div>
              </div>
              <div class="row g-2 mb-2">
                <div class="col-6">
                  <label class="label-md mb-1">Selling Price (₹)</label>
                  <input class="form-control" type="number" min="0" name="price" value="${editingProd?.price ?? ''}" required>
                </div>
                <div class="col-6">
                  <label class="label-md mb-1">MRP (₹)</label>
                  <input class="form-control" type="number" min="0" name="mrp" value="${editingProd?.mrp ?? ''}">
                </div>
              </div>
              <div class="row g-2 mb-2">
                <div class="col-6">
                  <label class="label-md mb-1">Weight (g)</label>
                  <input class="form-control" type="number" min="0" name="weight" value="${editingProd?.weight ?? 20}" required>
                </div>
                <div class="col-6">
                  <label class="label-md mb-1">Stock Qty</label>
                  <input class="form-control" type="number" min="0" name="stock" value="${editingProd?.stock ?? 10}" required>
                </div>
              </div>
              <div class="mb-2">
                <label class="label-md mb-1">Highlight Tag</label>
                <select class="form-select" name="tag">
                  ${['', 'Bridal Pick', 'Bestseller', 'Trending', 'Gift Ready', 'Limited'].map((t) => `<option value="${t}" ${editingProd?.tag === t ? 'selected' : ''}>${t || 'None'}</option>`).join('')}
                </select>
              </div>
              <div class="mb-2">
                <label class="label-md mb-1">Image Path or URL</label>
                <input class="form-control form-control-sm" name="image" id="prodImageInput" value="${esc(state.draftProdImage || editingProd?.image || 'images/prod-bridal-necklace.webp')}" required>
              </div>
              <div class="mb-3">
                <label class="label-md mb-1">Description</label>
                <textarea class="form-control" name="description" rows="2" placeholder="Craftsmanship, finish &amp; stone details...">${esc(editingProd?.description || '')}</textarea>
              </div>
              <button class="btn btn-primary-action w-100" data-save-product>${editingProd ? 'Update Jewellery Piece' : 'Save Jewellery Piece'}</button>
            </form>
          </div>
        </div>
      </div>
    `;
  }

  if (adminTab === 'banners') {
    const editingBanner = banners.find((b) => b.id === state.editingBannerId) || null;
    return `
      <div class="row g-4">
        <div class="col-xl-8">
          <div class="card mb-4">
            <h2 class="headline-sm mb-3">Carousel Timing &amp; Playback</h2>
            <form id="bannerTimingForm" class="row g-3 align-items-end" onsubmit="return false">
              <div class="col-sm-4">
                <label class="label-md mb-1">Transition Timeout (ms)</label>
                <input type="number" min="100" max="3000" step="50" class="form-control" name="heroTransitionMs" value="${settings.heroTransitionMs}">
              </div>
              <div class="col-sm-4">
                <label class="label-md mb-1">Slide Pause Interval (ms)</label>
                <input type="number" min="500" max="15000" step="250" class="form-control" name="heroIntervalMs" value="${settings.heroIntervalMs}">
              </div>
              <div class="col-sm-4 d-flex gap-2 align-items-center">
                <div class="form-check form-switch mb-2">
                  <input class="form-check-input" type="checkbox" id="heroAutoplaySwitch" name="heroAutoplay" ${settings.heroAutoplay ? 'checked' : ''}>
                  <label class="form-check-label label-md" for="heroAutoplaySwitch">Autoplay</label>
                </div>
                <button class="btn btn-primary-action btn-sm ms-auto" data-save-timing>Apply</button>
              </div>
            </form>
          </div>

          <div class="card">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <h2 class="headline-sm mb-0">Home Screen Banner Slides (${banners.length})</h2>
              <button class="btn btn-secondary-outline btn-sm" data-new-banner><i class="bi bi-plus-lg"></i> New Slide</button>
            </div>
            <div class="d-flex flex-column gap-3">
              ${banners
                .map(
                  (b, i) => `
                <div class="border rounded p-3 d-flex flex-wrap gap-3 align-items-center justify-content-between">
                  <div class="d-flex gap-3 align-items-center" style="min-width: 240px; flex: 1;">
                    <img src="${esc(b.image)}" alt="${esc(b.title)}" class="admin-banner-thumb flex-shrink-0">
                    <div>
                      <div class="overline-text">${esc(b.kicker || 'Slide ' + (i + 1))}</div>
                      <div class="label-lg">${esc(b.title)}</div>
                      <div class="body-sm text-muted-token text-truncate" style="max-width: 340px;">${esc(b.subtitle)}</div>
                    </div>
                  </div>
                  <div class="d-flex align-items-center gap-2">
                    <span class="el-chip">${b.active !== false ? 'Visible' : 'Hidden'}</span>
                    <button class="btn btn-secondary-outline btn-sm" data-toggle-banner="${b.id}">${b.active !== false ? 'Hide' : 'Show'}</button>
                    <button class="btn btn-secondary-outline btn-sm" data-edit-banner="${b.id}">Edit</button>
                    ${banners.length > 1 ? `<button class="btn btn-tertiary-link text-danger ms-1" data-del-banner="${b.id}">Delete</button>` : ''}
                  </div>
                </div>`
                )
                .join('')}
            </div>
          </div>
        </div>

        <div class="col-xl-4">
          <div class="card">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <h2 class="headline-sm mb-0">${editingBanner ? 'Edit Banner Slide' : 'Add Banner Slide'}</h2>
              ${editingBanner ? `<button class="btn btn-secondary-outline btn-sm" data-new-banner>Cancel</button>` : ''}
            </div>
            <form id="adminBannerForm" onsubmit="return false">
              <div class="mb-3 text-center">
                <img id="bannerPreviewImg" src="${esc(state.draftBannerImage || editingBanner?.image || 'images/banner-1.webp')}" alt="Banner preview" style="width:100%;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--el-border);border-radius:var(--rounded-md);">
                <button type="button" class="btn btn-secondary-outline btn-sm mt-2" data-upload-target="banner"><i class="bi bi-upload"></i> Upload Banner Image</button>
              </div>
              <div class="mb-2">
                <label class="label-md mb-1">Kicker Badge</label>
                <input class="form-control" name="kicker" value="${esc(editingBanner?.kicker || '')}" placeholder="e.g. Bridal Heritage 2026">
              </div>
              <div class="mb-2">
                <label class="label-md mb-1">Headline</label>
                <input class="form-control" name="title" value="${esc(editingBanner?.title || '')}" required placeholder="e.g. Royal Kundan &amp; Pearl Sets">
              </div>
              <div class="mb-2">
                <label class="label-md mb-1">Subtitle</label>
                <textarea class="form-control" name="subtitle" rows="2" required>${esc(editingBanner?.subtitle || '')}</textarea>
              </div>
              <div class="row g-2 mb-2">
                <div class="col-6">
                  <label class="label-md mb-1">Button Label</label>
                  <input class="form-control" name="ctaText" value="${esc(editingBanner?.ctaText || 'Shop Now')}" required>
                </div>
                <div class="col-6">
                  <label class="label-md mb-1">Target Category</label>
                  <select class="form-select" name="targetCategory">
                    <option value="All">All Jewellery</option>
                    ${categories.map((c) => `<option value="${esc(c.id)}" ${editingBanner?.targetCategory === c.id ? 'selected' : ''}>${esc(c.label)}</option>`).join('')}
                  </select>
                </div>
              </div>
              <div class="mb-3">
                <label class="label-md mb-1">Image Path or URL</label>
                <input class="form-control form-control-sm" name="image" id="bannerImageInput" value="${esc(state.draftBannerImage || editingBanner?.image || 'images/banner-1.webp')}" required>
              </div>
              <button class="btn btn-primary-action w-100" data-save-banner>${editingBanner ? 'Update Slide' : 'Add Banner Slide'}</button>
            </form>
          </div>
        </div>
      </div>
    `;
  }

  if (adminTab === 'orders') {
    const statusFilter = state.adminOrderFilter;
    const filteredOrders = orders.filter((o) => statusFilter === 'All' || o.status === statusFilter);
    return `
      <div class="card">
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <h2 class="headline-sm mb-0">Customer Orders (${filteredOrders.length})</h2>
          <div class="d-flex flex-wrap gap-2">
            ${['All', 'Pending', 'Packed', 'Shipped', 'Delivered', 'Cancelled']
              .map(
                (st) =>
                  `<button class="el-chip ${statusFilter === st ? 'active' : ''}" data-order-filter="${st}">${st}</button>`
              )
              .join('')}
          </div>
        </div>
        <div class="table-responsive">
          <table class="table align-middle">
            <thead>
              <tr><th>Order #</th><th>Date</th><th>Customer</th><th>Items</th><th>Total</th><th>Payment</th><th>Status</th><th class="text-end">Inspect</th></tr>
            </thead>
            <tbody>
              ${
                filteredOrders.length
                  ? filteredOrders
                      .map(
                        (o) => `
                    <tr>
                      <td class="label-lg">#${o.id}</td>
                      <td class="body-sm text-muted-token">${esc(o.date || 'Today')}</td>
                      <td>
                        <div class="label-lg">${esc(o.name)}</div>
                        <div class="body-sm text-muted-token">${esc(o.phone)}</div>
                      </td>
                      <td class="body-sm">${(o.items || []).map((it) => `${esc(it.name)} ×${it.qty}`).join(', ') || '1 item'}</td>
                      <td class="label-lg">${rs(o.total)}</td>
                      <td class="body-sm">${esc(o.pay)}</td>
                      <td>
                        <select class="form-select form-select-sm" style="min-width:130px;" data-order-status="${o.id}">
                          ${['Pending', 'Packed', 'Shipped', 'Delivered', 'Cancelled']
                            .map((st) => `<option value="${st}" ${o.status === st ? 'selected' : ''}>${st}</option>`)
                            .join('')}
                        </select>
                      </td>
                      <td class="text-end">
                        <button class="btn btn-secondary-outline btn-sm" data-view-order="${o.id}">View</button>
                      </td>
                    </tr>`
                      )
                      .join('')
                  : '<tr><td colspan="8" class="text-center py-4 text-muted-token">No orders in this status.</td></tr>'
              }
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  return `
    <div class="row g-4">
      <div class="col-lg-8">
        <div class="card">
          <h2 class="headline-sm mb-3">Brand, Announcement &amp; Contact Settings</h2>
          <form id="adminSettingsForm" onsubmit="return false">
            <div class="row g-3">
              <div class="col-md-6">
                <label class="label-md mb-1">Store Brand Name</label>
                <input class="form-control" name="brandName" value="${esc(settings.brandName)}" required>
              </div>
              <div class="col-md-6">
                <label class="label-md mb-1">Admin Portal PIN</label>
                <input class="form-control" name="adminPin" value="${esc(settings.adminPin)}" minlength="4" maxlength="8" required>
              </div>
              <div class="col-12">
                <label class="label-md mb-1">Top Announcement Banner</label>
                <input class="form-control" name="announcement" value="${esc(settings.announcement)}" required>
              </div>
              <div class="col-md-4">
                <label class="label-md mb-1">Phone</label>
                <input class="form-control" name="phone" value="${esc(settings.phone)}" required>
              </div>
              <div class="col-md-4">
                <label class="label-md mb-1">WhatsApp (with country code)</label>
                <input class="form-control" name="whatsappNumber" value="${esc(settings.whatsappNumber)}" required>
              </div>
              <div class="col-md-4">
                <label class="label-md mb-1">Email</label>
                <input class="form-control" type="email" name="email" value="${esc(settings.email)}" required>
              </div>
              <div class="col-12">
                <label class="label-md mb-1">Business Hours</label>
                <input class="form-control" name="hours" value="${esc(settings.hours)}" required>
              </div>
              <div class="col-12">
                <label class="label-md mb-1">Heritage Headline</label>
                <input class="form-control" name="aboutTitle" value="${esc(settings.aboutTitle)}" required>
              </div>
              <div class="col-12">
                <label class="label-md mb-1">Heritage Story</label>
                <textarea class="form-control" name="aboutStory" rows="3" required>${esc(settings.aboutStory)}</textarea>
              </div>
            </div>
            <button class="btn btn-primary-action mt-3" data-save-settings>Save Store Settings</button>
          </form>
        </div>
      </div>

      <div class="col-lg-4">
        <div class="card mb-4">
          <h2 class="headline-sm mb-2">Backup &amp; Portability</h2>
          <p class="body-sm text-muted-token">Export all products, banners, orders, and store settings as a JSON backup, or restore from a saved file.</p>
          <div class="d-flex flex-column gap-2">
            <button class="btn btn-secondary-outline btn-sm" data-export-json><i class="bi bi-download"></i> Export Store Data (.json)</button>
            <button class="btn btn-secondary-outline btn-sm" data-import-json-trigger><i class="bi bi-upload"></i> Import Store Data (.json)</button>
          </div>
        </div>

        <div class="card" style="border-color: var(--el-error);">
          <h2 class="headline-sm text-danger mb-2">Reset Demo Catalogue</h2>
          <p class="body-sm text-muted-token">Restore default Traditional Indian &amp; Bridal products, 3 hero banners, and sample orders.</p>
          <button class="btn btn-secondary-outline btn-sm text-danger" data-reset-demo>Reset to Default Data</button>
        </div>
      </div>
    </div>
  `;
}
