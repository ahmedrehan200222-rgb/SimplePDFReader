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
  try { const parsed = new URL(url); if (!["http:","https:"].includes(parsed.protocol)) throw Error(); }
  catch { alert("Please enter a valid http(s) URL."); return; }
  setDocument(url, url);
});
$("zoomIn").addEventListener("click", () => { zoom = Math.min(200, zoom + 10); $("pdf").style.transform = "scale(" + zoom/100 + ")"; $("pdf").style.transformOrigin = "top left"; $("pdf").style.width = (10000/zoom) + "%"; });
$("zoomOut").addEventListener("click", () => { zoom = Math.max(50, zoom - 10); $("pdf").style.transform = "scale(" + zoom/100 + ")"; $("pdf").style.transformOrigin = "top left"; $("pdf").style.width = (10000/zoom) + "%"; });
$("theme").addEventListener("click", () => document.body.classList.toggle("dark"));
async function loadSaved() {
  const all = await browser.storage.local.get(currentKey);
  const data = all[currentKey] || {notes:[], bookmarks:[]};
  $("bookmarks").innerHTML = data.bookmarks.length ? data.bookmarks.map((b,i)=>'<div>📌 '+escapeHtml(b)+'</div>').join("") : "No bookmarks yet.";
  $("notes").innerHTML = data.notes.map(n=>'<article>'+escapeHtml(n)+'</article>').join("");
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
async function mutate(fn) {
  const all = await browser.storage.local.get(currentKey);
  const data = all[currentKey] || {notes:[],bookmarks:[]};
  fn(data); await browser.storage.local.set({[currentKey]:data}); await loadSaved();
}
$("saveNote").addEventListener("click", () => { const v=$("note").value.trim(); if(!v)return; mutate(d=>d.notes.push(v)); $("note").value=""; });
$("addBookmark").addEventListener("click", () => mutate(d=>d.bookmarks.push("Saved reading position (page tracking depends on PDF viewer support)")));
const initial = new URLSearchParams(location.search).get("url");
if (initial) setDocument(initial, initial);