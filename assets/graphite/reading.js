// Graphite uses the shared language switcher, which matches complete text nodes.
// Keep each Japanese label intact for lookup and restore the editor's break points
// only while that language is visible.
(() => {
  const root = document.documentElement;
  const labels = Array.from(document.querySelectorAll('[data-ja-parts]'), element => {
    const parts = [...element.childNodes];
    const text = document.createTextNode(element.textContent);
    element.replaceChildren(text);
    return {element, parts, text};
  });

  function groupNames(line) {
    // Separate only at author delimiters. Keep the existing emphasis on the owner.
    const self = line.querySelector('strong');
    const list = line.textContent.split(/(?<=，)|(?<=, )/);
    const names = list.map(value => {
      const name = document.createElement('span');
      name.className = 'author-name';
      if (self && value.startsWith(self.textContent)) {
        name.append(self, value.slice(self.textContent.length));
      } else {
        name.textContent = value;
      }
      return name;
    });
    line.replaceChildren(...names);
  }

  function typeset() {
    for (const {element, parts, text} of labels) {
      element.replaceChildren(...(root.lang === 'ja' ? parts : [element.dataset.en ?? text]));
    }
    document.querySelectorAll('.authors').forEach(groupNames);
  }

  document.addEventListener('DOMContentLoaded', () => {
    typeset();
    new MutationObserver(typeset).observe(root, {attributes: true, attributeFilter: ['lang']});
  }, {once:true});
})();
