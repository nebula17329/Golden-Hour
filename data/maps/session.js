(() => {
  'use strict';

  // Both arenas are built once at startup behind the loading screen. The game swaps between them
  // in place, so this file only tracks which one is live and how the menu should describe it.
  const hotelKicker = 'SOLSTICE HOTEL · SKY LOBBY · CITY CENTRE';
  const campKicker = 'TIMBER CAMP · PINE FOREST · MOUNTAIN TOP';
  const maps = {
    hotel: { name:'Solstice Hotel (Day)', kicker:hotelKicker },
    'hotel-night': { name:'Solstice Hotel (Night)', kicker:hotelKicker },
    'timber-camp-day': { name:'Timber Camp (Day)', kicker:campKicker },
    'timber-camp': { name:'Timber Camp (Night)', kicker:campKicker }
  };
  const ids = Object.keys(maps);
  const choices = [...ids, 'random'];
  const valid = id => Object.hasOwn(maps, id);
  const validChoice = id => choices.includes(id);
  const params = new URLSearchParams(location.search);
  const playing = params.has('play') || params.has('autostart');
  const capture = params.has('capture');
  const lan = params.has('lan') || document.documentElement.hasAttribute('data-solstice-lan');
  const requested = valid(params.get('map')) ? params.get('map') : (params.has('autostart') ? 'hotel' : null);
  let active = null, layout = 'full';
  // Crossfade a heading to new text instead of snapping (fade out, swap, fade in).
  const fadeText = (el, text) => {
    if (!el || el.dataset.text === text) return;
    el.dataset.text = text;
    clearTimeout(el.ghFade);
    if (!el.textContent.trim()) { el.textContent = text; return; }
    // A plain opacity fade (no movement). Fades always run, even when Windows animation effects are off.
    el.style.setProperty('transition', 'opacity .17s ease', 'important');
    el.style.opacity = '0';
    el.ghFade = setTimeout(() => { el.textContent = text; el.style.opacity = '1'; }, 170);
  };

  window.SolsticeMaps = {
    maps, ids, choices, valid, validChoice, playing, capture, lan, requested, requestedLayout: 'full',
    get id() { return active; },
    get layout() { return layout; },
    get activeName() { return active ? maps[active].name.toUpperCase() : ''; },
    choiceName: id => id === 'random' ? 'RANDOM' : maps[id].name.toUpperCase(),
    // Random picks one of the real arenas; anything else must already be a valid arena id.
    resolve: choice => valid(choice) ? choice : ids[Math.floor(Math.random() * ids.length)],
    other: id => ids[(ids.indexOf(id) + 1) % ids.length],
    setActive(id) {
      active = id;
      layout = 'full';
      document.body.dataset.arena = id;
      fadeText(document.querySelector('#pg-main .kicker'), maps[id].kicker);
    }
  };
})();
