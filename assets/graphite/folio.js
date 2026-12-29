// Turn this edition's existing short name into a single display line.
(() => {
  if (!document.documentElement.hasAttribute('data-folio')) return;

  const home = document.querySelector('.site-title');
  const brand = document.createElement('span');
  brand.textContent = home.lastChild.textContent.trim();
  home.lastChild.replaceWith(brand);
  home.setAttribute('aria-label', brand.textContent);

  const name = document.createElement('div');
  name.className = 'nameplate page-width';
  name.setAttribute('aria-hidden', 'true');
  const lettering = document.createElement('span');
  lettering.textContent = brand.textContent;
  name.append(lettering);
  document.querySelector('.profile').before(name);

  // Draw the two peaks of the M as a bundle of vibrating strings.
  const ns = 'http://www.w3.org/2000/svg';
  const mark = document.createElementNS(ns, 'svg');
  mark.setAttribute('viewBox', '0 0 296 122');
  mark.setAttribute('focusable','false');
  for (let line=0; line<26; line++) {
    const t = line/25, x = 42*t;
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', [
      'M0 75',
      'C', 42+x*.23,75, 47+x,7+67*t, 76+x,7+67*t,
      'C', 103+x,7+67*t, 118+x*.57,113-54*t, 145+x*.57,113-54*t,
      'C', 171+x*.57,113-54*t, 177+x*.81,12+46*t, 203+x*.81,12+46*t,
      'C', 232+x*.81,12+46*t, 250+x*.38,75, 296,75
    ].join(' '));
    mark.append(path);
  }
  name.append(mark);

  // The site name remains available on scrolling back from the index.
  new IntersectionObserver(([entry]) => {
    document.documentElement.toggleAttribute('data-past-name', !entry.isIntersecting);
  }, {rootMargin: '-70px 0px 0px 0px'}).observe(name);

  // Show the date only at the beginning of each run, retaining a date on
  // every individual entry for assistive technology.
  let year = '';
  for (const date of document.querySelectorAll('.awards-list .year')) {
    const same = date.textContent === year;
    date.parentElement.toggleAttribute('data-same-year', same);
    year = date.textContent;
  }
})();
