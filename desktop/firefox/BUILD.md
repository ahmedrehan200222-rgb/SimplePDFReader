# Build instructions (Simple PDF Reader, Firefox extension)

Requirements: Node.js 20 or newer (tested with Node 20 and 22) and npm. Any OS.

1. Open a terminal in the `desktop/` folder of this source package.
2. Install the only two third-party libraries the extension bundles (exact versions):

       npm install --no-audit --no-fund --ignore-scripts pdfjs-dist@4.4.168 pdf-lib@1.17.1

3. Build:

       node scripts/build-firefox.js

   The finished extension is written to `firefox/dist/` (its root contains manifest.json).
   Zip the CONTENTS of that folder to get the package that was uploaded.

What the build does (scripts/copy-vendor.js + scripts/build-firefox.js):
- copies our own, unminified source: `app/` (HTML, CSS, ES modules in app/js) and `firefox/` (manifest.json, background.js, icons);
- copies, unmodified, these files from the official npm packages into `app/vendor/`:
  pdfjs-dist 4.4.168: build/pdf.min.mjs, build/pdf.worker.min.mjs, cmaps/, standard_fonts/
  pdf-lib 1.17.1: dist/pdf-lib.min.js
There is no transpiling, bundling or minifying of our code.
