// The page of a voyage: the mark of the harbour that is in view on the chart. The list of harbours is complete without
// this script; where the browser cannot watch what is in view, the page says so once.
const line = document.querySelector('p.in-view');
const strips = [...document.querySelectorAll('.harbour[data-harbour]')];
if (line && strips.length) {
  const W = JSON.parse(line.dataset.words);
  line.hidden = false;
  if (!('IntersectionObserver' in window)) line.textContent = W.off;
  else {
    const seen = new Set();
    const show = () => {
      const first = strips.find((s) => seen.has(s));
      for (const mark of document.querySelectorAll('.chart-mark[data-mark]')) mark.toggleAttribute('data-in-view', Boolean(first) && mark.dataset.mark === first.dataset.harbour);
      line.textContent = first ? W.some.replace('{0}', first.querySelector('.strip-name')?.textContent ?? '') : W.none;
    };
    const watch = new IntersectionObserver((entries) => {
      for (const e of entries) { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); }
      show();
    }, { rootMargin: '-35% 0px -35% 0px' });
    for (const s of strips) watch.observe(s);
    show();
  }
}
