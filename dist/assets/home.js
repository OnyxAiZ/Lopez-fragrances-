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
  asad: ['Lattafa · Eau de Parfum · 100 mL', 'Pepper, coffee and warm vanilla.', 'Black pepper, pineapple and tobacco open into coffee and patchouli, with amber, vanilla and dry woods at the base.'],
  reef: ['Reef Perfumes · Eau de Parfum · 100 mL', 'Spice, herbs and oud.', 'Saffron opens the fragrance before aromatic rosemary gives way to an oud base.']
};
const lineupButtons = [...document.querySelectorAll('.lineup-bottle')];
const previewTitle = document.querySelector('#hero-title');
const previewCopy = document.querySelector('.hero-copy');
const previewPrice = document.querySelector('#preview-price');
let previewIndex = 0;
const edgeAnimations = new WeakMap();

function updatePreviewPrice(perfume) {
  const price = formatPrice(productsById.get(perfume.dataset.perfume).price);
  const name = perfume.querySelector('.lineup-name').textContent;
  previewPrice.textContent = price;
  previewPrice.setAttribute('aria-label', `${price}, add ${name} to cart`);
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
    const slot = distance === 3 ? -1 : distance === 2 ? 2 * direction : distance;
    const previousSlot = Number(button.dataset.slot);
    edgeAnimations.get(button)?.cancel();
    button.dataset.slot = slot;
    button.setAttribute('aria-pressed', String(button === selected));

    if (Math.abs(slot - previousSlot) > 2 && !reducedMotion.matches) {
      // The farthest bottle changes sides at the edges instead of crossing the focus.
      const exit = Math.sign(previousSlot);
      const entry = Math.sign(slot);
      const animation = button.animate([
        { translate: `calc(var(--bottle-step) * ${previousSlot}) 0`, opacity: .58 },
        { translate: `${exit * 270}% 0`, opacity: 0, offset: .42 },
        { translate: `${entry * 270}% 0`, opacity: 0, offset: .46 },
        { translate: `calc(var(--bottle-step) * ${slot}) 0`, opacity: .58 }
      ], { duration: 560, easing: 'ease-in-out' });
      edgeAnimations.set(button, animation);
    }
  });
  previewTitle.firstChild.textContent = selected.querySelector('.lineup-name').textContent;
  previewTitle.dataset.perfume = selected.dataset.perfume;
  previewTitle.querySelector('span').hidden = selected.dataset.perfume === 'reef';
  previewCopy.querySelector('.eyebrow').lastChild.textContent = ' ' + format;
  previewCopy.querySelector('.headline').textContent = headline;
  previewCopy.querySelector('.intro').textContent = description;
  updatePreviewPrice(selected);
}

lineupButtons.forEach((button, index) => button.addEventListener('click', () => showPerfume(index, Math.sign(Number(button.dataset.slot)) || 1)));
document.querySelectorAll('[data-step]').forEach((button) => {
  button.addEventListener('click', () => {
    const direction = Number(button.dataset.step);
    showPerfume((previewIndex + direction + lineupButtons.length) % lineupButtons.length, direction);
  });
});
document.querySelectorAll('[data-preview]').forEach((link) => {
  link.addEventListener('click', () => {
    showPerfume(lineupButtons.findIndex((button) => button.dataset.perfume === link.dataset.preview));
  });
});

previewPrice.addEventListener('click', () => {
  openAddDialog(lineupButtons[previewIndex].dataset.perfume, previewPrice);
});
previewPrice.disabled = false;
