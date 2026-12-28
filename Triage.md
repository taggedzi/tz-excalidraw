# Dependabot triage

Date: 2026-12-28
Repository: [taggedzi/tz-excalidraw](https://github.com/taggedzi/tz-excalidraw)
Open alerts reviewed: 564 (all npm)

The shipped product is the static browser editor built by `local/vite.config.mts` from `local/main.tsx`. That entry loads `@excalidraw/excalidraw`, React, and `idb-keyval`. An in-memory production build of that config parsed 3,054 modules. An alert is **valid** when the vulnerable package is in that module graph. Everything else was closed.

| Result | Alerts |
| --- | ---: |
| Valid, left open | 40 |
| Closed as `not_used` | 429 |
| Closed as `tolerable_risk` | 95 |

Code scanning (24 open) and secret scanning (2 open) are separate from Dependabot and were left as they are.

## Valid alerts, in the order to fix them

Practical impact on this editor comes first. GitHub's severity is included on each row. Pasted text that looks like Mermaid is parsed by `@excalidraw/mermaid-to-excalidraw`, which calls `mermaid.render` and assigns the returned SVG with `innerHTML`. That is the untrusted-input path behind the first four groups.

The fix for each group is one upgrade. Alert numbers are the Dependabot alert ids.

### 1. Mermaid HTML and CSS injection

Installed copy: `mermaid@11.14.0`, pulled in by `@excalidraw/mermaid-to-excalidraw@2.2.2`.

A pasted diagram is rendered to SVG and inserted into the page. Upgrade Mermaid to **11.16.1** or newer. That one upgrade covers every alert in this group and in groups 2 and 3.

| Alert | Severity | Advisory | Issue | Fixed in |
| --- | --- | --- | --- | --- |
| [#427](https://github.com/taggedzi/tz-excalidraw/security/dependabot/427) | medium | [GHSA-ghcm-xqfw-q4vr](https://github.com/advisories/GHSA-ghcm-xqfw-q4vr) | `classDef` in state diagrams is not sanitized and can inject HTML | 11.15.0 |
| [#426](https://github.com/taggedzi/tz-excalidraw/security/dependabot/426) | medium | [GHSA-xcj9-5m2h-648r](https://github.com/advisories/GHSA-xcj9-5m2h-648r) | `classDefs` can inject CSS | 11.15.0 |
| [#429](https://github.com/taggedzi/tz-excalidraw/security/dependabot/429) | medium | [GHSA-87f9-hvmw-gh4p](https://github.com/advisories/GHSA-87f9-hvmw-gh4p) | Diagram configuration is not sanitized and can inject CSS | 11.15.0 |
| [#494](https://github.com/taggedzi/tz-excalidraw/security/dependabot/494) | medium | [GHSA-6x64-9x62-f2gx](https://github.com/advisories/GHSA-6x64-9x62-f2gx) | CSS injection can apply to elements next to the diagram | 11.16.1 |

### 2. Mermaid prototype pollution

Same installed copy and the same upgrade to **11.16.1**. A polluted prototype on the page is also the precondition for the KaTeX advisory in group 8.

| Alert | Severity | Advisory | Issue | Fixed in |
| --- | --- | --- | --- | --- |
| [#493](https://github.com/taggedzi/tz-excalidraw/security/dependabot/493) | medium | [GHSA-3rrr-jr9j-h3q3](https://github.com/advisories/GHSA-3rrr-jr9j-h3q3) | Architecture diagrams can pollute `Object.prototype` | 11.16.1 |
| [#495](https://github.com/taggedzi/tz-excalidraw/security/dependabot/495) | low | [GHSA-c4c3-pg64-4m4v](https://github.com/advisories/GHSA-c4c3-pg64-4m4v) | Configuration APIs can pollute `Object.prototype` | 11.16.1 |

### 3. Mermaid denial of service

Same upgrade to **11.16.1**. A hostile diagram can hang the tab.

| Alert | Severity | Advisory | Issue | Fixed in |
| --- | --- | --- | --- | --- |
| [#492](https://github.com/taggedzi/tz-excalidraw/security/dependabot/492) | medium | [GHSA-2v8p-3f2j-5mp7](https://github.com/advisories/GHSA-2v8p-3f2j-5mp7) | XY charts can loop forever | 11.16.1 |
| [#428](https://github.com/taggedzi/tz-excalidraw/security/dependabot/428) | medium | [GHSA-6m6c-36f7-fhxh](https://github.com/advisories/GHSA-6m6c-36f7-fhxh) | Gantt charts can loop forever | 11.15.0 |
| [#496](https://github.com/taggedzi/tz-excalidraw/security/dependabot/496) | medium | [GHSA-rhh3-jpg6-66xh](https://github.com/advisories/GHSA-rhh3-jpg6-66xh) | Radar diagrams can be made to hang | 11.16.1 |

### 4. DOMPurify 3.4.0

Installed copy: `dompurify@3.4.0`, used by Mermaid to sanitize labels and the rendered SVG before that SVG is written to the page.

Mermaid's own calls use string mode with `ADD_TAGS`, `ADD_ATTR`, and `HTML_INTEGRATION_POINTS`. They do not pass `IN_PLACE`, `SAFE_FOR_TEMPLATES`, `CUSTOM_ELEMENT_HANDLING`, or Trusted Types. Most of the advisories below are limited to those options, so they are not a confirmed bypass of the call this app makes today. The package on that path is still older than every fix. Upgrade to **3.5.0** or newer. That single bump is outside every vulnerable range in this list, including [#458](https://github.com/taggedzi/tz-excalidraw/security/dependabot/458), which has no patched version recorded and is bounded at `<= 3.4.6`.

| Alert | Severity | Advisory | Vulnerable when |
| --- | --- | --- | --- |
| [#580](https://github.com/taggedzi/tz-excalidraw/security/dependabot/580) | high | [GHSA-hrxw-jjj6-2g2j](https://github.com/advisories/GHSA-hrxw-jjj6-2g2j) | `SAFE_FOR_TEMPLATES` is on. A nested `<form>` rebuilds a template expression after sanitization. Fixed in 3.5.0. |
| [#579](https://github.com/taggedzi/tz-excalidraw/security/dependabot/579) | medium | [GHSA-qm7q-q8h9-jg8q](https://github.com/advisories/GHSA-qm7q-q8h9-jg8q) | `SAFE_FOR_TEMPLATES` is on. Fixed in 3.4.18. |
| [#499](https://github.com/taggedzi/tz-excalidraw/security/dependabot/499) | medium | [GHSA-55q2-fjhq-7xh7](https://github.com/advisories/GHSA-55q2-fjhq-7xh7) | `IN_PLACE` is on. A hook that removes a node leaves a detached subtree that can still run. Fixed in 3.4.13. |
| [#457](https://github.com/taggedzi/tz-excalidraw/security/dependabot/457) | medium | [GHSA-76mc-f452-cxcm](https://github.com/advisories/GHSA-76mc-f452-cxcm) | A hook mutates `data.allowedTags` or `data.allowedAttributes` and permanently changes the defaults. Fixed in 3.4.7. |
| [#462](https://github.com/taggedzi/tz-excalidraw/security/dependabot/462) | medium | [GHSA-cmwh-pvxp-8882](https://github.com/advisories/GHSA-cmwh-pvxp-8882) | `setConfig()` can permanently pollute `ALLOWED_ATTR`. Fixed in 3.4.11. |
| [#456](https://github.com/taggedzi/tz-excalidraw/security/dependabot/456) | medium | [GHSA-hpcv-96wg-7vj8](https://github.com/advisories/GHSA-hpcv-96wg-7vj8) | `IN_PLACE` is used across realms. Fixed in 3.4.6. |
| [#455](https://github.com/taggedzi/tz-excalidraw/security/dependabot/455) | medium | [GHSA-r47g-fvhr-h676](https://github.com/advisories/GHSA-r47g-fvhr-h676) | `IN_PLACE` keeps attributes of a clobbered root element. Fixed in 3.4.6. |
| [#459](https://github.com/taggedzi/tz-excalidraw/security/dependabot/459) | medium | [GHSA-rp9w-3fw7-7cwq](https://github.com/advisories/GHSA-rp9w-3fw7-7cwq) | `IN_PLACE` plus an attached shadow root inside `<template>`. Fixed in 3.4.7. |
| [#548](https://github.com/taggedzi/tz-excalidraw/security/dependabot/548) | low | [GHSA-6688-9rhm-gjv2](https://github.com/advisories/GHSA-6688-9rhm-gjv2) | `IN_PLACE` returns a removed raw-text root whose text still carries markup. Fixed in 3.4.16. |
| [#474](https://github.com/taggedzi/tz-excalidraw/security/dependabot/474) | low | [GHSA-c2j3-45gr-mqc4](https://github.com/advisories/GHSA-c2j3-45gr-mqc4) | `CUSTOM_ELEMENT_HANDLING` skips `afterSanitizeElements`. Fixed in 3.4.12. |
| [#557](https://github.com/taggedzi/tz-excalidraw/security/dependabot/557) | low | [GHSA-c6gr-qvv4-5v3f](https://github.com/advisories/GHSA-c6gr-qvv4-5v3f) | `PARSER_MEDIA_TYPE` is `application/xhtml+xml`, so the SMIL `attributeName=href` guard is skipped. Fixed in 3.4.17. |
| [#460](https://github.com/taggedzi/tz-excalidraw/security/dependabot/460) | low | [GHSA-gvmj-g25r-r7wr](https://github.com/advisories/GHSA-gvmj-g25r-r7wr) | `SAFE_FOR_TEMPLATES` with DOM output leaves template expressions inside `<template>`. Fixed in 3.4.8. |
| [#558](https://github.com/taggedzi/tz-excalidraw/security/dependabot/558) | low | [GHSA-mrv2-3pqr-j5jr](https://github.com/advisories/GHSA-mrv2-3pqr-j5jr) | `IN_PLACE` hook removes a parent or sibling and leaves event handlers armed. Fixed in 3.4.17. |
| [#461](https://github.com/taggedzi/tz-excalidraw/security/dependabot/461) | low | [GHSA-vxr8-fq34-vvx9](https://github.com/advisories/GHSA-vxr8-fq34-vvx9) | A Trusted Types policy survives `clearConfig()`. Fixed in 3.4.9. |
| [#458](https://github.com/taggedzi/tz-excalidraw/security/dependabot/458) | low | [GHSA-x4vx-rjvf-j5p4](https://github.com/advisories/GHSA-x4vx-rjvf-j5p4) | `IN_PLACE` trusts attacker-controlled `nodeName` on live non-form nodes. Range is `<= 3.4.6`. |

### 5. lodash-es 4.17.21

Two copies in the editor bundle are `lodash-es@4.17.21` (the hoisted copy and `chevrotain-allstar`'s copy). Mermaid itself depends on `lodash-es@4.18.1`, which is already past both fixes. The vulnerable functions `template`, `unset`, `omit`, and `pullAt` are present because a dependency imports the lodash barrel. No Mermaid source file imports `lodash-es/template` directly, so a pasted diagram has no confirmed path into `_.template`. Upgrade the 4.17.21 copies to **4.18.0** or newer.

| Alert | Severity | Advisory | Issue | Fixed in |
| --- | --- | --- | --- | --- |
| [#407](https://github.com/taggedzi/tz-excalidraw/security/dependabot/407) | high | [GHSA-r5fr-rjxr-66jc](https://github.com/advisories/GHSA-r5fr-rjxr-66jc) | `_.template` can run injected code when key names are attacker-controlled. Range `>= 4.0.0, <= 4.17.23`. | 4.18.0 |
| [#564](https://github.com/taggedzi/tz-excalidraw/security/dependabot/564) | medium | [GHSA-xxjr-mmjv-4gpg](https://github.com/advisories/GHSA-xxjr-mmjv-4gpg) | `_.unset`, `_.omit`, and `_.pullAt` can pollute `Object.prototype`. Range `>= 4.0.0, < 4.17.23`. | 4.17.23 |

### 6. nanoid 3.3.3 and 4.0.2

The editor calls `nanoid()`, `nanoid(40)`, and `nanoid(12)` with fixed positive sizes. The bundled copies are `packages/excalidraw`'s `nanoid@3.3.3` and `@excalidraw/mermaid-to-excalidraw`'s `nanoid@4.0.2`. The high advisories are infinite loops or bad output when a caller passes a negative size, a zero size, or a huge size into the non-secure or custom generators. Nothing in this app passes a user-controlled size. The medium advisory is predictable ids when the size is not an integer. Element ids in a local drawing are not a security boundary.

Bump the direct dependency to **3.3.18** or newer, and the nested 4.x copy to **5.1.16** or newer.

| Alerts | Severity | Advisory | Applies to | Fixed in |
| --- | --- | --- | --- | --- |
| [#321](https://github.com/taggedzi/tz-excalidraw/security/dependabot/321), [#501](https://github.com/taggedzi/tz-excalidraw/security/dependabot/501), [#502](https://github.com/taggedzi/tz-excalidraw/security/dependabot/502) | high | [GHSA-28wg-ghj8-5hjv](https://github.com/advisories/GHSA-28wg-ghj8-5hjv) | `< 3.3.16` and `>= 4.0.0, < 5.1.16`. Non-secure generators can loop forever on a negative size. | 3.3.16 and 5.1.16 |
| [#322](https://github.com/taggedzi/tz-excalidraw/security/dependabot/322), [#506](https://github.com/taggedzi/tz-excalidraw/security/dependabot/506), [#500](https://github.com/taggedzi/tz-excalidraw/security/dependabot/500) | high | [GHSA-2v37-7h3g-55p8](https://github.com/advisories/GHSA-2v37-7h3g-55p8) | `< 3.3.18` and `>= 4.0.0, < 5.1.6`. Custom generators can loop forever when size is zero. | 3.3.18 and 5.1.6 |
| [#323](https://github.com/taggedzi/tz-excalidraw/security/dependabot/323), [#509](https://github.com/taggedzi/tz-excalidraw/security/dependabot/509), [#510](https://github.com/taggedzi/tz-excalidraw/security/dependabot/510) | high | [GHSA-xwg4-73v4-xw9w](https://github.com/advisories/GHSA-xwg4-73v4-xw9w) | `< 3.3.12` and `>= 4.0.0, < 5.1.11`. Integer wraparound on the size argument. | 3.3.12 and 5.1.11 |
| [#319](https://github.com/taggedzi/tz-excalidraw/security/dependabot/319), [#331](https://github.com/taggedzi/tz-excalidraw/security/dependabot/331), [#330](https://github.com/taggedzi/tz-excalidraw/security/dependabot/330) | medium | [GHSA-mwcw-c2x4-8c55](https://github.com/advisories/GHSA-mwcw-c2x4-8c55) | `< 3.3.8` and `>= 4.0.0, < 5.0.9`. Predictable output when the size is not an integer. | 3.3.8 and 5.0.9 |

### 7. uuid 11.1.0

Installed because `mermaid@11.14.0` depends on it. The whole browser build of uuid is in the bundle, including v3, v5, and v6. The bug is a missing bounds check when the caller passes a `buf`. Upgrade to **11.1.1** or newer.

| Alert | Severity | Advisory | Issue |
| --- | --- | --- | --- |
| [#441](https://github.com/taggedzi/tz-excalidraw/security/dependabot/441) | medium | [GHSA-w5hq-g745-h8pq](https://github.com/advisories/GHSA-w5hq-g745-h8pq) | v3, v5, and v6 write past the end of a caller-supplied buffer. Fixed in 11.1.1. |

### 8. KaTeX 0.16.45

Installed because Mermaid renders math labels with KaTeX. The advisory only bites after `Object.prototype` is already polluted, which is the Mermaid issue in group 2. Upgrade to **0.18.2** or newer, usually by upgrading Mermaid's dependency tree.

| Alert | Severity | Advisory | Issue |
| --- | --- | --- | --- |
| [#547](https://github.com/taggedzi/tz-excalidraw/security/dependabot/547) | low | [GHSA-238p-pmpm-9mq7](https://github.com/advisories/GHSA-238p-pmpm-9mq7) | Existing prototype pollution can bypass KaTeX's trust checks. Fixed in 0.18.2. |

## What to change

Do these four upgrades. Groups 1 through 3 and group 8 move together with Mermaid.

1. Upgrade `mermaid` to 11.16.1 or newer (and `@excalidraw/mermaid-to-excalidraw` if a release pins that Mermaid). That covers alerts 427, 426, 429, 494, 493, 495, 492, 428, 496, and, transitively, the KaTeX and lodash copies Mermaid owns.
2. Force `dompurify` to 3.5.0 or newer. Alerts 580, 579, 499, 457, 462, 456, 455, 459, 548, 474, 557, 460, 558, 461, 458.
3. Force the remaining `lodash-es@4.17.21` copies to 4.18.0 or newer. Alerts 407 and 564. Confirm the hoisted copy and `chevrotain-allstar`'s copy, since Mermaid's own copy is already 4.18.1.
4. Bump direct `nanoid` from 3.3.3 to 3.3.18 or newer, and `@excalidraw/mermaid-to-excalidraw`'s `nanoid@4.0.2` to 5.1.16 or newer. Alerts 321, 501, 502, 322, 506, 500, 323, 509, 510, 319, 331, 330.
5. Force `uuid` to 11.1.1 or newer. Alert 441.

## Closed as not used (429)

Dismissal reason `not_used`. These packages are absent from the editor bundle.

| Source | Alerts | Why it is closed |
| --- | ---: | --- |
| `dev-docs/yarn.lock` | 251 | Docusaurus documentation site. It is outside the root workspaces and is not the deployed editor. |
| `examples/with-nextjs/yarn.lock` | 46 | Next.js example. |
| `examples/with-script-in-browser/package.json` | 21 | Second example app. Its alerts are Vite dev-server issues. |
| `yarn.lock` | 111 | Installed in the monorepo because a workspace declares them, and absent from the local editor graph. |

The 111 root-lockfile alerts include:

- **next** (37 alerts), because `examples/with-nextjs` is a root workspace. This includes critical unauthenticated RCE in the Image Optimization API ([#556](https://github.com/taggedzi/tz-excalidraw/security/dependabot/556), [#530](https://github.com/taggedzi/tz-excalidraw/security/dependabot/530), [#522](https://github.com/taggedzi/tz-excalidraw/security/dependabot/522)) and a critical middleware authorization bypass ([#338](https://github.com/taggedzi/tz-excalidraw/security/dependabot/338)). The same four advisories are also closed on the example's own lockfile ([#296](https://github.com/taggedzi/tz-excalidraw/security/dependabot/296), [#293](https://github.com/taggedzi/tz-excalidraw/security/dependabot/293), [#292](https://github.com/taggedzi/tz-excalidraw/security/dependabot/292), [#258](https://github.com/taggedzi/tz-excalidraw/security/dependabot/258)).
- **Firebase and collaboration clients** that `excalidraw-app` still declares (`protobufjs`, `@protobufjs/utf8`, `@grpc/grpc-js`, `ws`, `websocket-driver`). `local/main.tsx` never imports that app, so they are not in the bundle. Critical ones: protobufjs code execution ([#566](https://github.com/taggedzi/tz-excalidraw/security/dependabot/566)) and websocket-driver message corruption ([#573](https://github.com/taggedzi/tz-excalidraw/security/dependabot/573), [#465](https://github.com/taggedzi/tz-excalidraw/security/dependabot/465)).
- Other packages the client graph never reaches, including `@xmldom/xmldom`, `immutable`, `domutils`, `postcss`, `css-what`, `tar-fs`, `extract-zip`, `webpack`, and `semver`.

Duplicate Mermaid, DOMPurify, and nanoid alerts on `dev-docs/yarn.lock` were closed with this group. The copies that the editor actually bundles stay open and are listed above.

## Closed as tolerable risk (95)

Dismissal reason `tolerable_risk`. These are development dependencies of the root workspace or of `packages/excalidraw`. They run in build or test tools. They are not in the static site. The local build uses Vite's default ES module format.

The largest set is **vite** (30 alerts on `yarn.lock`, installed `vite@5.0.12`) plus **esbuild** ([#320](https://github.com/taggedzi/tz-excalidraw/security/dependabot/320)). Almost all of the Vite advisories are file reads or remote code execution against a network-exposed *development server*. The critical dev-server RCE is [#592](https://github.com/taggedzi/tz-excalidraw/security/dependabot/592).

One Vite advisory is about built output rather than the dev server: [#327](https://github.com/taggedzi/tz-excalidraw/security/dependabot/327) ([GHSA-64vr-g452-qvp3](https://github.com/advisories/GHSA-64vr-g452-qvp3)). Vite 5.0.12 is inside the vulnerable range. The gadget is emitted only when `build.rollupOptions.output.format` is `cjs`, `iife`, or `umd`. This app uses the default `es` format, which resolves asset URLs with `import.meta.url`. Reopen [#327](https://github.com/taggedzi/tz-excalidraw/security/dependabot/327) if that format changes.

Other build and test alerts in this group, including the ones worth reopening if the matching tool is exposed:

| Alerts | Package | What the advisory needs |
| --- | --- | --- |
| [#445](https://github.com/taggedzi/tz-excalidraw/security/dependabot/445) | vitest | The Vitest UI server is listening. Critical arbitrary file read and execution. |
| [#544](https://github.com/taggedzi/tz-excalidraw/security/dependabot/544), [#545](https://github.com/taggedzi/tz-excalidraw/security/dependabot/545) | tinypool | A prototype-pollution gadget in Vitest worker options. Critical. |
| [#569](https://github.com/taggedzi/tz-excalidraw/security/dependabot/569) | cross-spawn | Command injection when spawning a Windows batch file from the tool. Critical. |
| [#354](https://github.com/taggedzi/tz-excalidraw/security/dependabot/354) | form-data | Unsafe randomness for a multipart boundary in a test or build client. Critical. |
| [#382](https://github.com/taggedzi/tz-excalidraw/security/dependabot/382), [#383](https://github.com/taggedzi/tz-excalidraw/security/dependabot/383) | rollup 2.79.2 | Arbitrary file write via path traversal while bundling. High. The editor bundles this repository's own source. |
| [#575](https://github.com/taggedzi/tz-excalidraw/security/dependabot/575) | terser | Input source can leak through `sourcesContent` in a sourcemap. The local build config does not enable sourcemaps. |

The remaining packages in the 95 are `fast-uri`, `js-yaml`, `minimatch`, `qs`, `brace-expansion`, `serialize-javascript`, `@vitest/mocker`, `picomatch`, `lodash` (the CommonJS package, not the bundled `lodash-es`), `source-map-js`, `browserslist`, `socket.io-parser`, `@babel/core`, `@babel/plugin-transform-modules-systemjs`, `@tootallnate/once`, `follow-redirects`, `flatted`, and `glob`.

## How this was decided

1. Listed all 564 open Dependabot alerts.
2. Built `local/vite.config.mts` in memory with `emptyOutDir` and `write` turned off, and recorded every parsed module.
3. Kept an alert open when its package name appears in that graph and its manifest is `yarn.lock` or `packages/excalidraw/package.json`.
4. Checked the installed version of each kept package against the advisory range.
5. Closed the rest.
