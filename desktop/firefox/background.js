const APP = browser.runtime.getURL("app/index.html");

// زر الشريط: لو التبويب الحالي ملف PDF من رابط، افتحه في القارئ. غير كده افتح المكتبة.
browser.action.onClicked.addListener(async (tab) => {
  const u = tab && tab.url ? tab.url : "";
  const isPdf = /^https?:\/\/[^#]*\.pdf(\?|#|$)/i.test(u);
  await browser.tabs.create({ url: isPdf ? APP + "?url=" + encodeURIComponent(u) : APP });
});

browser.runtime.onInstalled.addListener(async () => {
  await browser.contextMenus.removeAll();
  browser.contextMenus.create({
    id: "spr-open-link",
    title: "فتح في Simple PDF Reader",
    contexts: ["link"],
    targetUrlPatterns: ["http://*/*.pdf", "https://*/*.pdf", "http://*/*.pdf?*", "https://*/*.pdf?*"]
  });
  browser.contextMenus.create({
    id: "spr-open-page",
    title: "فتح هذا الملف في Simple PDF Reader",
    contexts: ["page"],
    documentUrlPatterns: ["http://*/*.pdf", "https://*/*.pdf", "http://*/*.pdf?*", "https://*/*.pdf?*"]
  });
});

browser.contextMenus.onClicked.addListener((info) => {
  const url = info.menuItemId === "spr-open-link" ? info.linkUrl : info.pageUrl;
  if (url) browser.tabs.create({ url: APP + "?url=" + encodeURIComponent(url) });
});
