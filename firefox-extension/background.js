browser.runtime.onInstalled.addListener(async () => {
  await browser.contextMenus.removeAll();
  browser.contextMenus.create({
    id: "simplepdf-open-link",
    title: "Open PDF with SimplePDF Reader",
    contexts: ["link"],
    targetUrlPatterns: ["*://*/*.pdf", "*://*/*.PDF"]
  });
});

browser.contextMenus.onClicked.addListener((info) => {
  if (info.menuItemId === "simplepdf-open-link" && info.linkUrl) {
    browser.tabs.create({
      url: browser.runtime.getURL("viewer.html") + "?url=" + encodeURIComponent(info.linkUrl)
    });
  }
});

browser.commands.onCommand.addListener((command) => {
  if (command === "open-simplepdf") {
    browser.tabs.create({ url: browser.runtime.getURL("viewer.html") });
  }
});
