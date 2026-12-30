const $ = (id) => document.getElementById(id);
let currentKey = "empty-document", zoom = 100;

function setDocument(url, key) {
  currentKey = key || url;
  $("pdf").src = url;
  $("pdf").hidden = false;
  $("empty").hidden = true;
  loadSaved();
}

$("file").addEventListener("change", (e) => {
  const f = e.target.files[0];
  if (f) setDocument(URL.createObjectURL(f), f.name + ":" + f.size);
});

$("loadUrl").addEventListener("click", () => {
  const url = prompt("Paste a direct PDF URL");
  if (!url) return;
  try {
    const parsed = new URL(url);
    if (!["http:", "https:"].includes(parsed.protocol)) throw Error();
  } catch {
    alert("Please enter a valid http(s) URL.");
    return;
  }
  setDocument(url, url);
});

function applyZoom() {
  $("pdf").style.transform = "scale(" + zoom / 100 + ")";
  $("pdf").style.transformOrigin = "top left";
  $("pdf").style.width = (10000 / zoom) + "%";
}
$("zoomIn").addEventListener("click", () => {
  zoom = Math.min(200, zoom + 10);
  applyZoom();
});
$("zoomOut").addEventListener("click", () => {
  zoom = Math.max(50, zoom - 10);
  applyZoom();
});
$("theme").addEventListener("click", () => document.body.classList.toggle("dark"));

function renderTextList(container, values, emptyMessage, tagName) {
  container.replaceChildren();
  if (!values.length) {
    container.textContent = emptyMessage;
    return;
  }
  for (const value of values) {
    const item = document.createElement(tagName);
    item.textContent = String(value);
    container.appendChild(item);
  }
}

async function loadSaved() {
  const all = await browser.storage.local.get(currentKey);
  const data = all[currentKey] || { notes: [], bookmarks: [] };
  renderTextList($("bookmarks"), data.bookmarks, "No bookmarks yet.", "div");
  renderTextList($("notes"), data.notes, "", "article");
}

async function mutate(fn) {
  const all = await browser.storage.local.get(currentKey);
  const data = all[currentKey] || { notes: [], bookmarks: [] };
  fn(data);
  await browser.storage.local.set({ [currentKey]: data });
  await loadSaved();
}

$("saveNote").addEventListener("click", () => {
  const v = $("note").value.trim();
  if (!v) return;
  mutate((data) => data.notes.push(v));
  $("note").value = "";
});
$("addBookmark").addEventListener("click", () => {
  mutate((data) => data.bookmarks.push("Saved reading position (page tracking depends on PDF viewer support)"));
});

const initial = new URLSearchParams(location.search).get("url");
if (initial) setDocument(initial, initial);
