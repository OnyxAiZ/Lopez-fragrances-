(() => {
  const dialog = document.querySelector('#product-preview');
  const form = dialog.querySelector('form');
  const bottle = dialog.querySelector('.product-preview-bottle');
  const brand = dialog.querySelector('.product-preview-brand');
  const name = dialog.querySelector('#product-preview-name');
  const format = dialog.querySelector('.product-preview-format');
  const price = dialog.querySelector('.product-preview-price');
  const profile = dialog.querySelector('.product-preview-profile');
  const pyramid = dialog.querySelector('.product-preview-notes');
  const noteValues = pyramid.querySelectorAll('dd');
  const highlights = dialog.querySelector('.product-preview-highlights');
  const minus = dialog.querySelector('.product-preview-minus');
  const plus = dialog.querySelector('.product-preview-plus');
  const count = dialog.querySelector('.product-preview-count');
  const subtotal = dialog.querySelector('.product-preview-subtotal');
  const purchase = dialog.querySelector('.product-preview-purchase');
  const add = dialog.querySelector('.product-preview-add');
  const profilesById = new Map(featuredFragranceProfiles.map(({ id, notes }) => [id, notes]));
  let product;
  let trigger;
  let quantity = 1;

  function showQuantity() {
    minus.setAttribute('aria-disabled', String(quantity === 1));
    count.textContent = String(quantity);
    subtotal.value = formatProductPrice(product, quantity);
  }

  for (const button of document.querySelectorAll('button[data-preview-product]')) {
    button.disabled = false;
  }

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-preview-product]');
    if (!button || dialog.open) return;
    const selected = productsById.get(button.dataset.previewProduct);
    if (!selected) return;

    product = selected;
    trigger = button;
    bottle.src = product.image;
    bottle.alt = product.name;
    brand.textContent = product.brand;
    name.textContent = product.name;
    format.textContent = `${product.strength} · ${product.size} mL`;
    price.textContent = formatProductPrice(product);
    purchase.hidden = Boolean(product.soldOut);
    add.disabled = Boolean(product.soldOut);
    add.textContent = product.soldOut ? 'Sold out' : 'Add to cart';

    const notes = profilesById.get(product.id);
    const summary = catalogScentNotes[product.id] ?? product.scents.join(', ');
    profile.hidden = !notes && !summary;
    pyramid.hidden = !notes;
    highlights.hidden = Boolean(notes) || !summary;
    if (notes) {
      noteValues.forEach((element, index) => { element.textContent = notes[index]; });
    } else {
      highlights.textContent = summary;
    }

    quantity = 1;
    showQuantity();
    dialog.showModal();
    name.focus({ preventScroll: true });
    dialog.scrollTop = 0;
  });

  minus.addEventListener('click', () => {
    if (quantity === 1) return;
    quantity--;
    showQuantity();
  });

  plus.addEventListener('click', () => {
    quantity++;
    showQuantity();
  });

  form.addEventListener('submit', (event) => {
    if (event.submitter?.value !== 'add') return;
    event.preventDefault();
    if (product.soldOut) return;
    const start = event.submitter.getBoundingClientRect();
    dialog.close();
    addProductToCart(product, quantity, start);
  });

  dialog.addEventListener('close', () => {
    if (!dialog.open) trigger?.focus({ preventScroll: true });
  });
})();
