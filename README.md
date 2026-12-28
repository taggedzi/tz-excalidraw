# tz-excalidraw

A self-hosted, single-user version of [Excalidraw](https://github.com/excalidraw/excalidraw). Draw diagrams, sketch ideas, and edit local files in your browser. The web server serves static files. Your browser handles the drawing, autosave, and export.

[Open the editor](https://excalidraw.taggedz.me/) · [Download a release](https://github.com/taggedzi/tz-excalidraw/releases) · [Deployment guide](DEPLOYMENT.md)

## Working with drawings

Use the familiar Excalidraw canvas to sketch freehand, connect shapes with arrows, add labels, and insert images from your device. Undo, redo, zoom, pan, and light and dark themes are available.

- **Keep an editable copy.** Save an `.excalidraw` file to disk. Open it from the menu or drag it onto the canvas.
- **Share a drawing.** Send someone the editable file, or export a PNG or SVG for viewing.
- **Resume later.** The editor restores your last working canvas when you return to the same site in the same browser profile.

**Autosave keeps one working drawing.** It stores the scene, editor settings, and attached files in IndexedDB, the browser’s local database. This copy is unencrypted. Two tabs can overwrite each other, and clearing site data removes the autosave. Save a file before starting another drawing or switching devices. If the browser tab says “Autosave failed,” save a local copy immediately.

## What changed from upstream

This fork builds a small [React app](local/main.tsx) around the upstream editor package. The original hosted app remains in the repository for upstream updates. The [local build](local/vite.config.mts) ships only the static editor.

| Feature | How this edition handles it |
| --- | --- |
| Collaboration and sharing | No live rooms, cloud saves, or share-link service. Exchange files directly. |
| Images and websites | Local images are supported. The editor blocks remote image downloads, website embeds, and opening links from drawings. |
| Libraries | Online library browsing is hidden and publishing is disabled. |
| Fonts and dependencies | The build bundles assets locally and removes the external font fallback. |
| Analytics | Tracking is disabled at build time. The editor runs without an analytics service. |
| Hosting | Any suitable static HTTPS host can serve the build. No application server, server-side database, or account is required. |

## Privacy and offline use

The host can see requests for the page and its assets, including your IP address. The editor is designed to keep drawing contents on your device. The [page policy](local/index.html) limits network access, and the [server headers](local/public/.htaccess) also prevent other sites from framing the editor. Hosting providers may add their own traffic, such as a browser challenge before the editor loads.

You can keep editing and exporting after the editor loads if you lose connectivity. Keep the tab open. Reloading the page or opening a feature that needs an uncached asset may require a connection. See the [verification report](VERIFICATION.md) for the scenarios tested and remaining gaps.

## Host your own copy

Download the **tz-excalidraw-…zip** asset from [GitHub Releases](https://github.com/taggedzi/tz-excalidraw/releases). Its filename contains the upstream Excalidraw version followed by the UTC build date and time. GitHub’s automatic source archives contain the development files.

Extract the deployment ZIP into a dedicated HTTPS site root. Check that `index.html`, `assets/`, `LICENSE.txt`, `THIRD-PARTY-NOTICES.txt`, and the hidden `.htaccess` are at the top level. Hosts that ignore `.htaccess` need equivalent response headers configured separately. See [Hostinger deployment and verification](DEPLOYMENT.md).

## Build from source

Use the `custom/local-only` branch with Node.js 22 and Yarn Classic 1.22.22. Run these commands from the repository root. The build replaces the contents of `deployment/`.

```sh
corepack enable
yarn install --frozen-lockfile --ignore-scripts --ignore-engines
node node_modules/vite/bin/vite.js build --config local/vite.config.mts
python -m http.server 8943 --bind 127.0.0.1 --directory deployment
```

Open [the local editor](http://127.0.0.1:8943/). Python serves the static files for testing and ignores `.htaccess`. Only the contents of `deployment/` go on the web host.

## Maintenance and license

`custom/local-only` is the default branch for this editor. `master` tracks upstream Excalidraw. The [Linux release workflow](.github/workflows/local-build.yml) builds on pushes to `custom/local-only` and supports manual runs. See the [upstream notes](UPSTREAM.md) and [update prompt](update-prompt.md) for the upgrade process.

Based on [Excalidraw](https://github.com/excalidraw/excalidraw), copyright © 2020 Excalidraw. Distributed under the [MIT License](LICENSE). Keep `LICENSE.txt` and `THIRD-PARTY-NOTICES.txt` with every deployment. Open **Licenses and credits** from the editor menu for the local notices. SVG files with embedded text can be larger because they include intact web font faces and license metadata. See the [distribution review](LICENSE-REVIEW.md).
