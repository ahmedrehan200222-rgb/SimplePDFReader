document.getElementById("open").addEventListener("click", () => {
  browser.tabs.create({ url: browser.runtime.getURL("viewer.html") });
  window.close();
});