(() => {
  const root = document.documentElement;
  const image = document.querySelector('.profile-portrait img');

  function updatePortraitLabel() {
    const en = root.lang === 'en';
    image.alt = en ? 'Naruhiro Mega presenting his research at a conference' : '学会で研究内容を説明する妻鹿成紘';
  }
  updatePortraitLabel();
  new MutationObserver(updatePortraitLabel).observe(root, {attributes: true, attributeFilter: ['lang']});

  // Toggling the profile changes the video height and the wrapping of paper titles.
  const profile = document.querySelector('.profile');
  const header = document.querySelector('.home-header');
  const desktop = matchMedia('(min-width:981px) and (min-height:560px)');
  const toggle = document.createElement('button');
  profile.id = 'profile';
  toggle.type = 'button';
  toggle.className = 'profile-toggle';
  toggle.setAttribute('aria-controls', profile.id);
  const edgeControl = root.dataset.look === 'graphite';
  if (edgeControl) {
    toggle.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">'
      + '<path d="M15 5.5 8.5 12l6.5 6.5"/></svg>';
    header.before(toggle);
  } else {
    toggle.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round">'
      + '<path d="M3.5 4v16"/><path class="toggle-direction" d="M21 12H8m6-6-6 6 6 6"/></svg>'
      + '<span class="toggle-hide"></span><span class="toggle-show"></span>';
    header.querySelector('nav').before(toggle);
  }

  let closed = false;
  function renderProfile() {
    const expanded = !desktop.matches || !closed;
    const english = root.lang === 'en';
    const hide = english ? 'Hide profile' : 'プロフィールを閉じる';
    const show = english ? 'Show profile' : 'プロフィールを開く';
    root.toggleAttribute('data-profile-closed', !expanded);
    profile.inert = !expanded;
    document.querySelector('.nameplate').setAttribute('aria-hidden', String(expanded));
    toggle.setAttribute('aria-expanded', String(expanded));
    toggle.setAttribute('aria-label', expanded ? hide : show);
    if (!edgeControl) {
      toggle.querySelector('.toggle-hide').textContent = hide;
      toggle.querySelector('.toggle-show').textContent = show;
    }
  }

  // Anchor to the text or figure just below the sticky header, even in an open paper.
  function readingPosition() {
    if (scrollY < 2) return null;
    const line = header.getBoundingClientRect().bottom + 24;
    let best = null;
    let distance = Infinity;
    const markers = document.querySelectorAll(
      '.profile-demo, .selected-awards, .selected-awards li, main .section, main h2, '
      + '.publication, .publication h3, .paper-inner > *, .coauthored-item, .award-row, '
      + '.experience-row, .qualification-row, .group-heading, .research-files, .skill-entry, .app-card, .contact-actions'
    );
    for (const el of markers) {
      const rect = el.getBoundingClientRect();
      if (!rect.height || rect.bottom < header.offsetHeight || rect.top > innerHeight) continue;
      const delta = Math.abs(rect.top - line);
      if (delta < distance) {
        best = {el, top: rect.top};
        distance = delta;
      }
    }
    return best;
  }

  // Measure the current frame before cancelling a previous move. A second press
  // can then reverse the motion from wherever the video and text actually are.
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const moving = new Set();
  const cover = document.querySelector('.cover-field');
  const logo = header.querySelector('.site-title svg');
  // Carry the ink change across the M at the same position as the sliding edge.
  const movingInk = logo.firstElementChild.cloneNode();
  movingInk.classList.add('moving-ink');
  logo.append(movingInk);
  function logoFrame() {
    const {left,width}=logo.getBoundingClientRect();
    const edge=cover.getBoundingClientRect().left;
    const right = 100 * (1 - (edge-left)/width);
    return {clipPath: 'inset(-10% ' + right + '% -10% -10%)'};
  }
  const pieces = [
    '.cover-field', '.nameplate', '.nameplate span', '.relief', '.profile-demo', '.selected-awards', 'main > .section', '.site-footer',
    '.section-heading > p', '.publication-item', '.paper-toggle > svg', '.paper-inner > *',
    '.publication-visual .zoom', '.image-credit', '.coauthored-item', '.award-row', '.award-link',
    '.experience-row', '.qualification-row', '.research-files', '.research-files summary svg',
    '.skill-entry', '.app-card', '.site-footer p:last-child',
    ...(edgeControl ? ['.profile-toggle', '.site-title', '.home-header nav a', '.language-switch'] : [])
  ].join(', ');

  function settle() {
    moving.forEach(animation => animation.cancel());
    moving.clear();
    root.removeAttribute('data-profile-moving');
  }

  function panelFrame(el, pseudo) {
    const {transform, opacity} = getComputedStyle(el, pseudo);
    return {transform, opacity, visibility: 'visible'};
  }

  function measureMotion() {
    const before = new Map();
    document.querySelectorAll(pieces).forEach(el => before.set(el, el.getBoundingClientRect()));
    const panels = [[profile, null]];
    if (window.KeyframeEffect && 'pseudoElement' in KeyframeEffect.prototype) {
      panels.push([header, '::before'], [document.body, '::before']);
    }
    return {before, ink:logoFrame(), panels: panels.map(([el, pseudo]) => ({el, pseudo, from: panelFrame(el, pseudo)}))};
  }

  function moveContent({before, ink, panels}) {
    // Reserve the final row heights once. Resize the player itself so native
    // controls keep their size, and let the award arrows follow its right edge.
    const timing = {duration: closed ? 260 : 320, easing: 'cubic-bezier(.22,.75,.22,1)'};
    const shifts = new Map();
    // Share one clock with the backdrop, including during a rapid reversal.
    const moves = panels.map(part => ({...part, to: panelFrame(part.el, part.pseudo)}));
    moves.push({el:movingInk, from:ink, to:logoFrame()});
    for (const [el, start] of before) {
      const end = el.getBoundingClientRect();
      if (!start.width || !end.width || Math.min(start.top, end.top) > innerHeight ||
          (Math.max(start.bottom, end.bottom) < header.offsetHeight && !header.contains(el))) continue;
      const x = start.left - end.left;
      const y = start.top - end.top;
      const parent = shifts.get(el.parentElement.closest(pieces));
      shifts.set(el, {x, y});
      const dx = x - (parent?.x || 0);
      const dy = y - (parent?.y || 0);
      if (el.matches('.cover-field, .nameplate span, .relief')) {
        const from = {transform: `translate(${dx}px, ${dy}px) scale(${start.width/end.width}, ${start.height/end.height})`};
        moves.push({el, from, to: {transform: 'none'}});
        continue;
      }
      const resize = el.matches('.selected-awards') || (edgeControl && el.matches('.profile-demo'));
      const scale = !resize && el.matches('.profile-demo, .zoom') ? start.width / end.width : 1;
      if (Math.abs(dx) + Math.abs(dy) < .5 && scale === 1 && !resize) continue;
      const from = {transform: `translate(${dx}px, ${dy}px) scale(${scale})`};
      const to = {transform: 'none'};
      if (resize) {
        from.width = start.width + 'px';
        to.width = end.width + 'px';
        from.height = to.height = end.height + 'px';
      }
      moves.push({el, from, to});
    }
    root.setAttribute('data-profile-moving', '');
    for (const {el, from, to, pseudo} of moves) {
      const animation = el.animate([from, to], pseudo ? {...timing, pseudoElement: pseudo} : timing);
      moving.add(animation);
      animation.onfinish = () => {
        moving.delete(animation);
        if (!moving.size) root.removeAttribute('data-profile-moving');
      };
    }
  }

  toggle.addEventListener('click', () => {
    if (!desktop.matches) return;
    const motion = !reduce.matches && typeof profile.animate === 'function' ? measureMotion() : null;
    settle();
    const atEnd = root.scrollHeight - innerHeight - scrollY < 2;
    const position = readingPosition();
    closed = !closed;
    renderProfile();
    if (atEnd) {
      scrollTo({top: root.scrollHeight, behavior: 'instant'});
    } else if (position) {
      const delta = position.el.getBoundingClientRect().top - position.top;
      // Round half pixels symmetrically so repeated toggles cannot creep down the page.
      const shift = Math.sign(delta) * Math.round(Math.abs(delta));
      scrollBy({top: shift, behavior: 'instant'});
    }
    if (motion) moveContent(motion);
  });
  addEventListener('resize', settle, {passive: true});
  reduce.addEventListener('change', settle);
  desktop.addEventListener('change', renderProfile);
  new MutationObserver(() => { settle(); renderProfile(); }).observe(root, {attributes:true, attributeFilter:['lang']});
  renderProfile();

  // Keep the existing return links on all five detail pages useful.
  const files = document.getElementById('skills');
  function revealFiles() {
    if (location.hash !== '#skills') return;
    files.open = true;
    files.scrollIntoView({block:'start', behavior:'instant'});
  }
  addEventListener('hashchange', revealFiles);
  revealFiles();
  let printOpen;
  addEventListener('beforeprint', () => {
    printOpen = files.open;
    files.open = true;
  });
  addEventListener('afterprint', () => { files.open = printOpen; });
})();
