(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const localize = (ja, en) => document.documentElement.lang === 'en' ? en : ja;
  const header = document.querySelector('.site-header');

  const chapterHeads = document.querySelectorAll('.chapter-heading:not([data-scroll-beam])');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-revealed');
        reveal.unobserve(entry.target);
      }
    }, { rootMargin:'0px 0px -4% 0px', threshold:.35 });
    chapterHeads.forEach(heading => reveal.observe(heading));
  }

  const updateHeaderOffset = () => {
    if (header) {
      document.documentElement.style.setProperty(
        '--header-offset',
        `${Math.ceil(header.getBoundingClientRect().height) + 22}px`
      );
    }
  };
  updateHeaderOffset();
  if (header && 'ResizeObserver' in window) {
    new ResizeObserver(updateHeaderOffset).observe(header);
  } else {
    window.addEventListener('resize', updateHeaderOffset, { passive: true });
  }

  // Re-align named sections below the sticky header after browser history restoration.
  window.addEventListener('popstate', () => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target || !target.matches('main > section')) return;
    requestAnimationFrame(() => target.scrollIntoView({ block: 'start', behavior: 'instant' }));
  });

  const nav = document.querySelector('.site-nav');
  const navLinks = nav ? Array.from(nav.querySelectorAll('a[href^="#"]')) : [];
  if (navLinks.length) {
    const sections = navLinks
      .map(link => {
        const id = decodeURIComponent(link.getAttribute('href').slice(1));
        const el = document.getElementById(id);
        return el ? { link, el } : null;
      })
      .filter(Boolean);

    let previousId;
    const setActive = activeId => {
      if (previousId === activeId) return;
      previousId = activeId;
      for (const { link, el } of sections) {
        if (el.id === activeId) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    };

    let spyTicking = false;
    const updateActiveSection = () => {
      spyTicking = false;
      const offset = (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 92) + 48;
      const nearBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24;

      if (nearBottom && sections.length) {
        setActive(sections[sections.length - 1].el.id);
        return;
      }

      let currentId = null;
      for (const { el } of sections) {
        if (el.getBoundingClientRect().top <= offset) {
          currentId = el.id;
        }
      }
      setActive(currentId);
    };

    const scheduleSpy = () => {
      if (!spyTicking) {
        spyTicking = true;
        requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', scheduleSpy, { passive: true });
    window.addEventListener('resize', scheduleSpy, { passive: true });
    document.addEventListener('portfolio:languagechange', scheduleSpy);
  }

  /* =========================================================
     10 Ripple micro-feedback on tactile primary buttons
     ========================================================= */
  if (!reducedMotion) {
    document.addEventListener('pointerdown', event => {
      const btn = event.target.closest?.('.contact-button, .copy-email-btn, .asset-button');
      if (!btn || event.button !== 0) return;
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.className = 'ui-ripple';
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
      btn.append(ripple);
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    });
  }

  /* =========================================================
     07 Toast + 08 Checkmark draw on Email Copy
     ========================================================= */
  let toastEl = null;
  let toastTimer = 0;

  function showToast(message) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'ui-toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.append(toastEl);
    }
    toastEl.innerHTML =
      `<svg class="check-svg check-circle" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.4 6.4 11.8 13 4.8"/></svg>` +
      `<span>${message}</span>`;
    requestAnimationFrame(() => toastEl.classList.add('is-visible'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl?.classList.remove('is-visible');
    }, 2200);
  }

  const copyBtn = document.querySelector('[data-copy-email]');
  if (copyBtn) {
    const email = copyBtn.getAttribute('data-copy-email');
    let resetTimer = 0;

    copyBtn.addEventListener('click', async () => {
      if (!email) return;
      let copied = false;
      try {
        await navigator.clipboard.writeText(email);
        copied = true;
      } catch (_) {
        const range = document.createRange();
        const emailEl = document.querySelector('.contact-email');
        if (emailEl) {
          range.selectNodeContents(emailEl);
          const sel = window.getSelection();
          sel?.removeAllRanges();
          sel?.addRange(range);
        }
      }

      copyBtn.classList.add('is-copied');
      copyBtn.innerHTML = copied
        ? `<svg class="check-svg" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.4 6.4 11.8 13 4.8"/></svg><span>${localize('完了', 'Done')}</span>`
        : localize('選択済み', 'Selected');

      showToast(copied ? localize('メールアドレスをコピーしました', 'Email address copied') : localize('メールアドレスを選択しました', 'Email address selected'));

      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        copyBtn.classList.remove('is-copied');
        copyBtn.textContent = localize('コピー', 'Copy');
      }, 2000);
    });
  }

  /* =========================================================
     18 Shared-element zoom: Archival Lightbox for research figures
     ========================================================= */
  const zoomableImages = Array.from(document.querySelectorAll('.publication-plate img'));
  if (zoomableImages.length) {
    zoomableImages.forEach(img => {
      img.setAttribute('data-zoomable', 'true');
      img.setAttribute('tabindex', '0');
      img.setAttribute('role', 'button');
      if (!img.getAttribute('aria-label') && img.alt) {
        img.setAttribute('aria-label', `${img.alt}（クリックで拡大）`);
      }
    });

    const openLightbox = sourceImg => {
      const fromRect = sourceImg.getBoundingClientRect();
      const overlay = document.createElement('div');
      overlay.className = 'figure-lightbox';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-label', sourceImg.alt || localize('図の拡大表示', 'Enlarged figure'));

      const inner = document.createElement('div');
      inner.className = 'figure-lightbox-inner';

      const stage = document.createElement('div');
      stage.className = 'figure-lightbox-stage';

      const clone = document.createElement('img');
      clone.src = sourceImg.currentSrc || sourceImg.src;
      clone.alt = sourceImg.alt || '';
      stage.append(clone);

      const bar = document.createElement('div');
      bar.className = 'figure-lightbox-bar';
      const cap = document.createElement('span');
      cap.textContent = sourceImg.alt || '';
      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'figure-lightbox-close';
      closeBtn.textContent = localize('閉じる (Esc)', 'Close (Esc)');
      bar.append(cap, closeBtn);

      inner.append(stage, bar);
      overlay.append(inner);
      document.body.append(overlay);

      const toRect = stage.getBoundingClientRect();
      const dx = fromRect.left + fromRect.width / 2 - (toRect.left + toRect.width / 2);
      const dy = fromRect.top + fromRect.height / 2 - (toRect.top + toRect.height / 2);
      const sx = Math.max(0.15, fromRect.width / Math.max(1, toRect.width));
      const sy = Math.max(0.15, fromRect.height / Math.max(1, toRect.height));

      if (!reducedMotion && toRect.width > 0) {
        stage.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
        stage.style.transition = 'none';
        requestAnimationFrame(() => {
          overlay.classList.add('is-open');
          stage.style.transition = 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)';
          stage.style.transform = 'translate(0, 0) scale(1, 1)';
        });
      } else {
        overlay.classList.add('is-open');
      }

      closeBtn.focus();

      let closed = false;
      const close = () => {
        if (closed) return;
        closed = true;
        document.removeEventListener('keydown', onKey);

        if (!reducedMotion) {
          const curFrom = sourceImg.getBoundingClientRect();
          const curTo = stage.getBoundingClientRect();
          const cdx = curFrom.left + curFrom.width / 2 - (curTo.left + curTo.width / 2);
          const cdy = curFrom.top + curFrom.height / 2 - (curTo.top + curTo.height / 2);
          const csx = Math.max(0.15, curFrom.width / Math.max(1, curTo.width));
          const csy = Math.max(0.15, curFrom.height / Math.max(1, curTo.height));
          overlay.classList.remove('is-open');
          stage.style.transition = 'transform 0.24s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s ease';
          stage.style.transform = `translate(${cdx}px, ${cdy}px) scale(${csx}, ${csy})`;
          stage.style.opacity = '0.2';
          setTimeout(() => {
            overlay.remove();
            sourceImg.focus({ preventScroll: true });
          }, 230);
        } else {
          overlay.remove();
          sourceImg.focus({ preventScroll: true });
        }
      };

      const onKey = event => {
        if (event.key === 'Escape') close();
      };
      document.addEventListener('keydown', onKey);
      closeBtn.addEventListener('click', close);
      overlay.addEventListener('click', event => {
        if (event.target === overlay) close();
      });
    };

    zoomableImages.forEach(img => {
      img.addEventListener('click', () => openLightbox(img));
      img.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openLightbox(img);
        }
      });
    });
  }

  /* =========================================================
     14 Smooth Accordion for <details class="code-disclosure">
     ========================================================= */
  const disclosures = Array.from(document.querySelectorAll('details.code-disclosure'));
  if (disclosures.length && !reducedMotion && 'animate' in Element.prototype) {
    disclosures.forEach(details => {
      const summary = details.querySelector('summary');
      if (!summary) return;
      let anim = null;

      summary.addEventListener('click', event => {
        event.preventDefault();
        if (anim) anim.cancel();

        const startHeight = details.offsetHeight;
        if (details.open) {
          const endHeight = summary.offsetHeight + 2;
          anim = details.animate(
            { height: [`${startHeight}px`, `${endHeight}px`] },
            { duration: 220, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
          );
          anim.onfinish = () => {
            details.open = false;
            anim = null;
          };
        } else {
          details.open = true;
          const endHeight = details.offsetHeight;
          anim = details.animate(
            { height: [`${startHeight}px`, `${endHeight}px`] },
            { duration: 260, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
          );
          anim.onfinish = () => {
            anim = null;
          };
        }
      });
    });
  }
})();
