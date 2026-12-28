# Hostinger
## Download a build

The Linux workflow in `.github/workflows/local-build.yml` runs on pushes to
`custom/local-only` when GitHub Actions is enabled. Review the inherited
upstream workflows before enabling Actions. The manual Run workflow button
requires the workflow file on the default branch. Select `custom/local-only`
for a manual build.

Open **Actions → Build local-only editor**, choose the successful run for your
commit and download **tz-excalidraw-<commit>** under **Artifacts** within 14 days.
GitHub makes the ZIP directly from the contents of `deployment/`. Extract it
in the site root and check that `index.html`, `.htaccess`, `LICENSE.txt` and
`assets/` are directly inside it. Remove the uploaded ZIP after extraction.
The workflow leaves publishing and hosting to the owner.

## Upload and verify

Use a dedicated HTTPS subdomain with an empty document root. In File Manager enable hidden files and copy the contents of deployment/ including .htaccess into that root. Keep source and dependencies outside the web root. Disable script injection, analytics and optimizers.

Open the trailing-slash URL. Confirm the index response has the CSP from local/public/.htaccess, including frame-ancestors, and inspect Network for only local static GETs. Verify offline editing and exports before public use. A server ignoring .htaccess loses header protections. Use a fresh origin to avoid old service workers and shared storage.

The host sees page and asset requests. IndexedDB holds one unencrypted working scene per origin and browser profile. Concurrent tabs can overwrite it. Save important drawings to disk before clearing site data or switching devices.
