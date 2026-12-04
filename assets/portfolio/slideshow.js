(() => {
  const gallery = document.querySelector('[data-conference-carousel][data-slideshow]');
  if (!gallery) return;

  const track = gallery.querySelector('.conference-track');
  const slides = [...track.querySelectorAll('.conference-slide')];
  const dots = [...gallery.querySelectorAll('[data-slide-index]')];
  const rotation = gallery.querySelector('[data-rotation]');
  const caption = gallery.querySelector('.slide-caption');
  const live = gallery.querySelector('.photo-announcement');
  const count = slides.length;
  if (count < 2 || count !== dots.length) return;

  const names = slides.map(slide => slide.querySelector('.conference-name').textContent.trim());
  const images = slides.map(slide => slide.querySelector('img'));
  const paperLinks = slides.map(slide => slide.querySelector('a.photo-paper-link'));
  for (const link of paperLinks) {
    if (link) link.draggable = false;
  }
  const japaneseAlts = images.map(image => image.alt);
  const englishAlts = [
    'Naruhiro Mega explaining his poster at ROBOMECH 2026',
    'Naruhiro Mega addressing the audience at IEEE/ASME AIM 2026',
    'Naruhiro Mega presenting at IEEE SMC 2026',
    'Naruhiro Mega beside his poster at SI2025'
  ];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const english = () => document.documentElement.lang === 'en';

  // A single duplicate makes the last-to-first movement exactly one photo wide.
  const copy = slides[0].cloneNode(true);
  copy.classList.replace('conference-slide', 'slide-loop-copy');
  copy.setAttribute('data-loop-copy', '');
  copy.setAttribute('aria-hidden', 'true');
  copy.inert = true;
  copy.querySelector('img').alt = '';
  const copyLink = copy.querySelector('a.photo-paper-link');
  if (copyLink) {
    copyLink.removeAttribute('href');
    copyLink.tabIndex = -1;
  }
  copy.querySelector('figcaption')?.remove();
  track.append(copy);

  let selected = 0;
  let destination = null;
  let width = track.clientWidth;
  let inView = false;
  let hoverHold = false;
  let rotating = !reducedMotion.matches;
  let timer;
  let settleTimer;
  let drag;
  let blockDragClick = false;
  let announceOnSettle = false;
  const visibleSlot = () => Math.max(0, Math.min(count, Math.round(track.scrollLeft / (track.clientWidth || 1))));
  const realIndex = slot => slot % count;

  function show(index) {
    const focusedLink = paperLinks.indexOf(document.activeElement);
    selected = index;
    caption.textContent = names[index];
    if (caption.matches('a') && paperLinks[index]) {
      caption.setAttribute('href', paperLinks[index].getAttribute('href'));
    }
    slides[index].setAttribute('aria-hidden', 'false');
    if (focusedLink >= 0 && focusedLink !== index) {
      (paperLinks[index] || track).focus({ preventScroll: true });
    }
    dots.forEach((dot, i) => {
      if (i === index) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
      slides[i].setAttribute('aria-hidden', String(i !== index));
      if (paperLinks[i]) paperLinks[i].tabIndex = i === index ? 0 : -1;
    });
  }

  function updateRotationLabel() {
    const label = english()
      ? (rotating ? 'Pause slideshow' : 'Play slideshow')
      : (rotating ? '自動再生を一時停止' : '自動再生を開始');
    rotation.dataset.paused = String(!rotating);
    rotation.setAttribute('aria-label', label);
    rotation.title = label;
  }

  function updateLanguage() {
    const en = english();
    gallery.setAttribute('aria-label', en ? 'Conference photographs' : '学会での活動風景');
    gallery.setAttribute('aria-roledescription', en ? 'carousel' : 'スライドショー');
    track.setAttribute('aria-label', en ? 'Conference photographs. Swipe or use the left and right arrow keys.' : '学会写真。スワイプまたは左右の矢印キーで切り替え');
    gallery.querySelector('.slide-dots').setAttribute('aria-label', en ? 'Choose a photograph' : '写真を選択');
    dots.forEach((dot, i) => {
      dot.setAttribute('aria-label', en ? 'Show ' + names[i] : names[i] + 'を表示');
      images[i].alt = en ? (englishAlts[i] || names[i]) : japaneseAlts[i];
      paperLinks[i]?.setAttribute('aria-label', en
        ? 'View the ' + names[i] + ' presentation details'
        : names[i] + 'の発表詳細を見る');
    });
    live.textContent = '';
    updateRotationLabel();
  }

  function settle() {
    if (drag?.moving || !track.clientWidth) return;
    clearTimeout(settleTimer);
    const slot = visibleSlot();
    const index = realIndex(slot);
    // Touch input and a short flick can finish at a different point from the request.
    if (slot === count) track.scrollTo({ left: 0, behavior: 'instant' });
    destination = null;
    show(index);
    if (announceOnSettle) {
      live.textContent = english()
        ? names[index] + ', photo ' + (index + 1) + ' of ' + count
        : names[index] + '、' + count + '枚中' + (index + 1) + '枚目';
    }
    announceOnSettle = false;
  }

  function move(slot, animate = true, announce = false) {
    const target = Math.max(0, Math.min(count, slot));
    destination = target;
    announceOnSettle = announce;
    const smooth = animate && !reducedMotion.matches;
    track.scrollTo({ left: target * track.clientWidth, behavior: smooth ? 'smooth' : 'instant' });
    clearTimeout(settleTimer);
    if (smooth) settleTimer = setTimeout(settle, 210);
    else settle();
  }

  function schedule() {
    clearTimeout(timer);
    if (!rotating || hoverHold || !inView || document.hidden) return;
    timer = setTimeout(() => {
      move(selected + 1);
      schedule();
    }, 6000);
  }

  function setRotating(value) {
    rotating = value;
    updateRotationLabel();
    schedule();
  }

  function manualInput() {
    setRotating(false);
    announceOnSettle = true;
  }

  dots.forEach((dot, i) => dot.addEventListener('click', () => {
    manualInput();
    move(i === 0 && selected === count - 1 ? count : i, true, true);
  }));
  rotation.addEventListener('click', () => {
    // An explicit start takes effect even while the pointer or keyboard focus stays here.
    hoverHold = false;
    setRotating(!rotating);
  });
  gallery.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
      hoverHold = true;
      schedule();
    }
  });
  gallery.addEventListener('pointerleave', () => { hoverHold = false; schedule(); });
  gallery.addEventListener('focusin', event => {
    if (event.target.matches(':focus-visible')) setRotating(false);
  });

  track.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
        !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    manualInput();
    const current = realIndex(destination ?? visibleSlot());
    if (event.key === 'Home') move(0, true, true);
    else if (event.key === 'End') move(count - 1, true, true);
    else if (event.key === 'ArrowRight') move(current + 1, true, true);
    else if (current > 0) move(current - 1, true, true);
    else {
      track.scrollTo({ left: count * track.clientWidth, behavior: 'instant' });
      move(count - 1, true, true);
    }
  });
  track.addEventListener('scroll', () => {
    clearTimeout(settleTimer);
    if (!drag?.moving) settleTimer = setTimeout(settle, 140);
  }, { passive: true });

  // Touch and trackpads use native two-axis gestures; a mouse can drag the same track.
  track.addEventListener('pointerdown', event => {
    if (!event.isPrimary) return;
    blockDragClick = false;
    if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    manualInput();
    destination = null;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, left: track.scrollLeft, slot: visibleSlot(), moving: false };
  });
  track.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId) return;
    const offset = event.clientX - drag.x;
    const vertical = event.clientY - drag.y;
    if (event.pointerType !== 'mouse') {
      if (Math.max(Math.abs(offset), Math.abs(vertical)) > 8) blockDragClick = true;
      return;
    }
    if (!drag.moving) {
      if (Math.abs(offset) < 6 || Math.abs(offset) <= Math.abs(vertical)) return;
      blockDragClick = true;
      drag.moving = true;
      track.setPointerCapture(event.pointerId);
      clearTimeout(settleTimer);
      track.classList.add('is-dragging');
    }
    track.scrollLeft = drag.left - offset;
  });
  function endDrag(event) {
    if (!drag || drag.id !== event.pointerId) return;
    const gesture = drag;
    drag = null;
    if (event.type === 'pointercancel') blockDragClick = true;
    if (!gesture.moving) return;
    const distance = track.scrollLeft - gesture.left;
    let slot = visibleSlot();
    if (slot === gesture.slot && Math.abs(distance) > Math.min(60, width * .18)) slot += Math.sign(distance);
    track.classList.remove('is-dragging');
    move(slot, true, true);
  }
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
  track.addEventListener('lostpointercapture', endDrag);
  track.addEventListener('click', event => {
    if (blockDragClick && event.detail > 0 && event.target.closest('a.photo-paper-link')) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, true);
  track.addEventListener('wheel', event => {
    if (event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
      manualInput();
      destination = null;
    }
  }, { passive: true });

  function onResize() {
    if (!track.clientWidth || width === track.clientWidth) return;
    width = track.clientWidth;
    move(realIndex(destination ?? selected), false);
  }
  if ('ResizeObserver' in window) new ResizeObserver(onResize).observe(track);
  else window.addEventListener('resize', onResize, { passive: true });
  function updateVisibility() {
    const rect = track.getBoundingClientRect();
    const visibleHeight = Math.min(innerHeight, rect.bottom) - Math.max(0, rect.top);
    const next = visibleHeight >= rect.height * .25 && rect.height > 0;
    if (inView !== next) { inView = next; schedule(); }
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      const next = entry.isIntersecting && entry.intersectionRatio >= .25;
      if (inView !== next) { inView = next; schedule(); }
    }, { threshold: [0, .25] }).observe(track);
  } else {
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility, { passive: true });
  }
  document.addEventListener('visibilitychange', schedule);
  reducedMotion.addEventListener('change', event => {
    if (event.matches) setRotating(false);
  });
  document.addEventListener('portfolio:languagechange', updateLanguage);
  updateLanguage();
  show(0);
  gallery.querySelector('.slide-footer').hidden = false;
  gallery.classList.add('is-ready');
  updateVisibility();
})();
