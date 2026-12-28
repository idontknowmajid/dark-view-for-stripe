// Tabs on other sites have no listener, so ignore the "no receiver" error.
chrome.action.onClicked.addListener((tab) => {
  chrome.tabs.sendMessage(tab.id, "toggle-theme").catch(() => {});
});
