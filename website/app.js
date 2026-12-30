const root = document.documentElement;
const button = document.getElementById('switch');
const label = document.getElementById('label');

function toggle() {
  const dark = root.dataset.tvTheme !== 'dark';
  root.dataset.tvTheme = dark ? 'dark' : 'light';
  button.setAttribute('aria-checked', dark);
  label.textContent = dark ? 'Dark view is on' : 'Dark view is off';
}

button.addEventListener('click', toggle);
// The same shortcut the extension uses. e.code, because Option changes e.key on a Mac.
addEventListener('keydown', (e) => {
  if (e.altKey && e.shiftKey && e.code === 'KeyD' && !e.repeat) { e.preventDefault(); toggle(); }
});
if (/Mac|iPhone|iPad/.test(navigator.platform)) document.getElementById('alt').textContent = 'Option';
