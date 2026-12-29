# SimplePDF Reader — Firefox Extension

A Firefox WebExtension companion to the Android SimplePDFReader project. The extension lives in this folder and does not modify the Android app.

## Current features
- Standalone PDF workspace opened from the toolbar or keyboard shortcut.
- Open local PDF files or enter a direct HTTP(S) PDF URL.
- Context-menu action: open a PDF link with SimplePDF Reader.
- Locally stored document notes and bookmarks.
- Light/dark workspace theme and basic zoom controls.

## Install for development
1. Open Firefox and visit `about:debugging#/runtime/this-firefox`.
2. Choose **Load Temporary Add-on…**.
3. Select `manifest.json` inside this folder.

## Important limitations in this first version
- Firefox's built-in PDF viewer remains the default viewer. Use the PDF link context menu to open a link in this workspace; replacing the built-in viewer globally requires a separate compatibility/permissions approach.
- PDF display is delegated to Firefox's native PDF viewer in an iframe. Some remote servers block embedding or require authentication.
- Notes are saved locally per file/URL. True text-selection highlights, page-accurate bookmarks, document search, and a generated installable XPI are planned next.

## Project structure
- `manifest.json` — WebExtension manifest.
- `background.js` — context menu and keyboard shortcut.
- `popup.*` — toolbar popup.
- `viewer.*` — reading workspace and local notes.

## Permissions
Uses Firefox storage, tabs, and context menu APIs. No account or remote backend is required.