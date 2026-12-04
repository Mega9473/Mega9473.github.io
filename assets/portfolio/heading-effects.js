(() => {
  const headings = [...document.querySelectorAll('[data-scroll-beam]')];
  if (!headings.length) return;

  function refreshLettering() {
    for (const heading of headings) {
      const original = heading.querySelector('.beam-layout');
      const copy = original.cloneNode(true);
      copy.classList.add('beam-copy');
      copy.setAttribute('aria-hidden', 'true');
      copy.inert = true;
      copy.removeAttribute('id');
      copy.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
      const previous = heading.querySelector('.beam-copy');
      if (previous) previous.replaceWith(copy);
      else heading.append(copy);
      heading.classList.add('has-scroll-beam');
    }
  }
  refreshLettering();
  document.addEventListener('portfolio:languagechange', refreshLettering);

  const header = document.querySelector('.site-header');
  const mode = document.body.getAttribute('data-reversible-headings');
  if (mode === 'threshold') {
    const positionRatio = 0.38;
    let scheduledFrame = 0;

    function updateHeadings() {
      scheduledFrame = 0;
      const headerEdge = header?.getBoundingClientRect().bottom ?? 0;
      const readingLine = headerEdge + (innerHeight - headerEdge) * positionRatio;
      const atPageTop = scrollY <= 0;

      for (const heading of headings) {
        const { top, height } = heading.getBoundingClientRect();
        const hasCrossed = top + height / 2 <= readingLine;
        heading.toggleAttribute('data-lit', !atPageTop && hasCrossed);
      }
    }

    function requestUpdate() {
      if (!scheduledFrame) scheduledFrame = requestAnimationFrame(updateHeadings);
    }

    addEventListener('scroll', requestUpdate, { passive: true });
    addEventListener('resize', requestUpdate, { passive: true });
    addEventListener('pageshow', requestUpdate);
    document.addEventListener('toggle', requestUpdate, true);
    document.addEventListener('portfolio:languagechange', requestUpdate);
    requestUpdate();
    return;
  }

  const reversible = mode !== null;
  const pending = new Set(headings);
  let frame = 0;
  let lastScrollPosition = 0;

  function illuminateVisibleHeadings() {
    frame = 0;
    const position = Math.max(0, scrollY);
    const distance = position - lastScrollPosition;
    if (reversible && Math.abs(distance) < 6 && position > 0) return;
    lastScrollPosition = position;

    const show = distance > 0 && position > 2;
    const candidates = reversible ? headings : pending;
    const upperEdge = header?.getBoundingClientRect().bottom ?? 0;
    const lowerEdge = innerHeight * .88;
    for (const heading of candidates) {
      const bounds = heading.getBoundingClientRect();
      if (bounds.top < lowerEdge && bounds.bottom > upperEdge) {
        if (reversible) heading.toggleAttribute('data-lit', show);
        else {
          heading.dataset.lit = '';
          pending.delete(heading);
        }
      }
    }
    if (!reversible && !pending.size) removeEventListener('scroll', queueIllumination);
  }

  function queueIllumination() {
    if (!frame && (scrollY > 2 || (reversible && lastScrollPosition > 0))) {
      frame = requestAnimationFrame(illuminateVisibleHeadings);
    }
  }

  addEventListener('scroll', queueIllumination, { passive: true });
  // Opening a link to a section can start the page below the introduction.
  if (location.hash) addEventListener('pageshow', queueIllumination, { once: true });
})();
