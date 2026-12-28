# Production verification
Windows, Node 26.15.1, Vite 5.0.12, headless installed Chrome with Playwright Core 1.56.1. Python http.server on loopback port 8943 served deployment/. Browser routing intercepted requests and rejected anything except loopback GETs. No unexpected routes observed. No server body capture or comprehensive URL-content audit.

With browser context offline after load, selected rectangle, dragged on canvas and downloaded nonempty PNG and SVG plus JSON .excalidraw containing a rectangle. Native file pickers disabled to exercise downloads. Restored network for reload. IndexedDB contained one element and selected shape controls returned. Dropped the saved JSON modified with width 333 and an external link. IndexedDB recorded width 333. The link was not activated.

Initial CDN font CSP failures resolved by removing the CDN plugin and inlining assets. Early shortcut tests exported an empty canvas. Explicit tool selection succeeded. Chrome warned about unload permissions. Yarn reported peer warnings and skipped scripts. Vite warned about ignored use-client directives, mixed static/dynamic locale imports and large chunks.

Partial coverage. No Hostinger header test, native picker test, other browsers, full upstream suite, offline reload, detailed image/text export fidelity, storage exhaustion, malicious SVG or iframe corpus, or exhaustive navigation audit. Lazy modules can require the local host. Some upstream controls can remain visible with blocked actions. Recheck hostile documents and links online before release.

## License remediation on the local production build

- Built with the local Vite config, then extracted the static ZIP on loopback.
  All 120 ZIP files matched deployment/ byte for byte, including the hidden
  server configuration. SHA-256 of the locally tested ZIP is
  `7ed18b9c8eb1b68c6f02bc41d932d272321b755d82a6b46ebbd867588bc957c8`.
  A separately created GitHub ZIP can differ in timestamps and compression.
- Verified 144 notice body hashes and 233 distinct embedded WOFF2 files in
  the ZIP. The checker rejected an earlier notice file. Synthetic plugin
  checks rejected an unknown module package and a retired font-processing
  module. Matched both retained binary hashes against the upstream Pica sources.
- Chrome opened the same-origin credits tab with HTTP 200 and no external
  requests observed. After switching offline, created text, exported PNG, SVG
  and editable JSON. Reloaded after reconnecting and reimported the edited
  scene with an example.invalid link. Exported a second SVG offline.
  Both parsed SVG files included font-licenses metadata, license grants
  and intact WOFF2 data matching the approved inventory (default face and ID 7).
  The first automation attempt selected an empty canvas. Double-clicking and
  waiting for the text field before typing fixed the fixture.
- Vitest passed all 8 editor export tests and 15 scene export tests. Node
  warned about experimental localStorage. Vite reported ignored use-client
  directives, mixed static/dynamic locale imports and oversized chunks. Chrome
  warned about unload permissions. Actionlint, targeted formatting and diff
  checks passed. No full upstream suite, hosted deployment or Linux Actions
  publication was performed for this change.
