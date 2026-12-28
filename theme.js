const KEY = "tv-theme";
const apply = (theme) => { document.documentElement.dataset.tvTheme = theme; };

apply(localStorage.getItem(KEY) || "dark");

chrome.runtime.onMessage.addListener((message) => {
  if (message !== "toggle-theme") return;
  const next = document.documentElement.dataset.tvTheme === "dark" ? "light" : "dark";
  localStorage.setItem(KEY, next);
  apply(next);
});
