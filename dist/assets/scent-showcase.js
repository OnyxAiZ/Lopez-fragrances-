(() => {
  const banner = document.getElementById('featured-fragrances');
  const profiles = featuredFragranceProfiles.map((profile) => {
    const { name, image } = productsById.get(profile.id);
    return { ...profile, name, image };
  });

  function drawFeatured() {
    const lineupSize = 5;
    const rotationKey = 'lopez-scent-rotation-v1';
    let remaining = [...profiles];

    try {
      const unusedIds = JSON.parse(window.localStorage.getItem(rotationKey));
      if (Array.isArray(unusedIds)) {
        const unused = profiles.filter(({ id }) => unusedIds.includes(id));
        if (unused.length >= lineupSize) remaining = unused;
      }
    } catch {
      // A fresh draw still works if saved rotation data is unavailable.
    }

    const lineup = Array.from({ length: lineupSize }, () => {
      const index = Math.floor(Math.random() * remaining.length);
      return remaining.splice(index, 1)[0];
    });

    try {
      window.localStorage.setItem(rotationKey, JSON.stringify(remaining.map(({ id }) => id)));
    } catch {
      // Browsers with storage disabled can still use the current lineup.
    }
    return lineup;
  }

  const featured = drawFeatured();
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const controls = banner.querySelector('.scent-controls');
  const previous = controls.querySelector('[data-scent-action="previous"]');
  const next = controls.querySelector('[data-scent-action="next"]');
  const intro = banner.querySelector('.scent-intro');
  const name = intro.querySelector('h2');
  const productButton = intro.querySelector('[data-preview-product]');
  const productPreview = document.getElementById('product-preview');
  const scenes = [...banner.querySelectorAll('.scent-scene')];
  const announcement = banner.querySelector('.scent-announcement');
  const noteTiers = intro.querySelectorAll('dd');
  const interval = 4000;
  const fadeDuration = 720;

  let activeScene = 0;
  let current = 0;
  let visible = !('IntersectionObserver' in window);
  let timer;
  let animations = [];

  function finishTransition() {
    animations.forEach((animation) => animation.cancel());
    animations = [];
    scenes.forEach((scene) => scene.classList.remove('is-outgoing'));
  }

  function show(index, { animate = true, announce = false } = {}) {
    current = (index + featured.length) % featured.length;
    const profile = featured[current];
    const outgoing = scenes[activeScene];
    const changingScene = outgoing.dataset.scent !== profile.id;
    const crossfade = changingScene && animate && !motion.matches && typeof intro.animate === 'function';
    finishTransition();

    if (changingScene) {
      activeScene = (activeScene + 1) % scenes.length;
      const incoming = scenes[activeScene];
      incoming.dataset.scent = profile.id;
      incoming.style.setProperty('--scene-glow', profile.glow || '');
      incoming.querySelector('img').src = profile.image;
      incoming.classList.add('is-current');
      outgoing.classList.remove('is-current');
      outgoing.classList.toggle('is-outgoing', crossfade);

      if (crossfade) {
        const timing = { duration: fadeDuration, easing: 'ease-in-out' };
        const fadeIn = incoming.animate([{ opacity: 0 }, { opacity: 1 }], timing);
        const fadeOut = outgoing.animate([{ opacity: 1 }, { opacity: 0 }], { ...timing, fill: 'forwards' });
        fadeOut.addEventListener('finish', () => outgoing.classList.remove('is-outgoing'), { once: true });
        animations.push(fadeIn, fadeOut);
      }
    }

    name.textContent = profile.name;
    productButton.dataset.previewProduct = profile.id;
    productButton.setAttribute('aria-label', `View perfume: ${profile.name}`);
    noteTiers.forEach((tier, index) => { tier.textContent = profile.notes[index]; });

    if (crossfade) {
      const keyframes = [{ opacity: .15, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }];
      const timing = { duration: fadeDuration, easing: 'ease-in-out' };
      animations.push(intro.animate(keyframes, timing));
    }
    if (announce) announcement.textContent = `${profile.name}, fragrance ${current + 1} of ${featured.length}`;
  }

  function schedule() {
    clearTimeout(timer);
    if (visible && !motion.matches && !document.hidden && !productPreview.open && !banner.querySelector(':focus-visible')) {
      timer = setTimeout(() => {
        show(current + 1);
        schedule();
      }, interval);
    }
  }

  show(0, { animate: false });
  schedule();
  controls.hidden = false;

  if ('IntersectionObserver' in window) {
    let preloaded = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .25;
      if (visible && !preloaded) {
        preloaded = true;
        for (const profile of featured) {
          const image = new Image();
          image.src = profile.image;
        }
      }
      schedule();
    }, { threshold: .25 });
    observer.observe(banner);
  }

  function step(direction) {
    show(current + direction, { announce: true });
    schedule();
  }

  previous.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  banner.addEventListener('focusin', schedule);
  banner.addEventListener('focusout', () => queueMicrotask(schedule));
  productPreview.addEventListener('close', schedule);
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', () => {
    if (motion.matches) finishTransition();
    schedule();
  });
})();
