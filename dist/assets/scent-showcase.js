(() => {
  const banner = document.getElementById('featured-fragrances');
  const notes = document.getElementById('fragrance');
  const profiles = [
    {
      id: 'aristocrat',
      headline: ['Citrus first.', 'Woods after dark.'],
      description: 'Aristocrat by Almas Perfumes opens with crisp citrus and settles into a warm, woody finish.',
      notes: ['Bergamot, ginger and grapefruit', 'Amber, cashmere wood and lavender', 'Musk, patchouli and sandalwood'],
      source: 'https://almas-eg.com/en/product/aristocrat-jpg',
    },
    {
      id: 'tiger',
      glow: '#625041',
      headline: ['A spark of spice.', 'A warm oud finish.'],
      description: 'Ginger and black pepper lead into white florals, with oud and amber adding warmth at the base.',
      notes: ['Ginger, black pepper and bergamot', 'White flowers, jasmine sambac and rose', 'Cedarwood, oud, amber and musk'],
      source: 'https://om.ahmedalmaghribi.com/en/shop/perfumes/occidental-fragrance/white-tiger',
    },
    {
      id: 'asad',
      glow: '#694222',
      headline: ['Pepper and coffee.', 'Softened by vanilla.'],
      description: 'Black pepper and tobacco lead into coffee and patchouli, then mellow into vanilla, amber and dry woods.',
      notes: ['Black pepper, pineapple and tobacco', 'Coffee, iris and patchouli', 'Amber, vanilla, dry woods, benzoin and labdanum'],
      source: 'https://lattafa.com/product/asad/',
    },
    {
      id: 'reef',
      glow: '#5e4a2a',
      headline: ['Saffron and rosemary.', 'Grounded in oud.'],
      description: 'Saffron opens with a dry warmth, followed by herbal rosemary and a woody oud finish.',
      notes: ['Saffron', 'Rosemary', 'Oud'],
      source: 'https://reefperfumes.co.uk/products/reef-33-edp-100ml-classic',
    },
    {
      id: 'khamrah',
      glow: '#733b20',
      headline: ['Fragrant spices.', 'Dates and praline.'],
      description: 'Cinnamon and nutmeg give way to dates and praline, with vanilla and amberwood in the finish.',
      notes: ['Cinnamon, nutmeg and bergamot', 'Dates, praline and tuberose', 'Vanilla, tonka bean, amberwood, myrrh, benzoin and Akigalawood'],
      source: 'https://lattafa.com/product/khamrah/',
    },
    {
      id: 'yara',
      glow: '#633d49',
      headline: ['Soft florals.', 'Tropical sweetness.'],
      description: 'Tangerine and soft florals open into tropical fruit, with vanilla and musk rounding out the base.',
      notes: ['Tangerine, heliotrope and orchid', 'Tropical fruits and a gourmand accord', 'Vanilla, sandalwood and musk'],
      source: 'https://lattafa.com/product/yara/',
    },
    {
      id: 'nebras',
      glow: '#563039',
      headline: ['Red berries.', 'Cacao and vanilla.'],
      description: 'Red berries and mandarin brighten a cacao and vanilla heart, with tonka bean and amber at the base.',
      notes: ['Red berries and mandarin', 'Vanilla, cacao and rose', 'Tonka bean, amber, musk and sugar'],
      source: 'https://lattafa.com/product/nebras/',
    },
    {
      id: 'turathi-blue',
      glow: '#284858',
      headline: ['Bright citrus.', 'Amber and woods.'],
      description: 'Bergamot and mandarin give way to warm amber and woods, with musk, patchouli and fresh spice underneath.',
      notes: ['Bergamot and mandarin', 'Amber and woods', 'Musk, patchouli and fresh spice'],
      source: 'https://afnan.com/products/turathi-blue-homme',
    },
    {
      id: 'hawas',
      glow: '#384761',
      headline: ['Crisp apple.', 'An aquatic heart.'],
      description: 'Apple and citrus lead into an aquatic heart with plum, finishing with driftwood and musk.',
      notes: ['Apple, bergamot, lemon and cinnamon', 'Watery notes, plum, orange blossom and cardamom', 'Ambergris, musk, patchouli and driftwood'],
      source: 'https://rasasionline.com/products/hawas-for-him',
    },
    {
      id: 'island',
      glow: '#655134',
      headline: ['Ripe pineapple.', 'Creamy coconut.'],
      description: 'Pineapple opens into creamy coconut and soft woods, with a warm amber and sandalwood finish.',
      notes: ['Pineapple and iris', 'Coconut and woods', 'Amber, tonka bean and sandalwood'],
      source: 'https://khadlaj-perfumes.com/products/island-100-ml-extrait-de-parfum-spray-for-men-and-women',
    },
    {
      id: 'oud-for-glory',
      glow: '#62452d',
      headline: ['Saffron and lavender.', 'Deep, woody oud.'],
      description: 'Saffron, nutmeg and lavender open into oud and patchouli, with musk softening the woody finish.',
      notes: ['Saffron, nutmeg and lavender', 'Oud and patchouli', 'Musk, oud and patchouli'],
      source: 'https://lattafa.com/product/badee-al-oud-oud-for-glory/',
    },
    {
      id: 'afnan-9pm',
      glow: '#554053',
      headline: ['Apple and cinnamon.', 'Vanilla and tonka.'],
      description: 'Crisp apple and cinnamon lead into orange blossom and lily of the valley, then settle into warm vanilla and tonka bean.',
      notes: ['Apple, bergamot, cinnamon and lavandin', 'Lily of the valley and orange blossom', 'Vanilla, tonka bean, amber and patchouli'],
      source: 'https://afnan.com/products/9-pm',
    },
    {
      id: 'hawas-ice',
      glow: '#31566a',
      headline: ['Cold citrus.', 'Plum and cardamom.'],
      description: 'Apple and citrus get a sharp lift from star anise. Plum and cardamom follow, with moss and driftwood at the base.',
      notes: ['Apple, Italian lemon, Sicilian bergamot and star anise', 'Plum, cardamom and orange blossom', 'Moss, driftwood, amber and musk'],
      source: 'https://rasasionline.com/collections/long-lasting-perfumes/products/hawas-ice',
    },
    {
      id: 'untold',
      glow: '#674d36',
      headline: ['Saffron and jasmine.', 'Amberwood and cedar.'],
      description: 'Saffron and jasmine give way to a warm amberwood heart, followed by the resinous scent of fir and cedar.',
      notes: ['Saffron and jasmine', 'Amberwood and ambergris', 'Fir resin and cedar'],
      source: 'https://armaf.com/products/armaf-club-de-nuit-untold',
    },
    {
      id: 'kaaf',
      glow: '#26505b',
      headline: ['Juicy watermelon.', 'A hint of sea air.'],
      description: 'Watermelon and Sicilian orange open into soft musk and sandalwood, with an airy marine accord alongside lotus and jasmine.',
      notes: ['Watermelon, red fruits, lavender and Sicilian orange', 'White musk, sandalwood and ambroxan', 'Sea accord, lotus, jasmine and lily of the valley'],
      source: 'https://ae.ahmedalmaghribi.com/en/shop/perfumes/occidental-fragrance/kaaf',
    },
  ];

  for (const profile of profiles) {
    const card = document.querySelector(`[data-price-for="${profile.id}"]`).closest('.product-card');
    profile.name = card.querySelector('h3').textContent.trim();
    profile.image = card.querySelector('img').getAttribute('src');
  }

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
  const aristocrat = profiles.find(({ id }) => id === 'aristocrat');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const controls = banner.querySelector('.scent-controls');
  const previous = controls.querySelector('[data-scent-action="previous"]');
  const next = controls.querySelector('[data-scent-action="next"]');
  const intro = banner.querySelector('.scent-intro');
  const name = intro.querySelector('.eyebrow strong');
  const headline = [intro.querySelector('h2 span'), intro.querySelector('h2 em')];
  const link = intro.querySelector('.cta');
  const linkLabel = link.querySelector('.scent-cta-label');
  const scenes = [...banner.querySelectorAll('.scent-scene')];
  const announcement = banner.querySelector('.scent-announcement');
  const notesTitle = notes.querySelector('h2');
  const description = notes.querySelector('.fragrance-heading > p:last-child');
  const noteTiers = notes.querySelectorAll('dd');
  const source = notes.querySelector('.source');
  const textGroups = [intro, notes.querySelector('.fragrance-heading'), notes.querySelector('.notes')];
  const interval = 4000;
  const fadeDuration = 720;

  let activeScene = 0;
  let current = 0;
  let visible = !('IntersectionObserver' in window);
  let holdingNotes = window.location.hash === '#fragrance';
  let timer;
  let animations = [];

  function finishTransition() {
    animations.forEach((animation) => animation.cancel());
    animations = [];
    scenes.forEach((scene) => scene.classList.remove('is-outgoing'));
  }

  function show(index, { animate = true, announce = false, requestedProfile } = {}) {
    current = (index + featured.length) % featured.length;
    const profile = requestedProfile ?? featured[current];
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
        // Keep the previous scene opaque underneath so the blend never dips to black.
        const transition = incoming.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: fadeDuration,
          easing: 'ease-in-out',
        });
        transition.addEventListener('finish', () => outgoing.classList.remove('is-outgoing'), { once: true });
        animations.push(transition);
      }
    }

    name.textContent = `Featured fragrance · ${profile.name}`;
    headline.forEach((line, index) => { line.textContent = profile.headline[index]; });
    linkLabel.textContent = `Explore ${profile.name}’s notes`;
    notesTitle.textContent = `Inside ${profile.name}`;
    description.textContent = profile.description;
    noteTiers.forEach((tier, index) => { tier.textContent = profile.notes[index]; });
    source.href = profile.source;

    if (crossfade) {
      const keyframes = [{ opacity: .15, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }];
      const timing = { duration: fadeDuration, easing: 'ease-in-out' };
      animations.push(...textGroups.map((element) => element.animate(keyframes, timing)));
    }
    if (announce) announcement.textContent = `${profile.name}, fragrance ${current + 1} of ${featured.length}`;
  }

  function schedule() {
    clearTimeout(timer);
    if (visible && !motion.matches && !document.hidden && !holdingNotes && !banner.querySelector(':focus-visible')) {
      timer = setTimeout(() => {
        show(current + 1);
        schedule();
      }, interval);
    }
  }

  function showAristocrat() {
    const index = featured.indexOf(aristocrat);
    holdingNotes = true;
    show(index === -1 ? current : index, { requestedProfile: aristocrat });
    schedule();
  }

  show(0, { animate: false });
  schedule();
  controls.hidden = false;

  if ('IntersectionObserver' in window) {
    let preloaded = false;
    const observer = new IntersectionObserver(([entry]) => {
      const inView = entry.isIntersecting && entry.intersectionRatio >= .25;
      if (inView && !visible) holdingNotes = false;
      visible = inView;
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
    holdingNotes = false;
    show(current + direction, { announce: true });
    schedule();
  }

  previous.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  banner.addEventListener('focusin', schedule);
  banner.addEventListener('focusout', () => queueMicrotask(schedule));
  link.addEventListener('click', () => {
    holdingNotes = true;
    schedule();
  });
  document.querySelectorAll('.product-card a[href="#fragrance"]').forEach((anchor) => {
    anchor.addEventListener('click', showAristocrat);
  });
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', () => {
    if (motion.matches) finishTransition();
    schedule();
  });
})();
