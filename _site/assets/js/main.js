const root = document.documentElement;
const button = document.getElementById('theme-toggle');

function switchTheme() {
  const theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = theme;
  try {
    localStorage.setItem('theme', theme);
  } catch { /* Keep the choice for this page when storage is blocked. */ }
}

button.hidden = false;
button.addEventListener('click', () => {
  if (document.startViewTransition && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    document.startViewTransition(switchTheme);
  } else {
    switchTheme();
  }
});

// A page restored with Back may predate the reader's choice on the next page.
window.addEventListener('pageshow', event => {
  if (!event.persisted) return;
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') root.dataset.theme = saved;
  } catch { /* Keep the current theme. */ }
});

for (const link of document.querySelectorAll('.post-content a[href]')) {
  if (link.origin === location.origin || !['http:', 'https:'].includes(link.protocol)) continue;
  link.target = '_blank';
  link.relList.add('noopener', 'noreferrer');
}
