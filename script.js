const kits = [
  {
    id: 'kit-midnight-status',
    type: 'kit',
    name: 'Kit Midnight Status',
    style: 'Noite',
    category: 'Kit',
    price: 589,
    compareAt: 749,
    rating: 4.9,
    badge: 'Mais vendido',
    items: ['Camiseta premium preta', 'Short alfaiataria preto', 'Sneaker branco clean', 'Relógio aço escovado', 'Pulseira preta fosca']
  },
  {
    id: 'kit-resort-elite',
    type: 'kit',
    name: 'Kit Resort Elite',
    style: 'Verão',
    category: 'Kit',
    price: 629,
    compareAt: 799,
    rating: 4.8,
    badge: 'Visual de férias',
    items: ['Camisa linho areia', 'Short premium off-white', 'Tênis bege clean', 'Relógio claro', 'Pulseira couro caramelo']
  },
  {
    id: 'kit-street-luxe',
    type: 'kit',
    name: 'Kit Street Luxe',
    style: 'Street',
    category: 'Kit',
    price: 559,
    compareAt: 699,
    rating: 4.9,
    badge: 'Street premium',
    items: ['Oversized tee grafite', 'Cargo short premium', 'Sneaker high contrast', 'Pulseira aço preta', 'Boné clean']
  },
  {
    id: 'kit-date-ready',
    type: 'kit',
    name: 'Kit Date Ready',
    style: 'Encontro',
    category: 'Kit',
    price: 609,
    compareAt: 769,
    rating: 4.8,
    badge: 'Impressão imediata',
    items: ['Camisa slim marinho', 'Calça chino bege', 'Sneaker branco', 'Relógio minimalista', 'Pulseira discreta']
  }
];

const products = [
  { id: 'cam-001', name: 'Camiseta Signature Black', category: 'Camiseta', style: 'Noite', price: 149, compareAt: 199, rating: 4.9, badge: 'Premium', tags: ['100% algodão', 'caimento premium'] },
  { id: 'cam-002', name: 'Camisa Resort Linen', category: 'Camisa', style: 'Verão', price: 229, compareAt: 289, rating: 4.8, badge: 'Linho', tags: ['respirável', 'visual caro'] },
  { id: 'cam-003', name: 'Oversized Tee Graphite', category: 'Camiseta', style: 'Street', price: 159, compareAt: 209, rating: 4.8, badge: 'Street', tags: ['oversized', 'tendência'] },
  { id: 'short-001', name: 'Short Tailored Night', category: 'Short', style: 'Noite', price: 179, compareAt: 239, rating: 4.7, badge: 'Alfaiataria', tags: ['tecido encorpado', 'ajuste seco'] },
  { id: 'short-002', name: 'Short Summer Off-White', category: 'Short', style: 'Verão', price: 169, compareAt: 219, rating: 4.7, badge: 'Verão', tags: ['leve', 'sofisticado'] },
  { id: 'calca-001', name: 'Chino Urban Sand', category: 'Calça', style: 'Encontro', price: 239, compareAt: 299, rating: 4.8, badge: 'Versátil', tags: ['slim clean', 'combina com tudo'] },
  { id: 'tenis-001', name: 'Sneaker White Core', category: 'Tênis', style: 'Encontro', price: 299, compareAt: 369, rating: 4.9, badge: 'Clean', tags: ['solado leve', 'premium'] },
  { id: 'tenis-002', name: 'Sneaker Contrast Rush', category: 'Tênis', style: 'Street', price: 329, compareAt: 399, rating: 4.8, badge: 'Statement', tags: ['impacto visual', 'jovem'] },
  { id: 'rel-001', name: 'Relógio Steel Edge', category: 'Relógio', style: 'Noite', price: 219, compareAt: 289, rating: 4.8, badge: 'Luxo', tags: ['aço escovado', 'caixa média'] },
  { id: 'rel-002', name: 'Relógio Ivory Minimal', category: 'Relógio', style: 'Verão', price: 199, compareAt: 259, rating: 4.7, badge: 'Minimal', tags: ['clean', 'mostrador claro'] },
  { id: 'pul-001', name: 'Pulseira Matte Black', category: 'Pulseira', style: 'Noite', price: 89, compareAt: 119, rating: 4.7, badge: 'Add-on', tags: ['acabamento fosco', 'upsell ideal'] },
  { id: 'pul-002', name: 'Pulseira Leather Tan', category: 'Pulseira', style: 'Verão', price: 99, compareAt: 129, rating: 4.6, badge: 'Add-on', tags: ['couro', 'sofisticada'] }
];

const allItems = [...kits, ...products];
const state = {
  cart: [],
  activeCategory: 'Todos',
  activeStyle: 'Todos',
  search: '',
  maxPrice: 799,
  sort: 'featured'
};

const kitGrid = document.getElementById('kitGrid');
const productGrid = document.getElementById('productGrid');
const categoryFilters = document.getElementById('categoryFilters');
const styleFilters = document.getElementById('styleFilters');
const searchInput = document.getElementById('searchInput');
const priceRange = document.getElementById('priceRange');
const priceValue = document.getElementById('priceValue');
const sortSelect = document.getElementById('sortSelect');
const cartDrawer = document.getElementById('cartDrawer');
const overlay = document.getElementById('overlay');
const cartItems = document.getElementById('cartItems');
const subtotalValue = document.getElementById('subtotalValue');
const discountValue = document.getElementById('discountValue');
const totalValue = document.getElementById('totalValue');
const cartCount = document.getElementById('cartCount');
const mobileCartCount = document.getElementById('mobileCartCount');
const checkoutPanel = document.getElementById('checkoutPanel');

function money(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function buildFilters() {
  const categories = ['Todos', ...new Set(products.map(item => item.category))];
  const styles = ['Todos', ...new Set(allItems.map(item => item.style))];

  categoryFilters.innerHTML = categories.map(category => `
    <button class="chip ${category === state.activeCategory ? 'active' : ''}" data-category="${category}" type="button">${category}</button>
  `).join('');

  styleFilters.innerHTML = styles.map(style => `
    <button class="chip ${style === state.activeStyle ? 'active' : ''}" data-style="${style}" type="button">${style}</button>
  `).join('');

  categoryFilters.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => {
      state.activeCategory = button.dataset.category;
      buildFilters();
      renderProducts();
    });
  });

  styleFilters.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => {
      state.activeStyle = button.dataset.style;
      buildFilters();
      renderProducts();
    });
  });
}

function renderKits() {
  kitGrid.innerHTML = kits.map(kit => `
    <article class="kit-card">
      <div class="kit-visual">
        <span class="tag">${kit.badge}</span>
        <div class="kit-silhouette"></div>
      </div>
      <div class="kit-meta">
        <span class="eyebrow">${kit.style}</span>
        <h3>${kit.name}</h3>
        <p>Look inteiro montado para reduzir dúvida e aumentar desejo.</p>
        <ul>
          ${kit.items.map(item => `<li>${item}</li>`).join('')}
        </ul>
        <div class="kit-footer">
          <div class="kit-price">
            <strong>${money(kit.price)}</strong>
            <span>${money(kit.compareAt)}</span>
          </div>
          <button class="kit-link primary" type="button" data-add="${kit.id}">Adicionar kit ao carrinho</button>
        </div>
      </div>
    </article>
  `).join('');

  bindAddButtons();
}

function filterProducts() {
  const search = state.search.trim().toLowerCase();

  let filtered = products.filter(item => {
    const matchesCategory = state.activeCategory === 'Todos' || item.category === state.activeCategory;
    const matchesStyle = state.activeStyle === 'Todos' || item.style === state.activeStyle;
    const matchesPrice = item.price <= state.maxPrice;
    const haystack = `${item.name} ${item.category} ${item.style} ${item.tags.join(' ')}`.toLowerCase();
    const matchesSearch = !search || haystack.includes(search);
    return matchesCategory && matchesStyle && matchesPrice && matchesSearch;
  });

  switch (state.sort) {
    case 'price-asc':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    default:
      filtered.sort((a, b) => (b.rating * 100 - b.price) - (a.rating * 100 - a.price));
      break;
  }

  return filtered;
}

function renderProducts() {
  const filtered = filterProducts();

  if (!filtered.length) {
    productGrid.innerHTML = `<div class="empty-state">Nenhum produto encontrado com esses filtros.</div>`;
    return;
  }

  productGrid.innerHTML = filtered.map(item => `
    <article class="product-card">
      <div class="product-visual">
        <div class="product-badges">
          <span class="badge">${item.badge}</span>
          <span class="score">★ ${item.rating.toFixed(1)}</span>
        </div>
        <div class="product-silhouette"></div>
      </div>
      <div class="product-meta">
        <div class="product-title">
          <div>
            <h3>${item.name}</h3>
            <span>${item.category} • ${item.style}</span>
          </div>
        </div>
        <p>Peça escolhida para funcionar sozinha e também encaixar em kits de alta conversão.</p>
        <div class="product-extra">
          ${item.tags.map(tag => `<small>${tag}</small>`).join('')}
        </div>
        <div class="product-footer">
          <div class="product-price">
            <strong>${money(item.price)}</strong>
            <span>${money(item.compareAt)}</span>
          </div>
          <button class="add-btn primary" type="button" data-add="${item.id}">Adicionar ao carrinho</button>
        </div>
      </div>
    </article>
  `).join('');

  bindAddButtons();
}

function bindAddButtons() {
  document.querySelectorAll('[data-add]').forEach(button => {
    button.addEventListener('click', () => addToCart(button.dataset.add));
  });
}

function addToCart(id) {
  const item = allItems.find(entry => entry.id === id);
  if (!item) return;

  const existing = state.cart.find(entry => entry.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ ...item, qty: 1 });
  }

  updateCart();
  openCart();
}

function removeFromCart(id) {
  state.cart = state.cart.filter(item => item.id !== id);
  updateCart();
}

function changeQty(id, delta) {
  const item = state.cart.find(entry => entry.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
    return;
  }
  updateCart();
}

function updateCart() {
  const count = state.cart.reduce((total, item) => total + item.qty, 0);
  const subtotal = state.cart.reduce((total, item) => total + item.price * item.qty, 0);
  const rawCompare = state.cart.reduce((total, item) => total + (item.compareAt || item.price) * item.qty, 0);
  const discount = Math.max(0, rawCompare - subtotal);

  cartCount.textContent = count;
  mobileCartCount.textContent = count;
  subtotalValue.textContent = money(subtotal);
  discountValue.textContent = money(discount);
  totalValue.textContent = money(subtotal);

  if (!state.cart.length) {
    cartItems.innerHTML = `<div class="empty-state">Seu carrinho está vazio. Adicione um kit ou monte um look peça por peça.</div>`;
    return;
  }

  cartItems.innerHTML = state.cart.map(item => `
    <article class="cart-item">
      <div class="cart-item-top">
        <div>
          <h4>${item.name}</h4>
          <small>${item.category || 'Kit'} • ${item.style}</small>
        </div>
        <button class="remove-btn" type="button" data-remove="${item.id}">Remover</button>
      </div>
      <div class="qty-row">
        <div class="qty-actions">
          <button type="button" data-qty="minus" data-id="${item.id}">−</button>
          <strong>${item.qty}</strong>
          <button type="button" data-qty="plus" data-id="${item.id}">+</button>
        </div>
        <strong>${money(item.price * item.qty)}</strong>
      </div>
    </article>
  `).join('');

  cartItems.querySelectorAll('[data-remove]').forEach(button => {
    button.addEventListener('click', () => removeFromCart(button.dataset.remove));
  });

  cartItems.querySelectorAll('[data-qty]').forEach(button => {
    button.addEventListener('click', () => {
      changeQty(button.dataset.id, button.dataset.qty === 'plus' ? 1 : -1);
    });
  });
}

function openCart() {
  cartDrawer.classList.add('open');
  overlay.classList.add('show');
  cartDrawer.setAttribute('aria-hidden', 'false');
}

function closeCart() {
  cartDrawer.classList.remove('open');
  cartDrawer.setAttribute('aria-hidden', 'true');
  if (!checkoutPanel.classList.contains('open')) {
    overlay.classList.remove('show');
  }
}

function openCheckout() {
  if (!state.cart.length) {
    openCart();
    return;
  }
  checkoutPanel.classList.add('open');
  checkoutPanel.setAttribute('aria-hidden', 'false');
  overlay.classList.add('show');
}

function closeCheckout() {
  checkoutPanel.classList.remove('open');
  checkoutPanel.setAttribute('aria-hidden', 'true');
  if (!cartDrawer.classList.contains('open')) {
    overlay.classList.remove('show');
  }
}

function attachEvents() {
  searchInput.addEventListener('input', event => {
    state.search = event.target.value;
    renderProducts();
  });

  priceRange.addEventListener('input', event => {
    state.maxPrice = Number(event.target.value);
    priceValue.textContent = money(state.maxPrice);
    renderProducts();
  });

  sortSelect.addEventListener('change', event => {
    state.sort = event.target.value;
    renderProducts();
  });

  document.getElementById('openCart').addEventListener('click', openCart);
  document.getElementById('closeCart').addEventListener('click', closeCart);
  document.getElementById('continueShopping').addEventListener('click', closeCart);
  document.getElementById('goCheckout').addEventListener('click', openCheckout);
  document.getElementById('closeCheckout').addEventListener('click', closeCheckout);
  document.getElementById('mobileCart').addEventListener('click', openCart);
  document.getElementById('mobileShop').addEventListener('click', () => {
    document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
  });
  document.getElementById('finishDemo').addEventListener('click', () => {
    alert('Checkout demo concluído. Para vender de verdade, conecte um gateway de pagamento e backend de pedidos.');
  });
  document.getElementById('searchToggle').addEventListener('click', () => {
    document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => searchInput.focus(), 350);
  });

  overlay.addEventListener('click', () => {
    closeCart();
    closeCheckout();
  });

  document.querySelectorAll('.pay-option').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.pay-option').forEach(entry => entry.classList.remove('active'));
      button.classList.add('active');
    });
  });
}

buildFilters();
renderKits();
renderProducts();
updateCart();
attachEvents();
