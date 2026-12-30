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

  lettering.lang = 'en';
  name.setAttribute('role', 'heading');
  name.setAttribute('aria-level', '1');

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
