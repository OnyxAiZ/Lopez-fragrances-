const hero = document.querySelector('.hero');
const bottle = document.querySelector('.lineup-bottle img');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) hero.classList.remove('is-playing');
});

function prepareEntrance() {
  if (bottle.naturalWidth && !reducedMotion.matches) hero.classList.add('is-playing');
}

if (bottle.complete) {
  prepareEntrance();
} else {
  bottle.addEventListener('load', prepareEntrance, { once: true });
}

const signupPreview = document.querySelector('.signup-preview');
const signupStatus = document.querySelector('.signup-status');

signupPreview.addEventListener('submit', (event) => {
  event.preventDefault();
  signupPreview.reset();
  signupStatus.textContent = 'Preview complete. No email was saved or sent.';
});
signupPreview.querySelector('button').disabled = false;

const perfumePreviews = {
  aristocrat: ['Eau de Parfum · 200 mL', 'A presence of its own.', 'Bright citrus and a spark of ginger give way to warm amber and a smooth sandalwood finish.'],
  tiger: ['Ahmed Al Maghribi · Extrait de Parfum · 100 mL', 'Spice over warm woods.', 'Ginger, black pepper and bergamot open into white florals, with cedarwood, oud, amber and musk at the base.'],
  'oud-ameeri': ['Surrati · Eau de Parfum · 100 mL', 'Rose, cedar and warm amber.', 'Rose and patchouli lead into a floral cedar heart, followed by amber and cinnamon.'],
  reef: ['Reef Perfumes · Eau de Parfum · 100 mL', 'Spice, herbs and oud.', 'Saffron opens the fragrance before aromatic rosemary gives way to an oud base.']
};
const lineup = document.querySelector('.lineup');
const lineupButtons = [...lineup.querySelectorAll('.lineup-bottle')];
const previewTitle = document.querySelector('#hero-title');
const previewCopy = document.querySelector('.hero-copy');
const previewPrice = document.querySelector('#preview-price');
let previewIndex = 0;

function updatePreviewPrice(perfume) {
  const price = formatProductPrice(productsById.get(perfume.dataset.perfume));
  const name = perfume.querySelector('.lineup-name').textContent;
  previewPrice.textContent = price;
  previewPrice.dataset.previewProduct = perfume.dataset.perfume;
  previewPrice.setAttribute('aria-label', `Preview ${name}, ${price}`);
}

updatePreviewPrice(lineupButtons[previewIndex]);

function showPerfume(index, direction = 1) {
  if (previewIndex === index) return;
  previewIndex = index;
  hero.classList.remove('is-playing');
  const selected = lineupButtons[index];
  const [format, headline, description] = perfumePreviews[selected.dataset.perfume];
  lineupButtons.forEach((button, position) => {
    const distance = (position - index + lineupButtons.length) % lineupButtons.length;
    const slot = distance === 3 ? -1 : distance === 2 ? -2 * direction : distance;
    const previousSlot = Number(button.dataset.slot);
    if (button.inert && Math.abs(previousSlot - slot) > 2 && !reducedMotion.matches) {
      // Move the hidden bottle to its entry side before starting the slide.
      button.style.transition = 'none';
      button.dataset.slot = slot * 2;
      button.getBoundingClientRect();
      button.style.removeProperty('transition');
    }
    button.dataset.slot = slot;
    button.inert = Math.abs(slot) === 2;
    button.setAttribute('aria-pressed', String(button === selected));
  });
  previewTitle.firstChild.textContent = selected.querySelector('.lineup-name').textContent;
  previewTitle.dataset.perfume = selected.dataset.perfume;
  previewTitle.querySelector('span').hidden = selected.dataset.perfume === 'reef';
  previewCopy.querySelector('.eyebrow').lastChild.textContent = ' ' + format;
  previewCopy.querySelector('.headline').textContent = headline;
  previewCopy.querySelector('.intro').textContent = description;
  updatePreviewPrice(selected);
}

function stepPerfume(direction) {
  const count = lineupButtons.length;
  showPerfume((previewIndex + direction + count) % count, direction);
}

lineupButtons.forEach((button, index) => button.addEventListener('click', () => showPerfume(index, Math.sign(Number(button.dataset.slot)) || 1)));
document.querySelectorAll('[data-step]').forEach((button) => {
  button.addEventListener('click', () => stepPerfume(Number(button.dataset.step)));
});

let swipeStart = null;
let suppressTap = false;

lineup.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary) return;
  suppressTap = false;
  if (event.pointerType !== 'touch' && event.pointerType !== 'pen') return;
  swipeStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
});

lineup.addEventListener('pointerup', (event) => {
  if (swipeStart?.id !== event.pointerId) return;
  const x = event.clientX - swipeStart.x;
  const y = event.clientY - swipeStart.y;
  swipeStart = null;
  if (Math.abs(x) < Math.max(32, lineup.clientWidth * .09, Math.abs(y) * 1.25)) return;
  suppressTap = true;
  stepPerfume(x < 0 ? 1 : -1);
});

lineup.addEventListener('pointercancel', (event) => {
  if (swipeStart?.id === event.pointerId) swipeStart = null;
});

lineup.addEventListener('click', (event) => {
  if (!suppressTap || event.detail === 0) return;
  suppressTap = false;
  event.preventDefault();
  event.stopPropagation();
}, { capture: true });

{
  const collection = document.querySelector('#collection');
  const tabs = [...collection.querySelectorAll('[role="tab"]')];
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));
  const panelGroup = collection.querySelector('.collection-panels');
  const template = document.querySelector('#collection-product');
  const shuffled = [...catalogProducts];
  const productsPerCategory = 4;
  const rotationInterval = 10000;
  const activePointers = new Set();
  let activeIndex = 0;
  let inView = !('IntersectionObserver' in window);
  let lastActivity = performance.now();
  let rotation;

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  function makeCollectionCard(product) {
    const card = template.content.firstElementChild.cloneNode(true);
    const image = card.querySelector('img');
    image.src = product.image;
    image.width = product.width;
    image.height = product.height;
    const photo = card.querySelector('.product-visual');
    photo.dataset.previewProduct = product.id;
    photo.setAttribute('aria-label', `Preview ${product.name}`);
    const name = card.querySelector('.product-name-button');
    name.textContent = product.name;
    name.dataset.previewProduct = product.id;
    card.querySelector('.card-label').textContent = product.brand;
    card.querySelector('.card-format').textContent = `${product.strength} · ${product.size} mL`;
    card.querySelector('.price-tag').textContent = formatProductPrice(product);
    const add = card.querySelector('.card-link');
    add.dataset.shopProduct = product.id;
    add.setAttribute('aria-label', `Add ${product.name} to cart`);
    add.hidden = Boolean(product.soldOut);
    card.querySelector('.sold-out-badge').hidden = !product.soldOut;
    return card;
  }

  function activateTab(indexToShow) {
    activeIndex = indexToShow;
    tabs.forEach((tab, index) => {
      const active = index === activeIndex;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[index].inert = !active;
    });
  }

  function canRotate() {
    const focused = document.activeElement;
    const hasKeyboardFocus = focused !== collection && collection.contains(focused) && focused.matches(':focus-visible');
    return inView && !document.hidden && !reducedMotion.matches && !activePointers.size
      && !hasKeyboardFocus && !document.querySelector('dialog[open]');
  }

  function scheduleRotation() {
    clearTimeout(rotation);
    rotation = undefined;
    if (!canRotate()) return;
    const remaining = Math.max(0, rotationInterval - (performance.now() - lastActivity));
    rotation = setTimeout(() => {
      if (canRotate() && performance.now() - lastActivity >= rotationInterval) {
        activateTab((activeIndex + 1) % tabs.length);
        lastActivity = performance.now();
      }
      scheduleRotation();
    }, remaining);
  }

  function recordActivity() {
    lastActivity = performance.now();
    if (rotation === undefined) scheduleRotation();
  }

  tabs.forEach((tab, index) => {
    const firstProduct = index * productsPerCategory;
    const products = shuffled.slice(firstProduct, firstProduct + productsPerCategory);
    panels[index].querySelector('.product-grid').append(...products.map(makeCollectionCard));
    tab.addEventListener('click', () => activateTab(index));
    tab.addEventListener('keydown', (event) => {
      let nextIndex;
      switch (event.key) {
        case 'Home': nextIndex = 0; break;
        case 'End': nextIndex = tabs.length - 1; break;
        case 'ArrowLeft': nextIndex = (index - 1 + tabs.length) % tabs.length; break;
        case 'ArrowRight': nextIndex = (index + 1) % tabs.length; break;
        default: return;
      }
      event.preventDefault();
      activateTab(nextIndex);
      tabs[nextIndex].focus();
    });
  });

  if ('IntersectionObserver' in window) {
    const minimumVisible = .35;
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= minimumVisible;
      recordActivity();
    }, { threshold: minimumVisible });
    observer.observe(panelGroup);
  }

  const passiveCapture = { capture: true, passive: true };
  for (const event of ['pointermove', 'scroll', 'keydown', 'click']) {
    window.addEventListener(event, recordActivity, passiveCapture);
  }
  window.addEventListener('pointerdown', (event) => {
    activePointers.add(event.pointerId);
    recordActivity();
  }, passiveCapture);
  for (const event of ['pointerup', 'pointercancel']) {
    window.addEventListener(event, (pointer) => {
      activePointers.delete(pointer.pointerId);
      recordActivity();
    }, passiveCapture);
  }
  window.addEventListener('blur', () => activePointers.clear());
  window.addEventListener('focus', recordActivity);
  collection.addEventListener('focusin', recordActivity);
  collection.addEventListener('focusout', () => queueMicrotask(recordActivity));
  document.addEventListener('visibilitychange', recordActivity);
  document.addEventListener('close', recordActivity, { capture: true });
  reducedMotion.addEventListener('change', recordActivity);
  scheduleRotation();
}
