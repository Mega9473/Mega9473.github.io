(() => {
  const root = document.documentElement;
  const image = document.querySelector('.profile-portrait img');

  function updatePortraitLabel() {
    const en = root.lang === 'en';
    image.alt = en ? 'Naruhiro Mega presenting his research at a conference' : '学会で研究内容を説明する妻鹿成紘';
  }
  updatePortraitLabel();
  new MutationObserver(updatePortraitLabel).observe(root, {attributes: true, attributeFilter: ['lang']});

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
