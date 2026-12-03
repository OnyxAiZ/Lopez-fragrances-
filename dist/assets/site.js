if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('entered');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.16 });

  document.querySelectorAll('[data-reveal]').forEach((section) => observer.observe(section));
}

const logoNav = document.querySelector('.logo-nav');
const wordmark = document.querySelector('.brand-wordmark');
const logoToggle = logoNav.querySelector('.logo-toggle');
const navigation = document.querySelector('#main-nav');
const cartToggle = document.querySelector('.topbar .cart-toggle');
const cartDialog = document.querySelector('#cart-dialog');
const cartCatalog = cartDialog.querySelector('.cart-catalog');
let openedByToggle = false;
let previousScroll = Math.max(0, window.scrollY);

function setNavigation(open, restoreFocus = false) {
  if (!open && (restoreFocus || navigation.contains(document.activeElement))) {
    logoToggle.focus({ preventScroll: true });
  }

  logoNav.toggleAttribute('data-open', open);
  logoToggle.setAttribute('aria-expanded', String(open));
  navigation.inert = !open;
  if (!open) openedByToggle = false;
}

logoNav.addEventListener('pointerenter', (event) => {
  if (event.pointerType === 'mouse') setNavigation(true);
});

logoNav.addEventListener('pointerleave', (event) => {
  if (event.pointerType !== 'mouse' || openedByToggle) return;
  if (!navigation.contains(document.activeElement)) setNavigation(false);
});

logoToggle.addEventListener('click', (event) => {
  if (event.pointerType === 'mouse') {
    setNavigation(true);
    return;
  }
  if (openedByToggle) {
    setNavigation(false);
    return;
  }
  openedByToggle = true;
  setNavigation(true);
});

logoNav.addEventListener('focusout', (event) => {
  if (event.relatedTarget && !logoNav.contains(event.relatedTarget)) setNavigation(false);
});

document.addEventListener('pointerdown', (event) => {
  if (logoNav.hasAttribute('data-open') && !logoNav.contains(event.target)) setNavigation(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && logoNav.hasAttribute('data-open')) {
    setNavigation(false, logoNav.contains(document.activeElement));
  }
});

function updateHeaderOnScroll() {
  const currentScroll = Math.max(0, window.scrollY);
  wordmark.hidden = currentScroll > 0;
  if (currentScroll > previousScroll && logoNav.hasAttribute('data-open')) setNavigation(false);
  previousScroll = currentScroll;
}

updateHeaderOnScroll();
window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
window.addEventListener('pageshow', updateHeaderOnScroll);

for (const link of navigation.querySelectorAll('a')) {
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (link.pathname === window.location.pathname && link.hash) {
      document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
    }
    setNavigation(false);
  });
}

cartToggle.addEventListener('click', () => {
  setNavigation(false);
  cartToggle.focus({ preventScroll: true });
  cartDialog.showModal();
});

cartCatalog.addEventListener('click', (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  cartDialog.close();
  if (cartCatalog.pathname === window.location.pathname && cartCatalog.hash) {
    document.getElementById(cartCatalog.hash.slice(1))?.focus({ preventScroll: true });
  }
});

const productsById = new Map(catalogProducts.map((product) => [product.id, product]));
const priceFormatter = new Intl.NumberFormat('en-NG', { maximumFractionDigits: 2 });

function formatPrice(price) {
  return `₦${priceFormatter.format(price)}`;
}

for (const tag of document.querySelectorAll('[data-price-for]')) {
  const product = productsById.get(tag.dataset.priceFor);
  if (product) tag.textContent = formatPrice(product.price);
}

const addDialog = document.querySelector('#add-to-cart-dialog');
const addForm = addDialog.querySelector('form');
const cartItems = cartDialog.querySelector('.cart-items');
const cartEmpty = cartDialog.querySelector('.cart-empty');
const cartOrder = cartDialog.querySelector('.cart-order');
const cartTotal = cartOrder.querySelector('.cart-total strong');
const whatsappOrder = cartOrder.querySelector('.cart-order-whatsapp');
const whatsappOrderUrl = whatsappOrder.href;
const instagramOrder = cartOrder.querySelector('.cart-order-instagram');
const instagramStatus = cartOrder.querySelector('#instagram-order-status');
const instagramPrompt = instagramStatus.textContent;
const instagramOrderCopy = cartOrder.querySelector('.cart-order-copy');
const instagramMessage = cartOrder.querySelector('#instagram-order-message');
const cartTemplate = document.querySelector('#cart-item');
const cartKey = 'lopez-fragrances-cart';
const cart = new Map();
let pendingProduct;
let addTrigger;

function restoreCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem(cartKey)) ?? {};
    cart.clear();
    for (const [id, quantity] of Object.entries(savedCart)) {
      if (productsById.has(id) && Number.isSafeInteger(quantity) && quantity > 0) {
        cart.set(id, quantity);
      }
    }
  } catch {
    // Preserve the current cart when browser storage cannot be read.
  }
  renderCart();
}

function renderCart() {
  const lines = Array.from(cart, ([id, quantity]) => ({
    product: productsById.get(id),
    quantity,
  }));
  const items = lines.map(({ product, quantity }) => {
    const item = cartTemplate.content.firstElementChild.cloneNode(true);
    const { id, name, price } = product;
    item.querySelector('.cart-item-name').textContent = name;
    item.querySelector('.cart-item-price').textContent = formatPrice(price);
    item.querySelector('.cart-item-quantity').textContent = `Qty ${quantity}`;
    const remove = item.querySelector('.cart-remove');
    remove.setAttribute('aria-label', `Remove ${name} from cart`);
    remove.addEventListener('click', () => {
      cart.delete(id);
      saveCart();
      (cartItems.querySelector('.cart-remove') ?? cartDialog.querySelector('.cart-close')).focus();
    });
    return item;
  });
  cartItems.replaceChildren(...items);
  cartItems.hidden = items.length === 0;
  cartEmpty.hidden = items.length > 0;
  cartOrder.hidden = items.length === 0;

  const total = lines.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0);
  cartTotal.textContent = formatPrice(total);
  const order = lines.map(({ product: { brand, name, size, price }, quantity }) => (
    `${quantity} × ${brand} ${name} (${size} mL) — ${formatPrice(price * quantity)}`
  ));
  const draft = items.length ? [
    'Hello Lopez Fragrances! I’d like to order:',
    '',
    ...order,
    '',
    `Total: ${formatPrice(total)}`,
  ].join('\n') : '';

  whatsappOrder.href = draft ? `${whatsappOrderUrl}?text=${encodeURIComponent(draft)}` : whatsappOrderUrl;
  instagramMessage.value = draft;
  instagramOrderCopy.hidden = true;
  instagramStatus.textContent = instagramPrompt;
}

instagramOrder.addEventListener('click', async () => {
  const draft = instagramMessage.value;
  let copied = false;
  try {
    await navigator.clipboard.writeText(draft);
    copied = true;
  } catch {
    // Leave a selectable order summary when clipboard access is unavailable.
  }
  if (instagramMessage.value !== draft) return;
  instagramOrderCopy.hidden = copied;
  instagramStatus.textContent = copied
    ? 'Order copied. Paste it into your Instagram chat.'
    : 'Copy the order below and paste it into your Instagram chat.';
});

function saveCart() {
  try {
    localStorage.setItem(cartKey, JSON.stringify(Object.fromEntries(cart)));
  } catch {
    // The cart still works for the current page if storage is unavailable.
  }
  renderCart();
}

function openAddDialog(id, trigger) {
  const product = productsById.get(id);
  if (!product) return;
  pendingProduct = id;
  addTrigger = trigger;
  addDialog.querySelector('.add-product-name').textContent = product.name;
  addDialog.querySelector('.add-product-price').textContent = formatPrice(product.price);
  addDialog.showModal();
}

for (const button of document.querySelectorAll('[data-shop-product]')) {
  button.disabled = false;
}
document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-shop-product]');
  if (button) openAddDialog(button.dataset.shopProduct, button);
});

addForm.addEventListener('submit', (event) => {
  if (event.submitter?.value !== 'add') return;
  event.preventDefault();
  cart.set(pendingProduct, (cart.get(pendingProduct) ?? 0) + 1);
  saveCart();
  addDialog.close();
  addTrigger.focus({ preventScroll: true });
  cartDialog.showModal();
});

restoreCart();
window.addEventListener('pageshow', (event) => {
  if (event.persisted) restoreCart();
});
window.addEventListener('storage', (event) => {
  if (event.key === cartKey || event.key === null) restoreCart();
});
