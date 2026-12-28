# Hostinger
## Download a build

The Linux workflow in `.github/workflows/local-build.yml` runs on pushes to
`custom/local-only` when GitHub Actions is enabled. Review the inherited
upstream workflows before enabling Actions. The manual Run workflow button
requires the workflow file on the default branch. Select `custom/local-only`
for a manual build.

Each successful build publishes a public [GitHub Release](https://github.com/taggedzi/tz-excalidraw/releases).
Download the attached **tz-excalidraw-v0.18.1-2026.12.28.153045.zip** (example).
The first version is the highest stable Excalidraw tag merged into the build.
The second is the UTC build date and time (YYYY.MM.DD.HHMMSS).
Choose the deployment ZIP under Assets. GitHub's source archives contain the repository.
Extract the deployment ZIP
in the site root and check that `index.html`, `.htaccess`, `LICENSE.txt`, `THIRD-PARTY-NOTICES.txt` and
`assets/` are directly inside it. Remove the uploaded ZIP after extraction.
The owner handles the Hostinger upload.

## Upload and verify

Use a dedicated HTTPS subdomain with an empty document root. In File Manager enable hidden files and copy the contents of deployment/ including .htaccess into that root. Keep source and dependencies outside the web root. Disable script injection, analytics and optimizers.

Open the trailing-slash URL. Confirm the index response has the CSP from local/public/.htaccess, including frame-ancestors, and inspect Network for only local static GETs. Verify offline editing and exports before public use. A server ignoring .htaccess loses header protections. Use a fresh origin to avoid old service workers and shared storage.

The host sees page and asset requests. IndexedDB holds one unencrypted working scene per origin and browser profile. Concurrent tabs can overwrite it. Save important drawings to disk before clearing site data or switching devices.

## Release credits

Keep both license files in the site root. After upload, open **Licenses and credits**
in the editor menu. Check that the page is served from your own site, includes
the release's third-party terms and works without a CDN. Compare both text files
against the extracted ZIP. Keep older copies of the site outside the document
root. See [the license review](LICENSE-REVIEW.md) for handling earlier releases.
