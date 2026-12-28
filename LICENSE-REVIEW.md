# Deployment license review

**Local remediation completed. Public rollout pending.** The release ZIP and the
web server both distribute the editor to users. Keep both text files with it,
including when serving a copy on a private site.

## Corrected distribution

The site root contains the original upstream MIT text in `LICENSE.txt` and
a readable `THIRD-PARTY-NOTICES.txt`. The editor opens the latter from
**Licenses and credits**. This uses a specific local link. The document link
blocker still applies to imported drawings.

| Original finding | Corrective action |
| --- | --- |
| Missing grants and notices | The [Vite plugin](local/notices.mjs) collects rendered dependencies, including lazy chunks, and groups identical notices. Each group lists the package versions. It retains package license, copyright and notice files, includes Apache 2.0 terms, selects Apache for DOMPurify and includes the zlib notice alongside pako's MIT terms. Manual supplements cover missing package texts and copied material. |
| Liberation Sans 1.05 | Removed the server-only face, both TTF inputs, the WOFF2, registration, metrics and server merge fallback. Scene ID 9 stays reserved. The static site has no server renderer. Previous Git revisions still contain the upstream files. |
| Embedded typefaces | The inventory binds each shipped WOFF2 to a reviewed file. Font notices include family-specific credits, OFL terms and the Comic Shanns MIT grant. The two Lilita One subsets are renamed **TZ Display** to avoid the reserved family name. Their numeric scene ID stays 7. The family, full, unique and PostScript names changed. The glyph outlines and character maps were compared with the originals. |
| SVG redistribution | The local editor embeds intact font faces for matching character ranges and includes license text in SVG metadata. This preserves original name tables. Text-heavy SVGs can grow, especially for CJK scenes. Keep the metadata if postprocessing an SVG with embedded fonts. |
| Icons and copied code | The credits include Font Awesome Free, CC BY 4.0 terms, the upstream icon source, adaptation details, Feather and Storybook MIT terms, copied utility attributions and runtime helper credits. Icon attribution covers the upstream set collectively. |
| Workers and WebAssembly | The static build excludes the HarfBuzz and WOFF2 subsetting pipeline. The two remaining binary hashes match Pica 7.1.1's resize and unsharp-mask modules, also carried in image-blob-reduce. The inventory covers these and the inline Mermaid artwork and image feature probes. |
| Packaging | The [workflow](.github/workflows/local-build.yml) includes both notice files, compares extracted copies and checks the ZIP against the inventories before release. |

## Provenance

- [Inventory](LICENSE-INVENTORY.csv) covers 144 distinct name/version pairs contributing rendered package code. Its SHA-256 column covers each normalized notice body. [The asset ledger](local/licenses/assets.sha256) covers the 233 distinct embedded WOFF2 files, two image-processing binaries, four distinct inline images, icon source, manual credits and supplemental license texts. Local machine paths are excluded.
- [Font inputs](packages/excalidraw/fonts) came from the editor base. The static editor uses the OFL and MIT terms recorded in the upstream face definitions and font metadata, supplemented by the [Assistant](https://github.com/google/fonts/tree/main/ofl/assistant), [Lilita One](https://github.com/google/fonts/tree/main/ofl/lilitaone), [Nunito](https://github.com/google/fonts/tree/main/ofl/nunito) and [LXGW](https://github.com/lxgw/kose-font) notices. Cascadia Code matches the WOFF2 in the [Microsoft v2005.15 archive](https://github.com/microsoft/cascadia-code/releases/tag/v2005.15) byte for byte. Its [version-specific license](https://github.com/microsoft/cascadia-code/blob/v2005.15/LICENSE) accompanies the font. [OFL redistribution terms](https://openfontlicense.org/open-font-license-official-text/)
- [Radix](https://github.com/radix-ui/primitives/blob/main/LICENSE), [react-remove-scroll-bar](https://github.com/theKashey/react-remove-scroll-bar/blob/master/LICENSE) and [idb-keyval](https://github.com/jakearchibald/idb-keyval/blob/main/LICENCE) have supplemental project notices. The bundler includes the Apache 2.0 text for idb-keyval. The [icon source](packages/excalidraw/components/icons.tsx) identifies the upstream artwork. [Font Awesome licensing](https://fontawesome.com/license/free) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Pica kernels](https://github.com/nodeca/pica/tree/7.1.1/lib)
- The fork retains [Excalidraw's MIT license](LICENSE). The site credits identify local adaptations. Separate terms apply to individual works. This engineering review covers the static deployment. It does not certify all tools in source history, every third-party translation or original authorship of individual icon paths, trademark permissions, or rights in files users import.

## Reproduce and maintain

Build from the repository root using [UPSTREAM.md](UPSTREAM.md). The production build checks the two checked-in inventories. Unknown package versions, changed license texts, missing font files, unapproved asset hashes and the old subsetting modules block release. When an upgrade changes inventory, produce a separate local candidate for inspection.

```sh
REVIEW_LICENSES=1 node node_modules/vite/bin/vite.js build --config local/vite.config.mts --outDir ../.checks/license-review/candidate
```

Inspect both `.candidate` files and compare them with the two inventories. Check exact upstream license texts, credits, artwork, source obligations, reserved names and changes to generated assets. Supply any missing terms in [local/licenses](local/licenses/) and reference them in the plugin. Replace the manifests only after review. Repeat a normal build without the flag. Run `python local/verify-archive.py site.zip` from the repository root after packaging. The review switch is disabled in CI. For PowerShell set
`$env:REVIEW_LICENSES = "1"` for the candidate command and remove it with
`Remove-Item Env:REVIEW_LICENSES` before the normal build. The
[verification report](VERIFICATION.md) records the local artifact checks.

## Earlier distribution and rollout

Reviewed [release excalidraw-v0.18.1-2026.12.28.115638](https://github.com/taggedzi/tz-excalidraw/releases/tag/excalidraw-v0.18.1-2026.12.28.115638) at commit 9ffb78f7761bdcaed5874d7b709046540e83b1ca. The deployment ZIP SHA-256 is `C3E11E597AD6A7C3B4A4D281EC528B7F59F85100A1FDE5F2A6942ECE38EFDDFC`.

That archive shipped only Excalidraw's standalone MIT notice. Its JS and CSS matched the original audit rebuild. It contained 234 unique embedded fonts, including Liberation Sans, and omitted third-party terms. The new manifests describe the corrected build. The earlier license review is summarized here to distinguish the two versions.

The following actions require the owner's release and hosting access.

1. Replace the live site with the entire corrected site root. Save a backup outside the public directory. Confirm the local credits menu works on HTTPS and compare both notice files to the ZIP. The origin served the upstream MIT file but returned HTTP 404 for the new notice file at review time.
2. Withdraw affected older deployment ZIPs or mark them superseded and provide corrected packages and notices to earlier recipients. Review source archives separately because their tags retain the original font inputs. Avoid rewriting upstream history. Consult licensing counsel for past redistribution questions.
