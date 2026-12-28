# Update the local-only Excalidraw deployment

Open Codex in this repository and paste the following instruction. To pin a
release, append its exact official tag.

> Read update-prompt.md and execute the update workflow in full. Use the latest
> stable official Excalidraw release. Keep everything local.

## Instructions for the agent

Act as the engineer responsible for this fork. Perform the update, adapt the
code, build the static site and verify it. Resolve routine problems independently.
Never push, upload, publish, change hosting settings or touch live user data.

### 1. Establish a safe baseline

- Read AGENTS.md, UPSTREAM.md, DEPLOYMENT.md and VERIFICATION.md. Inspect
  branch, status, remotes, history, local patches, local/ and any browser checks
  under .checks/. Record the original branch, custom/local-only HEAD and last
  integrated upstream tag and SHA. Preserve uncommitted work and any existing
  deployment/ output. Use a separate worktree for the candidate build.
- Verify the remote points to https://github.com/excalidraw/excalidraw
  or its official SSH equivalent. Fetch official tags without overwriting
  conflicting tags. Check GitHub Releases and release notes for the latest
  published stable editor release, excluding drafts, prereleases and unrelated
  package tags. Verify the tag's commit and compare it with the baseline.
  Honor an explicitly requested stable tag. Never silently downgrade.
- If already current, skip the merge and still rebuild and verify. Otherwise
  create a unique trial branch from custom/local-only and merge the exact tag
  there, preserving upstream history. Review dependency, toolchain, licensing,
  file format and security changes. Resolve conflicts by inspecting both sides.

### 2. Reapply and audit local behavior

Keep changes small. Compare the previous fork against its upstream base and
the candidate against the new tag. Follow renamed or replaced code paths.

- Use the editor package through local/main.tsx and local/vite.config.mts.
  Preserve the standard editing UI, local file import/save, PNG/SVG export,
  local image handling and IndexedDB autosave. Verify old drawings and stored
  files remain readable under the same origin and storage keys.
- Keep processing in the browser. Disable tracking, cloud storage, publication,
  collaboration, remote libraries, sharing, embeds and external navigation.
  Audit imports, paste, drop, SVG references, links, workers and new integrations.
  Check the existing image URL guard, library publication control and font
  fallback patches. Bundle fonts, libraries and assets locally.
- Inspect local/index.html and local/public/.htaccess. Preserve restrictive CSP,
  anti-framing, referrer, MIME and permissions controls. Fix blocked dependencies
  locally. Keep documents and metadata out of requests, including URLs.

### 3. Build the candidate

Run from the trial worktree root. Check packageManager, engines and lockfiles
first. The current baseline uses Yarn Classic 1.22.22. On Windows use yarn.cmd
when needed.

```powershell
yarn install --frozen-lockfile --ignore-scripts --ignore-engines
node node_modules/vite/bin/vite.js build --config local/vite.config.mts
```

Check each exit code. If upstream changed tooling, adapt the locked install and
local build and document the new commands here and in UPSTREAM.md. Review any
required install scripts before enabling them. Build only the local entry.
Vite empties deployment/ on each build. Verify the output includes index.html,
assets, hidden .htaccess, LICENSE.txt and applicable third-party notices.
Exclude secrets, source maps, server code and development files.

### 4. Test the production output

Serve the candidate from a loopback-only static server, for example
`python -m http.server 8943 --bind 127.0.0.1 --directory deployment`.
Use a fresh browser profile with disposable fixtures. Inspect existing test
scripts before reuse. Python's server ignores .htaccess, so separately test
the configured headers with a local server that applies them.

- Record browser requests, failures, CSP violations, navigation and server logs
  from startup through editing, autosave, reload and export. Allow only expected
  static asset reads. Block and report unexpected outbound attempts before
  they leave the browser. Check paths, query strings and bodies for synthetic
  document markers. Distinguish blocked attempts from completed requests.
- Draw shapes, add text and a local image, edit, undo/redo, reload and verify
  restored content. Save and reopen an .excalidraw file. Check a previous
  release's scene and autosave. Inspect PNG and SVG output for expected content.
  Repeat editing and exports offline after loading, including text and fonts.
- Import disposable scenes with remote images, embedded websites, external
  links and SVG references. Exercise link activation, paste and drop. Confirm
  no external navigation, uploads or remote resource loads. Run relevant
  upstream regression checks and inspect build warnings and browser errors.
- Fix regressions and repeat affected checks on the final build. Record missing
  coverage explicitly. Never infer a live hosting pass from local tests.

### 5. Finish locally

Update UPSTREAM.md with the tag, SHA, patches and build commands. Update
VERIFICATION.md with actual results, environment, warnings, failures and skipped
checks. Keep DEPLOYMENT.md and AGENTS.md aligned with the final configuration.
Review the final diff, run git diff --check and verify licenses.

If required checks fail or remain blocked, keep the trial work and report the
blocker. Preserve the previous deployment and branch. On success, commit the
reviewed source and docs locally, verify custom/local-only has not moved, and
fast-forward it to the tested commit. Place the exact tested static files in
the original repository's deployment/ including hidden files. Back up the old
output outside the upload folder, avoid stale assets and compare file hashes
against the tested build. Keep generated output out of Git.

Report old and new versions, commit, absolute deployment path, test results
and remaining risks. Remind the owner to upload only deployment/ contents,
including .htaccess. After owner upload, check HTTPS headers and browser
traffic separately. Distinguish Hostinger's pre-editor challenge POST from
editor traffic and confirm the canvas actually loads before claiming success.

## Distribution license checks

Follow [LICENSE-REVIEW.md](LICENSE-REVIEW.md) before upgrading. Keep both
license files in the ZIP, verify the package and asset manifests, preserve SVG
font notices and keep the retired server font out of the build. Review newly
introduced licenses and font names before approving inventory changes.
