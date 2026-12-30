(() => {
  const duration = 360;
  let frame = 0;
  const header = document.querySelector('.site-header');
  const updateHeaderOffset = () => {
    document.documentElement.style.setProperty('--layout-width', document.documentElement.clientWidth + 'px');
    if (header) document.documentElement.style.setProperty('--header-offset', `${Math.ceil(header.getBoundingClientRect().height) + 24}px`);
  };
  updateHeaderOffset();
  if (header && 'ResizeObserver' in window) new ResizeObserver(updateHeaderOffset).observe(header);
  else window.addEventListener('resize', updateHeaderOffset, {passive: true});

  const cancel = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  };

  function scrollPage(top, {onArrival, ease = t => 1 - (1 - t) ** 3} = {}) {
    cancel();
    const start = window.scrollY;
    const limit = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const end = Math.max(0, Math.min(limit, top));

    const finish = () => {
      frame = 0;
      window.scrollTo(0, end);
      onArrival?.();
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || Math.abs(end - start) < 2) {
      finish();
      return;
    }

    let started;
    const step = now => {
      if (started === undefined) started = now;
      const progress = Math.min(1, (now - started) / duration);
      window.scrollTo(0, start + (end - start) * ease(progress));
      if (progress < 1) frame = requestAnimationFrame(step);
      else finish();
    };
    frame = requestAnimationFrame(step);
  }

  document.addEventListener('click', event => {
    const link = event.target.closest?.('.site-header a[href^="#"]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const hash = link.getAttribute('href');
    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!target) return;

    event.preventDefault();
    const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const onArrival = () => {
      if (window.location.hash !== hash) {
        try { history.pushState(null, '', hash); } catch (_) { /* Some embedded previews restrict history. */ }
      }
      target.focus({preventScroll: true});
    };
    scrollPage(window.scrollY + target.getBoundingClientRect().top - offset, {onArrival});
  });

  // The button has already toggled by the time the click bubbles here.
  // Measure the full content while its visible height is still animating.
  document.addEventListener('click', event => {
    const toggle = event.target.closest?.('.paper-toggle');
    if (!toggle || event.defaultPrevented) return;
    cancel();
    if (toggle.getAttribute('aria-expanded') !== 'true') return;
    const item = toggle.closest('.publication-item, .coauthored-item');
    const inner = item.querySelector('.paper-inner');
    const top = item.getBoundingClientRect().top;
    const edge = header.getBoundingClientRect().bottom;
    const gap = top - edge;
    const bottom = inner.getBoundingClientRect().top + inner.scrollHeight;
    const clipped = bottom - window.innerHeight;
    if (gap >= -2 && (gap <= 36 || clipped <= 0)) return;

    // Align a long paper with the bar. For a short entry or a clipped last
    // line, leave the surrounding list in view and reveal just the missing part.
    const available = window.innerHeight - edge;
    const longPaper = bottom - top > available * .55 && clipped > available * .08;
    const shift = gap < 0 || longPaper ? gap : Math.min(gap, clipped + 32);
    scrollPage(window.scrollY + shift, {ease: t => t * t * (3 - 2 * t)});
  });

  window.addEventListener('wheel', cancel, {passive: true});
  window.addEventListener('touchstart', cancel, {passive: true});
  window.addEventListener('pointerdown', cancel, {passive: true});
  window.addEventListener('hashchange', cancel);
  window.addEventListener('keydown', event => {
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ', 'Escape', 'Tab'].includes(event.key)) cancel();
  });
})();
