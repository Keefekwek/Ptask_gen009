/**
 * CROSHINE - Main JavaScript
 * Handles: Cart, Auth, Reviews, Forms, Filtering, Product Tabs
 * Storage: localStorage
 */

// ═══════════════════════════════════════════
//  PRODUCT DATA
// ═══════════════════════════════════════════
const PRODUCTS = [
  { id: 1,  name: 'Pastel Rainbow Tote Bag',      price: 35.99, category: 'accessories', img: 'product1-img',  page: 'product-detail-1.html',  rating: 4.5, reviews: 42  },
  { id: 2,  name: 'Floral Headband',              price: 16.99, category: 'accessories', img: 'product5-img',  page: 'product-detail-2.html',  rating: 4.0, reviews: 27  },
  { id: 3,  name: 'Phone Pouch',                  price: 19.50, category: 'accessories', img: 'product6-img',  page: 'product-detail-3.html',  rating: 5.0, reviews: 36  },
  { id: 4,  name: 'Flower Coasters (Set of 4)',   price: 18.50, category: 'home-decor',  img: 'product2-img',  page: 'product-detail-4.html',  rating: 5.0, reviews: 28  },
  { id: 5,  name: 'Plant Hanger',                 price: 24.99, category: 'home-decor',  img: 'product7-img',  page: 'product-detail-5.html',  rating: 4.5, reviews: 19  },
  { id: 6,  name: 'Decorative Pillow Cover',      price: 32.75, category: 'home-decor',  img: 'product8-img',  page: 'product-detail-6.html',  rating: 4.0, reviews: 22  },
  { id: 7,  name: 'Bunny Amigurumi Toy',          price: 24.99, category: 'toys',        img: 'product3-img',  page: 'product-detail-7.html',  rating: 4.0, reviews: 36  },
  { id: 8,  name: 'Crochet Teddy Bear',           price: 28.50, category: 'toys',        img: 'product9-img',  page: 'product-detail-8.html',  rating: 5.0, reviews: 31  },
  { id: 9,  name: 'Dinosaur Plushie',             price: 26.99, category: 'toys',        img: 'product10-img', page: 'product-detail-9.html',  rating: 4.5, reviews: 24  },
  { id: 10, name: 'Pastel Beanie Hat',            price: 22.75, category: 'wearables',   img: 'product4-img',  page: 'product-detail-10.html', rating: 5.0, reviews: 51  },
  { id: 11, name: 'Fingerless Gloves',            price: 19.99, category: 'wearables',   img: 'product11-img', page: 'product-detail-11.html', rating: 4.0, reviews: 17  },
  { id: 12, name: 'Cozy Scarf',                   price: 29.50, category: 'wearables',   img: 'product12-img', page: 'product-detail-12.html', rating: 4.0, reviews: 38  },
];

// ═══════════════════════════════════════════
//  STORAGE HELPERS
// ═══════════════════════════════════════════
const Store = {
  get: (key) => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } },
  set: (key, val) => localStorage.setItem(key, JSON.stringify(val)),
  getCart:    () => Store.get('croshine_cart')    || [],
  setCart:    (c) => Store.set('croshine_cart', c),
  getUser:    () => Store.get('croshine_user'),
  setUser:    (u) => Store.set('croshine_user', u),
  getUsers:   () => Store.get('croshine_users')   || [],
  setUsers:   (u) => Store.set('croshine_users', u),
  getReviews: () => Store.get('croshine_reviews') || [],
  setReviews: (r) => Store.set('croshine_reviews', r),
  getWishlist:() => Store.get('croshine_wishlist')|| [],
  setWishlist:(w) => Store.set('croshine_wishlist', w),
};

// ═══════════════════════════════════════════
//  CART MODULE
// ═══════════════════════════════════════════
const Cart = {
  getAll() { return Store.getCart(); },

  add(productId, qty = 1, color = '') {
    const cart = Store.getCart();
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    const existing = cart.find(i => i.id === productId && i.color === color);
    if (existing) {
      existing.qty = Math.min(existing.qty + qty, 10);
    } else {
      cart.push({ id: productId, name: product.name, price: product.price, img: product.img, qty, color });
    }
    Store.setCart(cart);
    Cart.updateBadge();
    Cart.showToast(product.name);
  },

  remove(productId, color = '') {
    let cart = Store.getCart();
    cart = cart.filter(i => !(i.id === productId && i.color === color));
    Store.setCart(cart);
    Cart.updateBadge();
  },

  updateQty(productId, qty, color = '') {
    const cart = Store.getCart();
    const item = cart.find(i => i.id === productId && i.color === color);
    if (item) { item.qty = Math.max(1, Math.min(qty, 10)); }
    Store.setCart(cart);
  },

  clear() { Store.setCart([]); Cart.updateBadge(); },

  total() {
    return Store.getCart().reduce((sum, i) => sum + i.price * i.qty, 0);
  },

  count() {
    return Store.getCart().reduce((sum, i) => sum + i.qty, 0);
  },

  updateBadge() {
    document.querySelectorAll('.cart-count').forEach(el => {
      el.textContent = Cart.count();
      el.style.display = Cart.count() > 0 ? 'inline-block' : 'none';
    });
  },

  showToast(name) {
    let toast = document.getElementById('cart-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'cart-toast';
      toast.style.cssText = `
        position:fixed; bottom:28px; right:28px; z-index:9999;
        background:#2a1f2d; color:#fff; padding:14px 22px;
        border-radius:12px; font-size:.9rem; box-shadow:0 8px 24px #0003;
        display:flex; align-items:center; gap:10px;
        transform:translateY(80px); opacity:0;
        transition:transform .3s ease, opacity .3s ease;
      `;
      document.body.appendChild(toast);
    }
    toast.innerHTML = `<i class="fas fa-check-circle" style="color:#98F5E1"></i> <b>${name}</b> added to cart!`;
    requestAnimationFrame(() => {
      toast.style.transform = 'translateY(0)';
      toast.style.opacity = '1';
    });
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => {
      toast.style.transform = 'translateY(80px)';
      toast.style.opacity = '0';
    }, 2800);
  }
};

// ═══════════════════════════════════════════
//  AUTH MODULE
// ═══════════════════════════════════════════
const Auth = {
  isLoggedIn() { return !!Store.getUser(); },
  currentUser() { return Store.getUser(); },

  register(firstName, lastName, email, password) {
    const users = Store.getUsers();
    if (users.find(u => u.email === email)) return { ok: false, msg: 'Email already registered.' };
    const user = { firstName, lastName, email, password, createdAt: new Date().toISOString() };
    users.push(user);
    Store.setUsers(users);
    Store.setUser({ firstName, lastName, email });
    Auth.updateNav();
    return { ok: true };
  },

  login(email, password) {
    const users = Store.getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) return { ok: false, msg: 'Invalid email or password.' };
    Store.setUser({ firstName: user.firstName, lastName: user.lastName, email: user.email });
    Auth.updateNav();
    return { ok: true };
  },

  logout() {
    localStorage.removeItem('croshine_user');
    Auth.updateNav();
    window.location.href = 'index.html';
  },

  updateNav() {
    const user = Store.getUser();
    const userIcon = document.querySelector('.user-actions .icon-link[href="account.html"]');
    if (!userIcon) return;
    if (user) {
      userIcon.innerHTML = `<i class="fas fa-user-check"></i>`;
      userIcon.title = `Logged in as ${user.firstName}`;
    } else {
      userIcon.innerHTML = `<i class="fas fa-user"></i>`;
      userIcon.title = '';
    }
  }
};

// ═══════════════════════════════════════════
//  REVIEWS MODULE
// ═══════════════════════════════════════════
const Reviews = {
  getAll() { return Store.getReviews(); },

  add(review) {
    const reviews = Store.getReviews();
    reviews.unshift({ ...review, id: Date.now(), date: new Date().toLocaleDateString('en-PH', { year:'numeric', month:'long', day:'numeric' }) });
    Store.setReviews(reviews);
    return reviews;
  },

  renderStars(rating) {
    let s = '';
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(rating)) s += '<i class="fas fa-star"></i>';
      else if (i - rating < 1) s += '<i class="fas fa-star-half-alt"></i>';
      else s += '<i class="far fa-star"></i>';
    }
    return s;
  },

  renderCard(r) {
    return `
      <div class="review" style="animation:fadeIn .4s ease">
        <div class="review-header">
          <div class="reviewer">
            <div class="reviewer-initial">${r.name.charAt(0).toUpperCase()}</div>
            <div class="reviewer-name">${r.name}</div>
          </div>
          <div class="review-date">${r.date}</div>
        </div>
        <div class="review-rating">${Reviews.renderStars(r.rating)}</div>
        <h3 class="review-title">${r.title}</h3>
        <p class="review-text">${r.text}</p>
      </div>`;
  }
};

// ═══════════════════════════════════════════
//  WISHLIST MODULE
// ═══════════════════════════════════════════
const Wishlist = {
  toggle(productId) {
    let wl = Store.getWishlist();
    if (wl.includes(productId)) {
      wl = wl.filter(id => id !== productId);
    } else {
      wl.push(productId);
    }
    Store.setWishlist(wl);
    return wl.includes(productId);
  },
  has(productId) { return Store.getWishlist().includes(productId); }
};

// ═══════════════════════════════════════════
//  UI HELPERS
// ═══════════════════════════════════════════
function showAlert(container, msg, type = 'success') {
  const existing = container.querySelector('.dynamic-alert');
  if (existing) existing.remove();
  const div = document.createElement('div');
  div.className = 'dynamic-alert';
  div.style.cssText = `
    padding:12px 18px; border-radius:8px; margin-bottom:16px; font-size:.9rem;
    background:${type === 'success' ? '#d4f7ed' : '#ffd6d6'};
    color:${type === 'success' ? '#1a6644' : '#a00'};
    border:1px solid ${type === 'success' ? '#98f5e1' : '#ffaaaa'};
  `;
  div.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i> ${msg}`;
  container.prepend(div);
  if (type === 'success') setTimeout(() => div.remove(), 5000);
}

// ═══════════════════════════════════════════
//  MOBILE MENU (shared)
// ═══════════════════════════════════════════
function initMobileMenu() {
  const toggle = document.querySelector('.mobile-menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) toggle.addEventListener('click', () => nav.classList.toggle('active'));
}

// ═══════════════════════════════════════════
//  PAGE: PRODUCTS  (filtering + sorting)
// ═══════════════════════════════════════════
function initProductsPage() {
  const grid = document.querySelector('.product-grid');
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll('.product-card'));
  const categoryLinks = document.querySelectorAll('.category-filter a');
  const sortSelect = document.querySelector('.sort-select');

  let activeCat = 'all';

  function applyFilters() {
    let visible = cards.filter(card => activeCat === 'all' || card.dataset.category === activeCat);
    let hidden  = cards.filter(card => !visible.includes(card));

    // Sort
    if (sortSelect) {
      const val = sortSelect.value;
      visible.sort((a, b) => {
        const pa = parseFloat(a.querySelector('.price').textContent.replace(/[^0-9.]/g, ''));
        const pb = parseFloat(b.querySelector('.price').textContent.replace(/[^0-9.]/g, ''));
        if (val === 'price-low')  return pa - pb;
        if (val === 'price-high') return pb - pa;
        return 0;
      });
    }

    // Reorder DOM
    hidden.forEach(c => { c.style.display = 'none'; });
    visible.forEach(c => { c.style.display = ''; grid.appendChild(c); });
  }

  categoryLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      categoryLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      activeCat = link.id || 'all';
      applyFilters();
    });
  });

  if (sortSelect) sortSelect.addEventListener('change', applyFilters);

  // "View Details" buttons should just navigate — no cart interaction here
  // Cart is handled on the product detail page itself
}

// ═══════════════════════════════════════════
//  PAGE: PRODUCT DETAIL
// ═══════════════════════════════════════════
function initProductDetailPage() {
  // Quantity selector
  document.querySelectorAll('.quantity-selector').forEach(qs => {
    const input = qs.querySelector('input[type="number"]');
    const minus = qs.querySelector('.quantity-btn.minus');
    const plus  = qs.querySelector('.quantity-btn.plus');
    if (!input) return;
    minus?.addEventListener('click', () => { if (input.value > 1) input.value = +input.value - 1; });
    plus?.addEventListener('click',  () => { if (input.value < 10) input.value = +input.value + 1; });
  });

  // Color selection
  document.querySelectorAll('.color-option').forEach(opt => {
    opt.addEventListener('click', () => {
      opt.closest('.color-options').querySelectorAll('.color-option').forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
    });
  });

  // Tab switching
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.tab)?.classList.add('active');
    });
  });

  // Thumbnail switching
  document.querySelectorAll('.thumbnail').forEach(thumb => {
    thumb.addEventListener('click', () => {
      document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
    });
  });

  // Add to Cart button on detail page
  const addBtn = document.querySelector('.product-actions .btn.primary-btn');
  if (addBtn && addBtn.textContent.includes('Add to Cart')) {
    const path = window.location.pathname;
    const match = path.match(/product-detail-(\d+)\.html/);
    if (match) {
      const pid = parseInt(match[1]);
      addBtn.addEventListener('click', e => {
        e.preventDefault();
        const qty = parseInt(document.querySelector('#quantity')?.value || 1);
        const color = document.querySelector('.color-option.active')?.title || '';
        Cart.add(pid, qty, color);
        addBtn.innerHTML = '<i class="fas fa-check"></i> Added to Cart!';
        setTimeout(() => addBtn.innerHTML = '<i class="fas fa-shopping-cart"></i> Add to Cart', 2000);
      });
    }
  }

  // Wishlist button
  const wishBtn = document.querySelector('.wishlist-btn');
  if (wishBtn) {
    const path = window.location.pathname;
    const match = path.match(/product-detail-(\d+)\.html/);
    if (match) {
      const pid = parseInt(match[1]);
      const update = () => {
        if (Wishlist.has(pid)) {
          wishBtn.innerHTML = '<i class="fas fa-heart" style="color:#e05f7b"></i> In Wishlist';
        } else {
          wishBtn.innerHTML = '<i class="far fa-heart"></i> Add to Wishlist';
        }
      };
      update();
      wishBtn.addEventListener('click', () => { Wishlist.toggle(pid); update(); });
    }
  }

  // Inline review form in Reviews tab
  const reviewTab = document.getElementById('reviews');
  if (reviewTab) {
    const path = window.location.pathname;
    const match = path.match(/product-detail-(\d+)\.html/);
    const pid = match ? parseInt(match[1]) : null;

    // Inject review form
    let formHtml = `
      <div class="write-review-form" style="margin-top:28px; padding:24px; background:var(--color-light-bg); border-radius:12px;">
        <h3 style="margin-bottom:16px; color:var(--color-primary-dark)">Write a Review</h3>
        <div class="form-group" style="margin-bottom:12px">
          <label style="display:block;margin-bottom:4px;font-size:.875rem">Your Name *</label>
          <input id="rev-name" type="text" style="width:100%;padding:10px;border:1px solid var(--color-border);border-radius:8px;font:inherit" placeholder="e.g. Maria S." required>
        </div>
        <div class="form-group" style="margin-bottom:12px">
          <label style="display:block;margin-bottom:4px;font-size:.875rem">Rating *</label>
          <div id="rev-stars" style="display:flex;gap:6px;font-size:1.5rem;cursor:pointer;color:#ccc">
            ${[1,2,3,4,5].map(n => `<i class="far fa-star" data-val="${n}"></i>`).join('')}
          </div>
          <input type="hidden" id="rev-rating" value="0">
        </div>
        <div class="form-group" style="margin-bottom:12px">
          <label style="display:block;margin-bottom:4px;font-size:.875rem">Review Title *</label>
          <input id="rev-title" type="text" style="width:100%;padding:10px;border:1px solid var(--color-border);border-radius:8px;font:inherit" placeholder="Short summary...">
        </div>
        <div class="form-group" style="margin-bottom:16px">
          <label style="display:block;margin-bottom:4px;font-size:.875rem">Your Review *</label>
          <textarea id="rev-text" rows="4" style="width:100%;padding:10px;border:1px solid var(--color-border);border-radius:8px;font:inherit;resize:vertical" placeholder="Share your experience..."></textarea>
        </div>
        <button id="rev-submit" class="btn primary-btn">Submit Review</button>
        <div id="rev-msg"></div>
      </div>`;

    reviewTab.insertAdjacentHTML('beforeend', formHtml);

    // Star interaction
    let selectedRating = 0;
    reviewTab.querySelectorAll('#rev-stars i').forEach(star => {
      star.addEventListener('mouseover', () => {
        const v = +star.dataset.val;
        reviewTab.querySelectorAll('#rev-stars i').forEach((s, i) => {
          s.className = i < v ? 'fas fa-star' : 'far fa-star';
          s.style.color = i < v ? '#f5b400' : '#ccc';
        });
      });
      star.addEventListener('mouseleave', () => {
        reviewTab.querySelectorAll('#rev-stars i').forEach((s, i) => {
          s.className = i < selectedRating ? 'fas fa-star' : 'far fa-star';
          s.style.color = i < selectedRating ? '#f5b400' : '#ccc';
        });
      });
      star.addEventListener('click', () => {
        selectedRating = +star.dataset.val;
        document.getElementById('rev-rating').value = selectedRating;
      });
    });

    // Submit
    document.getElementById('rev-submit')?.addEventListener('click', () => {
      const name   = document.getElementById('rev-name').value.trim();
      const rating = +document.getElementById('rev-rating').value;
      const title  = document.getElementById('rev-title').value.trim();
      const text   = document.getElementById('rev-text').value.trim();
      const msg    = document.getElementById('rev-msg');

      if (!name || !rating || !title || !text) {
        msg.innerHTML = '<p style="color:#a00;margin-top:8px"><i class="fas fa-exclamation-circle"></i> Please fill in all fields and select a rating.</p>';
        return;
      }

      const review = { name, rating, title, text, productId: pid };
      Reviews.add(review);

      // Inject into review list
      const list = reviewTab.querySelector('.review-list');
      if (list) list.insertAdjacentHTML('afterbegin', Reviews.renderCard(review));

      // Reset
      document.getElementById('rev-name').value = '';
      document.getElementById('rev-title').value = '';
      document.getElementById('rev-text').value = '';
      document.getElementById('rev-rating').value = '0';
      selectedRating = 0;
      reviewTab.querySelectorAll('#rev-stars i').forEach(s => { s.className = 'far fa-star'; s.style.color = '#ccc'; });
      msg.innerHTML = '<p style="color:green;margin-top:8px"><i class="fas fa-check-circle"></i> Review submitted! Thank you.</p>';
      setTimeout(() => msg.innerHTML = '', 4000);
    });

    // Load existing user reviews for this product
    if (pid) {
      const userRevs = Reviews.getAll().filter(r => r.productId === pid);
      const list = reviewTab.querySelector('.review-list');
      if (list && userRevs.length) {
        userRevs.forEach(r => list.insertAdjacentHTML('afterbegin', Reviews.renderCard(r)));
      }
    }
  }
}

// ═══════════════════════════════════════════
//  PAGE: CART
// ═══════════════════════════════════════════
function initCartPage() {
  const tbody = document.querySelector('.cart-table tbody');
  const emptyMsg = document.querySelector('.empty-cart-message');
  const cartItems = document.querySelector('.cart-items');
  const cartActions = document.querySelector('.cart-actions');
  const summary = document.querySelector('.order-summary');
  const SHIPPING = 5.99;

  function render() {
    const cart = Cart.getAll();

    if (!cart.length) {
      if (cartItems) cartItems.style.display = 'none';
      if (cartActions) cartActions.style.display = 'none';
      if (summary) summary.style.display = 'none';
      if (emptyMsg) emptyMsg.style.display = 'flex';
      return;
    }

    if (emptyMsg) emptyMsg.style.display = 'none';
    if (cartItems) cartItems.style.display = '';
    if (cartActions) cartActions.style.display = '';
    if (summary) summary.style.display = '';

    if (!tbody) return;
    tbody.innerHTML = '';

    cart.forEach(item => {
      const row = document.createElement('tr');
      row.className = 'cart-item';
      row.dataset.id  = item.id;
      row.dataset.color = item.color || '';
      row.innerHTML = `
        <td class="product-info">
          <div class="cart-product-img ${item.img}"></div>
          <div class="cart-product-details">
            <h3>${item.name}</h3>
            ${item.color ? `<p class="cart-product-variant">Color: ${item.color}</p>` : ''}
          </div>
        </td>
        <td class="product-price">PHP ${item.price.toFixed(2)}</td>
        <td class="product-quantity">
          <div class="quantity-selector">
            <button class="quantity-btn minus" aria-label="Decrease"><i class="fas fa-minus"></i></button>
            <input type="number" min="1" max="10" value="${item.qty}">
            <button class="quantity-btn plus" aria-label="Increase"><i class="fas fa-plus"></i></button>
          </div>
        </td>
        <td class="product-total">PHP ${(item.price * item.qty).toFixed(2)}</td>
        <td class="product-actions">
          <button class="remove-item" aria-label="Remove"><i class="fas fa-trash-alt"></i></button>
        </td>`;
      tbody.appendChild(row);

      // Qty controls
      const input = row.querySelector('input');
      row.querySelector('.minus').addEventListener('click', () => {
        if (input.value > 1) { input.value--; Cart.updateQty(item.id, +input.value, item.color); render(); }
      });
      row.querySelector('.plus').addEventListener('click', () => {
        if (input.value < 10) { input.value++; Cart.updateQty(item.id, +input.value, item.color); render(); }
      });
      input.addEventListener('change', () => { Cart.updateQty(item.id, +input.value, item.color); render(); });

      // Remove
      row.querySelector('.remove-item').addEventListener('click', () => {
        Cart.remove(item.id, item.color); render();
      });
    });

    updateSummary();
  }

  function updateSummary() {
    const subtotal = Cart.total();
    const total    = subtotal + SHIPPING;
    const rows = summary?.querySelectorAll('.summary-row');
    if (!rows) return;
    rows.forEach(r => {
      const label = r.querySelector('span:first-child')?.textContent;
      const val   = r.querySelector('span:last-child');
      if (label === 'Subtotal') val.textContent = `PHP ${subtotal.toFixed(2)}`;
      if (label === 'Shipping') val.textContent = subtotal > 0 ? `PHP ${SHIPPING.toFixed(2)}` : 'PHP 0.00';
      if (label === 'Total')    val.textContent = `PHP ${(subtotal > 0 ? total : 0).toFixed(2)}`;
    });
  }

  // Coupon code
  const couponInput = document.querySelector('.coupon-section input');
  const couponBtn   = document.querySelector('.coupon-section .btn');
  if (couponBtn) {
    couponBtn.addEventListener('click', () => {
      const code = couponInput?.value.trim().toUpperCase();
      const couponArea = document.querySelector('.coupon-section');
      if (code === 'CROSHINE10') {
        showAlert(couponArea, '🎉 Coupon applied! 10% discount.', 'success');
      } else {
        showAlert(couponArea, 'Invalid coupon code.', 'error');
      }
    });
  }

  // Checkout
  const checkoutBtn = document.querySelector('.checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (!Auth.isLoggedIn()) {
        showAlert(summary, 'Please <a href="account.html">sign in</a> to proceed to checkout.', 'error');
        return;
      }
      const confirmed = confirm(`Confirm order of PHP ${(Cart.total() + SHIPPING).toFixed(2)} (incl. shipping)?\n\nClick OK to place your order.`);
      if (confirmed) {
        Cart.clear();
        render();
        showAlert(document.querySelector('.cart-content'), '🎉 Order placed successfully! Thank you for shopping at Croshine.', 'success');
      }
    });
  }

  render();
}

// ═══════════════════════════════════════════
//  PAGE: ACCOUNT
// ═══════════════════════════════════════════
function initAccountPage() {
  // Tab switching
  document.querySelectorAll('.account-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.account-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.account-content').forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.tab)?.classList.add('active');
    });
  });

  // If logged in, show profile instead
  const user = Auth.currentUser();
  const accountSection = document.querySelector('.account-section');
  if (user && accountSection) {
    const container = accountSection.querySelector('.account-container');
    if (container) {
      container.innerHTML = `
        <div style="text-align:center; padding:40px 20px;">
          <div style="width:80px;height:80px;background:var(--color-primary-light);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:2rem;margin:0 auto 16px;color:var(--color-primary-dark);">
            <i class="fas fa-user"></i>
          </div>
          <h2 style="margin-bottom:4px">Welcome back, ${user.firstName}!</h2>
          <p style="color:var(--color-text-light);margin-bottom:24px">${user.email}</p>
          <div style="display:flex;flex-direction:column;gap:12px;max-width:300px;margin:0 auto;">
            <a href="products.html" class="btn primary-btn"><i class="fas fa-store"></i> Browse Products</a>
            <a href="cart.html" class="btn secondary-btn"><i class="fas fa-shopping-cart"></i> View Cart (${Cart.count()} items)</a>
            <button id="logout-btn" class="btn outline-btn"><i class="fas fa-sign-out-alt"></i> Sign Out</button>
          </div>
        </div>`;
      document.getElementById('logout-btn')?.addEventListener('click', Auth.logout);
    }
    return;
  }

  // Register form
  const regForm = document.querySelector('#register .account-form');
  if (regForm) {
    regForm.addEventListener('submit', e => {
      e.preventDefault();
      const fn = document.getElementById('first-name').value.trim();
      const ln = document.getElementById('last-name').value.trim();
      const em = document.getElementById('email').value.trim();
      const pw = document.getElementById('password').value;
      const cp = document.getElementById('confirm-password').value;
      const terms = document.getElementById('terms').checked;

      if (!terms) { showAlert(regForm, 'Please agree to the Terms and Conditions.', 'error'); return; }
      if (pw !== cp) { showAlert(regForm, 'Passwords do not match.', 'error'); return; }
      if (pw.length < 8) { showAlert(regForm, 'Password must be at least 8 characters.', 'error'); return; }

      const result = Auth.register(fn, ln, em, pw);
      if (!result.ok) { showAlert(regForm, result.msg, 'error'); return; }
      showAlert(regForm, `Account created! Welcome, ${fn}! Redirecting...`, 'success');
      setTimeout(() => { window.location.reload(); }, 1500);
    });
  }

  // Login form
  const loginForm = document.querySelector('#login .account-form');
  if (loginForm) {
    loginForm.addEventListener('submit', e => {
      e.preventDefault();
      const em = document.getElementById('login-email').value.trim();
      const pw = document.getElementById('login-password').value;
      const result = Auth.login(em, pw);
      if (!result.ok) { showAlert(loginForm, result.msg, 'error'); return; }
      showAlert(loginForm, 'Signed in! Redirecting...', 'success');
      setTimeout(() => window.location.reload(), 1200);
    });
  }
}

// ═══════════════════════════════════════════
//  PAGE: REVIEWS (global page)
// ═══════════════════════════════════════════
function initReviewsPage() {
  const reviewList = document.querySelector('.review-list');
  if (!reviewList) return;

  // Load user-submitted reviews
  const saved = Reviews.getAll();
  if (saved.length) {
    saved.forEach(r => reviewList.insertAdjacentHTML('afterbegin', Reviews.renderCard(r)));
  }

  // Write review form injection
  const writeSection = document.querySelector('.write-review, .write-review-section');
  if (!writeSection) {
    // inject after review-list
    const formHtml = `
      <div style="margin-top:48px; padding:32px; background:var(--color-light-bg); border-radius:16px; max-width:640px; margin-left:auto; margin-right:auto;">
        <h2 style="color:var(--color-primary-dark);margin-bottom:20px"><i class="fas fa-pen"></i> Write a Review</h2>
        <div style="margin-bottom:12px">
          <label style="display:block;margin-bottom:4px;font-size:.875rem;font-weight:500">Your Name *</label>
          <input id="gr-name" type="text" style="width:100%;padding:10px;border:1px solid var(--color-border);border-radius:8px;font:inherit" placeholder="e.g. Ana R.">
        </div>
        <div style="margin-bottom:12px">
          <label style="display:block;margin-bottom:4px;font-size:.875rem;font-weight:500">Product *</label>
          <select id="gr-product" style="width:100%;padding:10px;border:1px solid var(--color-border);border-radius:8px;font:inherit">
            <option value="">-- Select a product --</option>
            ${PRODUCTS.map(p => `<option value="${p.id}">${p.name}</option>`).join('')}
          </select>
        </div>
        <div style="margin-bottom:12px">
          <label style="display:block;margin-bottom:4px;font-size:.875rem;font-weight:500">Rating *</label>
          <div id="gr-stars" style="display:flex;gap:8px;font-size:1.6rem;cursor:pointer;color:#ccc">
            ${[1,2,3,4,5].map(n => `<i class="far fa-star" data-val="${n}"></i>`).join('')}
          </div>
          <input type="hidden" id="gr-rating" value="0">
        </div>
        <div style="margin-bottom:12px">
          <label style="display:block;margin-bottom:4px;font-size:.875rem;font-weight:500">Title *</label>
          <input id="gr-title" type="text" style="width:100%;padding:10px;border:1px solid var(--color-border);border-radius:8px;font:inherit" placeholder="Summary of your review">
        </div>
        <div style="margin-bottom:16px">
          <label style="display:block;margin-bottom:4px;font-size:.875rem;font-weight:500">Review *</label>
          <textarea id="gr-text" rows="4" style="width:100%;padding:10px;border:1px solid var(--color-border);border-radius:8px;font:inherit;resize:vertical" placeholder="Tell us about your experience..."></textarea>
        </div>
        <button id="gr-submit" class="btn primary-btn" style="width:100%">Submit Review</button>
        <div id="gr-msg" style="margin-top:10px"></div>
      </div>`;
    reviewList.insertAdjacentHTML('afterend', formHtml);
  }

  // Star interaction
  let selRating = 0;
  document.querySelectorAll('#gr-stars i').forEach(star => {
    star.addEventListener('mouseover', () => {
      const v = +star.dataset.val;
      document.querySelectorAll('#gr-stars i').forEach((s, i) => { s.className = i < v ? 'fas fa-star' : 'far fa-star'; s.style.color = i < v ? '#f5b400' : '#ccc'; });
    });
    star.addEventListener('mouseleave', () => {
      document.querySelectorAll('#gr-stars i').forEach((s, i) => { s.className = i < selRating ? 'fas fa-star' : 'far fa-star'; s.style.color = i < selRating ? '#f5b400' : '#ccc'; });
    });
    star.addEventListener('click', () => { selRating = +star.dataset.val; document.getElementById('gr-rating').value = selRating; });
  });

  document.getElementById('gr-submit')?.addEventListener('click', () => {
    const name   = document.getElementById('gr-name').value.trim();
    const pid    = document.getElementById('gr-product').value;
    const rating = +document.getElementById('gr-rating').value;
    const title  = document.getElementById('gr-title').value.trim();
    const text   = document.getElementById('gr-text').value.trim();
    const msg    = document.getElementById('gr-msg');

    if (!name || !pid || !rating || !title || !text) {
      msg.innerHTML = '<p style="color:#a00"><i class="fas fa-exclamation-circle"></i> Please fill in all fields.</p>';
      return;
    }

    const review = { name, rating, title, text, productId: +pid };
    Reviews.add(review);
    reviewList.insertAdjacentHTML('afterbegin', Reviews.renderCard(review));

    document.getElementById('gr-name').value = '';
    document.getElementById('gr-product').value = '';
    document.getElementById('gr-title').value = '';
    document.getElementById('gr-text').value = '';
    document.getElementById('gr-rating').value = '0';
    selRating = 0;
    document.querySelectorAll('#gr-stars i').forEach(s => { s.className = 'far fa-star'; s.style.color = '#ccc'; });
    msg.innerHTML = '<p style="color:green"><i class="fas fa-check-circle"></i> Review submitted! Thank you.</p>';
    setTimeout(() => msg.innerHTML = '', 4000);
  });
}

// ═══════════════════════════════════════════
//  PAGE: CONTACT FORM
// ═══════════════════════════════════════════
function initContactPage() {
  const form = document.querySelector('.contact-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name  = document.getElementById('name')?.value.trim();
    const email = document.getElementById('email')?.value.trim();
    const msg   = document.getElementById('message')?.value.trim();
    if (!name || !email || !msg) { showAlert(form, 'Please fill in all required fields.', 'error'); return; }
    showAlert(form, `✅ Message sent! We'll get back to you within 24 hours, ${name}.`, 'success');
    form.reset();
  });
}

// ═══════════════════════════════════════════
//  PAGE: CUSTOM ORDER
// ═══════════════════════════════════════════
function initCustomOrderPage() {
  const form = document.querySelector('.custom-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('name')?.value.trim();
    if (!name) { showAlert(form, 'Please fill in all required fields.', 'error'); return; }
    showAlert(form, `🎉 Custom order request submitted! We'll contact you within 48 hours with a quote, ${name}.`, 'success');
    form.reset();
  });
}


// ═══════════════════════════════════════════
//  PAGE: INDEX (homepage)
// ═══════════════════════════════════════════
function initIndexPage() {
  // Newsletter form
  const newsletter = document.querySelector('.newsletter-form');
  if (newsletter) {
    newsletter.addEventListener('submit', e => {
      e.preventDefault();
      const input = newsletter.querySelector('input[type="email"]');
      const email = input?.value.trim();
      if (!email) return;
      showAlert(newsletter, `🎉 Subscribed! Thank you for joining the Croshine community.`, 'success');
      if (input) input.value = '';
    });
  }

  // "View Details" buttons on homepage — just let them navigate normally, no override needed
}

// ═══════════════════════════════════════════
//  INIT — runs on every page
// ═══════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  // Always
  initMobileMenu();
  Cart.updateBadge();
  Auth.updateNav();

  // Page-specific
  const path = window.location.pathname;
  const page = path.split('/').pop() || 'index.html';

  if (page === 'index.html' || page === '') initIndexPage();
  if (page === 'products.html')             initProductsPage();
  if (page.startsWith('product-detail'))    initProductDetailPage();
  if (page === 'cart.html')                 initCartPage();
  if (page === 'account.html')              initAccountPage();
  if (page === 'reviews.html')              initReviewsPage();
  if (page === 'contact.html')              initContactPage();
  if (page === 'custom-order.html')         initCustomOrderPage();
});

// CSS animation helper
const style = document.createElement('style');
style.textContent = `@keyframes fadeIn { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:none; } }`;
document.head.appendChild(style);
