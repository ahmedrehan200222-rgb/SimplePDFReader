# Mozilla Add-ons (AMO) submission preparation

## Listing metadata

- **Name:** SimplePDF Reader
- **Version:** 1.0.1
- **Summary:** A simple PDF workspace with local notes and reading reminders.
- **Suggested categories:** Productivity; Accessibility (choose the closest available categories in the AMO form).
- **License:** Confirm the repository's intended license before selecting one in AMO. Do not claim a license that is not present in the project.
- **Privacy policy:** Use [PRIVACY.md](PRIVACY.md). The listing must link to a publicly accessible copy if AMO asks for a privacy-policy URL.

## Description for the listing

SimplePDF Reader provides a focused workspace for opening PDF files in Firefox. Open the reader from the toolbar or keyboard shortcut, choose a PDF from your device, or load a direct PDF URL. You can save notes and reading reminders locally for each document, adjust the workspace theme, and change the viewer zoom.

PDF rendering is handled by Firefox's built-in PDF viewer. The extension does not upload your notes or document contents to a developer-operated service.

**Current limitations:** The extension does not replace Firefox's default PDF viewer. Page-accurate bookmarks, built-in PDF text search, and true text-selection highlights are not implemented in this version. Some remote PDF hosts prevent display inside an embedded frame.

## Reviewer notes

- No login or test account is required.
- The extension has no analytics, advertising, remote backend, or telemetry.
- Notes and reading reminders are stored using `browser.storage.local`.
- Test by opening the toolbar popup, selecting **Open reader**, loading a local PDF, adding a note, and re-opening the same document.
- Test the context menu on a direct PDF link.
- The PDF frame relies on Firefox's native PDF viewer; remote hosts that deny framing may not render.
- The keyboard shortcut is `Alt+Shift+P`.

## Before submitting

- [ ] Confirm the project's license and select the matching license in AMO.
- [ ] Confirm the publisher/support contact details.
- [ ] Prepare at least one accurate screenshot of the running extension.
- [ ] Package the contents of this folder so `manifest.json` is at the archive root.
- [ ] Run Mozilla's add-on validator and fix all errors.
- [ ] Review the requested permissions and listing disclosures.
- [ ] Sign in to the Mozilla Add-ons Developer Hub and submit the package for signing/review.

## Official submission

https://addons.mozilla.org/developers/

Mozilla's current publishing instructions:
https://extensionworkshop.com/documentation/publish/submitting-an-add-on/
