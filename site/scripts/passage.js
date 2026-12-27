// A passage between two records. The page asks the passage service of the museum for names that begin with the typed
// letters, and for the shortest ties between the two that were chosen. Each part has three states with their own
// words: an answer, an answer with nothing, and a service that is away. Every record page is complete without it.
const root = document.documentElement;
const form = document.querySelector('[data-passage]');
const out = document.getElementById('passage');
const W = JSON.parse(form.dataset.words);
const TIES = JSON.parse(form.dataset.ties || '{}');
const ends = Object.fromEntries(['from', 'to'].map((key) => [key, { input: document.getElementById(`end-${key}`), list: document.getElementById(`ends-${key}`), chosen: null }]));

const say = (text, ...args) => text.replace(/\{(\d)\}/g, (_m, i) => String(args[Number(i)] ?? ''));
function el(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) if (v !== undefined && v !== '') e.setAttribute(k, v);
  e.append(...kids);
  return e;
}
const ask = (url) => fetch(url, { headers: { accept: 'application/json' } }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
const done = () => root.setAttribute('data-answered', '');

/** The names that begin with the typed letters, as buttons under the field. */
async function lookUp(key, typed) {
  const end = ends[key];
  if (typed.length < 2) { end.list.replaceChildren(); return; }
  const got = await ask(`/api/graph/search?q=${encodeURIComponent(typed)}`);
  if (end.input.value.trim() !== typed) return;
  if (!got) end.list.replaceChildren(el('p', {}, W['ends.away']));
  else if (!got.results?.length) end.list.replaceChildren(el('p', {}, W['ends.none']));
  else {
    end.list.replaceChildren(el('p', {}, W['ends.some']), ...got.results.slice(0, 8).map((r) => {
      const button = el('button', { type: 'button', class: 'choice' }, r.label);
      button.addEventListener('click', () => { end.chosen = { id: r.id, label: r.label }; end.input.value = r.label; end.list.replaceChildren(); });
      return button;
    }));
  }
  done();
}

/** The ties between the two chosen records, step by step. */
async function passage(from, to) {
  root.removeAttribute('data-answered');
  const got = await ask(`/api/graph/path?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`);
  const path = got?.paths?.[0];
  if (!got) out.replaceChildren(el('p', {}, W['passage.away']));
  else if (!got.found || !path) out.replaceChildren(el('p', {}, W['passage.none']));
  else {
    for (const [key, card] of [['from', got.from], ['to', got.to]]) if (card?.label) { ends[key].chosen = { id: card.id, label: card.label }; ends[key].input.value = card.label; }
    const first = path.nodes[0];
    const lastNode = path.nodes.at(-1);
    const n = path.steps.length;
    out.replaceChildren(el('p', {}, n === 1 ? say(W['passage.one'], first.label, lastNode.label) : say(W['passage.found'], first.label, lastNode.label, n)),
      el('ol', { class: 'steps' }, ...path.nodes.map((node, i) => {
        const step = path.steps[i - 1];
        const words = step ? (TIES[step.predicate]?.[step.forward ? 0 : 1] ?? step.predicate.replace(/_/g, ' ')) : '';
        return el('li', { class: 'strip' }, el('span', { class: 'strip-text' }, ...(words ? [el('span', { class: 'step-tie' }, words)] : []), el('a', { class: 'strip-name', href: `/${node.id}/` }, node.label)));
      })));
  }
  done();
}

function asked() {
  const q = new URLSearchParams(location.hash.slice(1));
  // A record page leads here with its own id behind "q=": the passage starts from that record.
  const from = q.get('from') ?? q.get('q');
  const to = q.get('to');
  if (from && q.get('name') && !ends.from.chosen) { ends.from.chosen = { id: from, label: q.get('name') }; ends.from.input.value = q.get('name'); }
  if (from && to) { passage(from, to); return; }
  for (const [letter, key] of [['a', 'from'], ['b', 'to']]) if (q.get(letter)) { ends[key].input.value = q.get(letter); lookUp(key, q.get(letter).trim()); }
}

for (const [key, end] of Object.entries(ends)) {
  let timer;
  end.input.addEventListener('input', () => {
    end.chosen = null;
    clearTimeout(timer);
    timer = setTimeout(() => lookUp(key, end.input.value.trim()), 250);
  });
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const { from, to } = ends;
  // An end that is typed and not chosen yet shows its names first.
  for (const [key, end] of Object.entries(ends)) if (!end.chosen) lookUp(key, end.input.value.trim());
  if (!from.chosen || !to.chosen) return;
  if (from.chosen.id === to.chosen.id) { out.replaceChildren(el('p', {}, W['passage.same'])); return; }
  const next = `#from=${from.chosen.id}&to=${to.chosen.id}`;
  if (location.hash === next) passage(from.chosen.id, to.chosen.id); else location.hash = next;
});
addEventListener('hashchange', asked);
asked();
