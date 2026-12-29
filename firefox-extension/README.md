# SimplePDF Reader — Firefox Extension

A lightweight Firefox PDF workspace. This folder is the browser extension; it is separate from the Android application.

## Features in this release
- Open the reader from the toolbar or `Alt+Shift+P`.
- Open a local PDF file or enter a direct HTTP(S) PDF URL.
- Open matching PDF links from the page context menu.
- Save document-specific notes and simple reading reminders locally with Firefox storage.
- Light/dark workspace theme and basic zoom controls.

## Install for development
1. Extract this folder from the repository.
2. Open `about:debugging#/runtime/this-firefox` in Firefox.
3. Choose **Load Temporary Add-on…** and select this folder's `manifest.json`.

## Known limitations
- The extension does not replace Firefox's built-in PDF viewer.
- PDF rendering uses Firefox's built-in viewer in an iframe. Some remote servers block embedding or require authentication.
- The current bookmark control saves a reading reminder; it does not capture the PDF's exact page.
- True text-selection highlights, document search, and page-accurate bookmarks are not implemented yet.

## Privacy
The extension stores notes and reading reminders in `browser.storage.local`. It does not include analytics, advertising, remote accounts, or a telemetry service. See [PRIVACY.md](PRIVACY.md).

## AMO publication
See [AMO_SUBMISSION.md](AMO_SUBMISSION.md) for the prepared listing text, reviewer notes, and submission checklist. A developer must upload the package through the Mozilla Add-ons Developer Hub and complete Mozilla's review/signing process.

## Package contents
Upload a ZIP/XPI whose root contains `manifest.json`, `background.js`, `popup.html`, `popup.css`, `popup.js`, `viewer.html`, `viewer.css`, and `viewer.js`. Do not upload the enclosing repository folder.
