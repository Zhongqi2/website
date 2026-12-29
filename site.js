const root = document.documentElement;
const toggle = document.querySelector('#theme');

function setTheme(theme) {
  root.dataset.theme = theme;
  toggle.setAttribute('aria-pressed', theme === 'dark');
}

setTheme(root.dataset.theme || 'dark');
toggle.addEventListener('click', () => {
  setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
});

const filters = document.querySelector('#filters');
function showPapers(filter) {
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', button.dataset.filter === filter);
  }
  for (const paper of document.querySelectorAll('.additional')) {
    paper.hidden = filter === 'selected';
  }
}
filters.hidden = false;
for (const button of filters.children) {
  button.addEventListener('click', () => showPapers(button.dataset.filter));
}
showPapers('selected');

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  for (const demo of document.querySelectorAll('article video')) {
    demo.autoplay = true;
  }
}
