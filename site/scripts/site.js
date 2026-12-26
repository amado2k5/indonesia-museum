// The script of every page of Tanah Air: the theme switch, and the fields that lead to the finding page.
// A page reads and works without it.
const root = document.documentElement;

// The theme switch is the last thing in the footer. It says the theme that is on, and keeps the choice on the device alone.
for (const button of document.querySelectorAll('[data-switch="theme"]')) {
  const word = button.textContent;
  const dark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches);
  const say = () => { button.textContent = `${word}: ${dark() ? button.dataset.dark : button.dataset.light}`; };
  button.addEventListener('click', () => {
    const next = dark() ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch { /* Storage can be blocked; the choice then lasts for this page. */ }
    say();
  });
  say();
  button.hidden = false;
}

// A field has no name, so no typed word goes to the host: the words stand behind the "#" of the address.
for (const form of document.querySelectorAll('form[data-find]')) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const typed = form.querySelector('input')?.value.trim() ?? '';
    location.assign(typed ? `/search/#q=${encodeURIComponent(typed)}` : '/search/');
  });
}
