// بيجمّع إضافة فاير فوكس في desktop/firefox/dist (جاهزة للتحميل المؤقت أو للتغليف).
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const root = path.join(__dirname, '..');
execFileSync('node', [path.join(__dirname, 'copy-vendor.js')], { stdio: 'inherit' });
const dist = path.join(root, 'firefox', 'dist');
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
fs.cpSync(path.join(root, 'app'), path.join(dist, 'app'), { recursive: true });
for (const f of ['manifest.json', 'background.js', 'icon-48.png', 'icon-96.png']) {
  fs.copyFileSync(path.join(root, 'firefox', f), path.join(dist, f));
}
console.log('firefox extension ready:', dist);
