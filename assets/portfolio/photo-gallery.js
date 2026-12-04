(() => {
  const nav = document.querySelector('.site-nav');
  if (nav) {
    const plate = document.createElement('span');
    plate.className = 'nav-plate';
    plate.setAttribute('aria-hidden', 'true');
    nav.prepend(plate);
    nav.classList.add('has-plate');

    let pointed = null;
    let placed = false;
    const alignPlate = () => {
      const link = pointed || nav.querySelector('a:focus-visible') || nav.querySelector('a[aria-current="location"]');
      if (!link) {
        plate.style.opacity = '0';
        placed = false;
        return;
      }
      if (!placed) plate.classList.remove('is-moving');
      plate.style.width = `${link.offsetWidth}px`;
      plate.style.transform = `translateX(${link.offsetLeft}px)`;
      plate.style.opacity = '1';
      if (!placed) {
        placed = true;
        requestAnimationFrame(() => plate.classList.add('is-moving'));
      }
    };
    nav.addEventListener('pointerover', event => {
      if (event.pointerType === 'touch') return;
      const link = event.target.closest('a');
      if (link && pointed !== link) { pointed = link; alignPlate(); }
    });
    nav.addEventListener('pointerleave', () => { pointed = null; alignPlate(); });
    nav.addEventListener('keydown', () => { pointed = null; alignPlate(); });
    nav.addEventListener('focusin', alignPlate);
    nav.addEventListener('focusout', () => requestAnimationFrame(alignPlate));
    new MutationObserver(alignPlate).observe(nav, { subtree:true, attributes:true, attributeFilter:['aria-current'] });
    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(alignPlate);
      observer.observe(nav);
      nav.querySelectorAll('a').forEach(link => observer.observe(link));
    } else window.addEventListener('resize', alignPlate, { passive:true });
    document.addEventListener('portfolio:languagechange', () => requestAnimationFrame(alignPlate));
    alignPlate();
  }

  const gallery = document.querySelector('[data-conference-carousel]');
  if (!gallery || gallery.hasAttribute('data-slideshow')) return;
  const track = gallery.querySelector('.conference-track');
  const slides = [...track.querySelectorAll('.conference-slide')];
  const prev = gallery.querySelector('[data-photo-prev]');
  const next = gallery.querySelector('[data-photo-next]');
  const announcement = gallery.querySelector('.photo-announcement');
  const englishAlt = [
    'Naruhiro Mega pointing to his poster at ROBOMECH 2026',
    'Naruhiro Mega addressing the audience at IEEE/ASME AIM 2026',
    'Naruhiro Mega giving a talk at IEEE SMC 2026',
    'Naruhiro Mega standing beside his poster at SI2025'
  ];
  const images = slides.map(slide => slide.querySelector('img'));
  const japaneseAlt = images.map(img => img.alt);
  const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)');
  const last = slides.length - 1;
  let current = 0;
  let requested = null;
  let idleTimer = 0;
  let width = track.clientWidth;
  let drag = null;
  const bounded = index => Math.max(0, Math.min(last, index));
  const visibleIndex = () => bounded(Math.round(track.scrollLeft / (track.clientWidth || 1)));
  const isEnglish = () => document.documentElement.lang === 'en';
  const setButtons = index => {
    prev.setAttribute('aria-disabled', String(index === 0));
    next.setAttribute('aria-disabled', String(index === last));
  };
  const announce = index => {
    const name = slides[index].querySelector('.conference-name').textContent;
    announcement.textContent = isEnglish()
      ? `${name}, photo ${index + 1} of ${slides.length}`
      : `${name}、${slides.length}枚中${index + 1}枚目`;
  };
  const updateLanguage = () => {
    const en = isEnglish();
    gallery.setAttribute('aria-label', en ? 'Conference photographs' : '学会での活動風景');
    track.setAttribute('aria-label', en ? 'Conference photos. Swipe or use the left and right arrow keys.' : '学会写真。左右の矢印キーまたはスワイプで切り替え');
    prev.setAttribute('aria-label', en ? 'Previous conference photo' : '前の学会写真');
    next.setAttribute('aria-label', en ? 'Next conference photo' : '次の学会写真');
    images.forEach((img, i) => { img.alt = en ? englishAlt[i] : japaneseAlt[i]; });
    if (announcement.textContent) announce(current);
  };

  const settle = () => {
    if (drag) return;
    const index = visibleIndex();
    const changed = current !== index;
    current = index;
    requested = null;
    setButtons(index);
    if (changed) announce(index);
  };
  const go = (index, animate = true) => {
    requested = bounded(index);
    setButtons(requested);
    track.scrollTo({ left:requested * track.clientWidth, behavior:animate && !prefersReduced.matches ? 'smooth' : 'instant' });
    clearTimeout(idleTimer);
    idleTimer = setTimeout(settle, 180);
  };
  const step = delta => go((requested ?? visibleIndex()) + delta);
  prev.addEventListener('click', () => { if (prev.getAttribute('aria-disabled') !== 'true') step(-1); });
  next.addEventListener('click', () => { if (next.getAttribute('aria-disabled') !== 'true') step(1); });
  track.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'ArrowLeft') step(-1);
    else if (event.key === 'ArrowRight') step(1);
    else go(event.key === 'Home' ? 0 : last);
  });
  track.addEventListener('scroll', () => {
    if (requested === null) setButtons(visibleIndex());
    clearTimeout(idleTimer);
    idleTimer = setTimeout(settle, 135);
  }, { passive:true });

  // Touch and trackpads use the browser's own two-axis gesture handling.
  // Mouse dragging opts in only once the gesture is clearly horizontal.
  track.addEventListener('pointerdown', event => {
    requested = null;
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    drag = { id:event.pointerId, x:event.clientX, y:event.clientY, offset:track.scrollLeft, start:visibleIndex(), moving:false };
    track.setPointerCapture(event.pointerId);
  });
  track.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    if (!drag.moving) {
      if (Math.abs(dx) < 6 || Math.abs(dx) <= Math.abs(event.clientY - drag.y)) return;
      drag.moving = true;
      track.classList.add('is-dragging');
    }
    track.scrollLeft = drag.offset - dx;
  });
  const endDrag = event => {
    if (!drag || drag.id !== event.pointerId) return;
    const gesture = drag;
    drag = null;
    if (!gesture.moving) return;
    const distance = track.scrollLeft - gesture.offset;
    let target = visibleIndex();
    if (target === gesture.start && Math.abs(distance) > Math.min(60, track.clientWidth * .18)) {
      target += Math.sign(distance);
    }
    track.classList.remove('is-dragging');
    go(target);
  };
  track.addEventListener('pointerup', endDrag);
  track.addEventListener('pointercancel', endDrag);
  track.addEventListener('lostpointercapture', endDrag);
  track.addEventListener('wheel', () => { requested = null; }, { passive:true });
  const onResize = () => {
    if (track.clientWidth === width) return;
    width = track.clientWidth;
    go(requested ?? current, false);
  };
  if ('ResizeObserver' in window) new ResizeObserver(onResize).observe(track);
  else window.addEventListener('resize', onResize, { passive:true });
  document.addEventListener('portfolio:languagechange', updateLanguage);
  updateLanguage();
  setButtons(current);
  gallery.querySelector('.photo-controls').hidden = false;
  gallery.classList.add('is-ready');
})();
