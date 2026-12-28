# Production verification
Windows, Node 26.15.1, Vite 5.0.12, headless installed Chrome with Playwright Core 1.56.1. Python http.server on loopback port 8943 served deployment/. Browser routing intercepted requests and rejected anything except loopback GETs. No unexpected routes observed. No server body capture or comprehensive URL-content audit.

With browser context offline after load, selected rectangle, dragged on canvas and downloaded nonempty PNG and SVG plus JSON .excalidraw containing a rectangle. Native file pickers disabled to exercise downloads. Restored network for reload. IndexedDB contained one element and selected shape controls returned. Dropped the saved JSON modified with width 333 and an external link. IndexedDB recorded width 333. The link was not activated.

Initial CDN font CSP failures resolved by removing the CDN plugin and inlining assets. Early shortcut tests exported an empty canvas. Explicit tool selection succeeded. Chrome warned about unload permissions. Yarn reported peer warnings and skipped scripts. Vite warned about ignored use-client directives, mixed static/dynamic locale imports and large chunks.

Partial coverage. No Hostinger header test, native picker test, other browsers, full upstream suite, offline reload, detailed image/text export fidelity, storage exhaustion, malicious SVG or iframe corpus, or exhaustive navigation audit. Lazy modules can require the local host. Some upstream controls can remain visible with blocked actions. Recheck hostile documents and links online before release.
