# Upstream
Official excalidraw/excalidraw v0.18.1 at a2ec2889babf7d2295469c6d90ebe77fae57df84. Branch custom/local-only uses the editor package with a separate React entry and Vite configuration under local/. The upstream hosted app remains in source only. Local patches restrict image fetching, font fallback and library publication. Fonts are inlined. The app uses IndexedDB for the scene and files.

From the repository root use Yarn Classic 1.22.22 with yarn install --frozen-lockfile --ignore-scripts --ignore-engines then node node_modules/vite/bin/vite.js build --config local/vite.config.mts. This replaces deployment/. Preserve LICENSE and font notices.

For upgrades fetch origin tags, inspect release and dependency changes, create a trial branch from custom/local-only and merge the chosen stable tag. Review network APIs, navigation, file restoration, asset resolution and CSP before rebuilding. Repeat VERIFICATION.md and review changes before merging locally.

## Distribution license checks

Follow [LICENSE-REVIEW.md](LICENSE-REVIEW.md) before upgrading. Keep both
license files in the ZIP, verify the package and asset manifests, preserve SVG
font notices and keep the retired server font out of the build. Review newly
introduced licenses and font names before approving inventory changes.
