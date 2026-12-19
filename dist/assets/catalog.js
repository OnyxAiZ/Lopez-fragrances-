(() => {
  const panel = document.querySelector('.catalog-filters');
  const buttons = Array.from(panel.querySelectorAll('[data-filter]'));
  const search = document.getElementById('catalog-search');
  const grid = document.querySelector('.catalog-grid');
  const count = document.querySelector('.catalog-count');
  const empty = document.querySelector('.catalog-empty');
  const reset = document.querySelector('.catalog-reset');
  const template = document.getElementById('catalog-card');
  const url = new URL(window.location.href);
  const filters = {
    scent: url.searchParams.get('scent') || '',
    wearer: url.searchParams.get('wearer') || '',
  };

  for (const key of Object.keys(filters)) {
    if (!buttons.some((button) => button.dataset.filter === key && button.value === filters[key])) filters[key] = '';
  }
  search.value = url.searchParams.get('q') || '';

  function normalize(text) {
    return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('en-NG');
  }

  function makeCard(product) {
    const card = template.content.firstElementChild.cloneNode(true);
    const image = card.querySelector('img');
    image.src = product.image;
    image.width = product.width;
    image.height = product.height;
    const photo = card.querySelector('.catalog-photo');
    photo.dataset.previewProduct = product.id;
    photo.setAttribute('aria-label', `Preview ${product.name} by ${product.brand}`);
    const name = card.querySelector('.product-name-button');
    name.textContent = product.name;
    name.dataset.previewProduct = product.id;
    card.querySelector('.catalog-product-brand').textContent = product.brand;
    card.querySelector('.catalog-product-size').textContent = `${product.strength} · ${product.size} mL`;
    card.querySelector('.catalog-product-price').textContent = formatProductPrice(product);
    const add = card.querySelector('.catalog-add');
    add.dataset.shopProduct = product.id;
    add.setAttribute('aria-label', `Add ${product.name} by ${product.brand} to cart`);
    add.hidden = Boolean(product.soldOut);
    card.querySelector('.sold-out-badge').hidden = !product.soldOut;
    return card;
  }

  const cards = catalogProducts.map((product) => ({
    product,
    element: makeCard(product),
    searchable: normalize(`${product.name} ${product.brand}`),
  }));
  grid.append(...cards.map(({ element }) => element));

  function applyFilters() {
    const query = search.value.trim();
    const terms = query ? normalize(query).split(/\s+/) : [];
    let matches = 0;
    for (const { product, element, searchable } of cards) {
      const visible = (!filters.scent || product.scents.includes(filters.scent))
        && (!filters.wearer || product.wearer === filters.wearer)
        && terms.every((term) => searchable.includes(term));
      element.hidden = !visible;
      if (visible) matches++;
    }
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(filters[button.dataset.filter] === button.value));
    }
    count.textContent = `${matches} ${matches === 1 ? 'perfume' : 'perfumes'}`;
    empty.hidden = matches !== 0;
    reset.hidden = !(query || filters.scent || filters.wearer);

    for (const [key, value] of Object.entries({ ...filters, q: query })) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    // Keep the current fragment when users jump back to the results or page top.
    url.hash = window.location.hash;
    if (url.href !== window.location.href) history.replaceState(null, '', url);
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const key = button.dataset.filter;
      filters[key] = filters[key] === button.value ? '' : button.value;
      applyFilters();
    });
  }
  search.addEventListener('input', applyFilters);
  reset.addEventListener('click', () => {
    filters.scent = '';
    filters.wearer = '';
    search.value = '';
    applyFilters();
    search.focus({ preventScroll: true });
  });

  applyFilters();
  panel.hidden = false;
})();
