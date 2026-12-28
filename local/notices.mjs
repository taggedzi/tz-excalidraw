import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const read = (file) =>
  readFileSync(file, "utf8").replace(/\r\n?/g, "\n").trim();
const license = (name) => read("local/licenses/" + name + ".txt");
const hash = (contents) => createHash("sha256").update(contents).digest("hex");

export const fontNotices = [
  "Font sources: https://github.com/excalidraw/excalidraw/tree/v0.18.1/packages/excalidraw/fonts . Split web faces are distributed as supplied unless a change is recorded below.",
  "Embedded fonts — retain these notices when distributing embedded font files.",
  "Assistant (UI), The Assistant Project Authors. Source Sans Pro derivative.",
  license("assistant"),
  "Cascadia Code 2005.150 — Microsoft, https://github.com/microsoft/cascadia-code/tree/v2005.15",
  "Unmodified Microsoft release woff2/CascadiaCode.woff2 (v2005.15). The CSS family alias is Cascadia.",
  license("cascadia"),
  "Comic Shanns Mono 1.3.0 — upstream split faces",
  license("ComicShanns"),
  "Excalifont - Your Own Font Foundry (Virgil); Ján Filípek / DizajnDesign (Excalifont, modifications)",
  license("Excalifont"),
  "TZ Display — derived from the two Lilita One web subsets by Juan Montoreano.",
  "The fork renamed these subsets to TZ Display and retained numeric scene ID 7. Original copyright and reserved-name records follow.",
  license("lilita"),
  "Nunito — upstream web faces",
  license("nunito"),
  "Virgil — Copyright (c) 2011 by Your Own Font Foundry. All rights reserved.",
  "SIL OFL 1.1 as recorded inside Virgil-Regular.woff2. OFL text reproduced below.",
  "Xiaolai SC 3.11 — Copyright © 2020 LXGW; designer Nozomi Seto 瀬戸のぞみ. Upstream split faces.",
  license("xiaolai"),
].join("\n\n");

const manual = [
  "Excalidraw and local modifications — see LICENSE.txt. This site includes software and artwork under separate terms.",
  "See https://github.com/excalidraw/excalidraw/tree/v0.18.1/packages/excalidraw for the editor sources. Changes include client-only networking, export and font handling, offline storage, menu and build configuration.",
  "Icon credits: Excalidraw components/icons.tsx incorporates Font Awesome Free SVG icons by Fonticons, Inc. (https://fontawesome.com/icons). Paths were adapted for React, size, styling and geometry. CC BY 4.0 https://creativecommons.org/licenses/by/4.0/",
  license("awesome"),
  license("cc"),
  "Icon source: https://github.com/excalidraw/excalidraw/blob/v0.18.1/packages/excalidraw/components/icons.tsx . Attribution covers the icon set, including paths converted to JSX. No endorsement is implied.",
  "Modified Feather shield (https://feathericons.com/) and Storybook reset zoom (https://github.com/storybookjs/storybook).",
  license("feather"),
  license("storybook"),
  "Excalidraw utility adaptations: Modernizr emoji detection, Zod community helpers, p-try and klona.",
  license("modernizr"),
  license("zod"),
  license("ptry"),
  license("klona"),
  "Apache components: browser-fs-access by Thomas Steiner, idb-keyval and safari-14-idb-fix by Jake Archibald, crc-32 by SheetJS, Chevrotain by Shahar Soel and contributors, DOMPurify by Dr.-Ing. Mario Heiderich and Cure53. Files have been bundled and minified.",
  "Bundler-generated runtime helpers (module preloading, dynamic imports, JSX and CommonJS interoperability).",
  license("vite"),
  license("rollup"),
  license("esbuild"),
  license("babel"),
  "Pica kernels: https://github.com/nodeca/pica/tree/7.1.1/lib/mm_resize and https://github.com/nodeca/pica/tree/7.1.1/lib/mm_unsharp_mask (unmodified compiled C).",
  "Image processing: Pica 7.1.1 (Vitaly Puzrin, https://github.com/nodeca/pica). The two MIT resize and unsharp-mask WebAssembly kernels are also included by image-blob-reduce. See the pica and image-blob-reduce entries below. The small JPEG/PNG feature probes are part of these distributions.",
  "Mermaid C4 person and external-person inline PNG artwork: see Mermaid copyright and MIT license below.",
  "Vite generated runtime and minified JavaScript include adapted upstream sources. Original packages and versions are listed below.",
  fontNotices,
].join("\n\n");

function packageNotices(dir, name) {
  const files = readdirSync(dir)
    .filter((file) =>
      /^(licen[cs]e|copying|notice|copyright)([._-]|$)/i.test(file),
    )
    .sort();
  const texts = files.map((file) => read(join(dir, file)));
  if (name.startsWith("@radix-ui/")) texts.push(license("radix"));
  if (name === "react-remove-scroll-bar") texts.push(license("scroll"));
  if (name === "idb-keyval")
    texts.push(license("idb"), read("node_modules/browser-fs-access/LICENSE"));
  if (name === "pako") texts.push(license("zlib"));
  if (name === "dompurify") texts.push("This distribution elects Apache-2.0.");
  if (!texts.length || texts.some((t) => !t || t.includes("\uFFFD")))
    throw Error("Missing license for " + name);
  return texts.join("\n\n");
}

function collectPackages(bundle) {
  const dirs = new Set();
  for (const chunk of Object.values(bundle)) {
    if (chunk.type !== "chunk") continue;
    for (const [id, info] of Object.entries(chunk.modules)) {
      if (!info.renderedLength) continue;
      if (id.includes("/subset/") || id.endsWith(".wasm")) {
        throw Error("Unreviewed font processing binary or binding: " + id);
      }
      const marker = "/node_modules/";
      const index = id.lastIndexOf(marker);
      if (index === -1) continue;
      const parts = id.slice(index + marker.length).split("/");
      const name = parts.slice(0, parts[0].startsWith("@") ? 2 : 1).join("/");
      dirs.add((id.slice(0, index + marker.length) + name).replace(/^\0/, ""));
    }
  }

  const packages = new Map();
  for (const dir of dirs) {
    const {
      name,
      version,
      license: declared,
    } = JSON.parse(read(join(dir, "package.json")));
    const key = name + "@" + version;
    const terms = declared || (["khroma", "fuzzy"].includes(name) && "MIT");
    if (!terms) throw Error("Unknown license: " + key);
    const body = packageNotices(dir, name);
    if (packages.has(key) && packages.get(key).body !== body)
      throw Error("Conflicting notices: " + key);
    packages.set(key, { name, version, terms, body });
  }
  return [...packages.keys()].sort().map((key) => packages.get(key));
}

export function noticesPlugin() {
  return {
    name: "deployment-notices",
    generateBundle(options, bundle) {
      if (
        process.env.REVIEW_LICENSES &&
        (process.env.CI ||
          !options.dir
            ?.replaceAll("\\", "/")
            .endsWith("/.checks/license-review/candidate"))
      ) {
        throw Error(
          "Inventory review builds require a separate local candidate directory",
        );
      }
      const packages = collectPackages(bundle);
      const lines = ["Package,Version,License,Notice SHA256"];
      const groups = new Map();
      for (const { name, version, terms, body } of packages) {
        lines.push([name, version, terms, hash(body)].join(","));
        if (!groups.has(body)) groups.set(body, []);
        groups.get(body).push(name + "@" + version + " (" + terms + ")");
      }
      const inventory = lines.join("\n") + "\n";
      const credits = [
        "tz-excalidraw — third-party notices",
        read("LICENSE"),
        manual,
      ];
      for (const [body, names] of groups) credits.push(names.join("\n"), body);

      // Check the emitted bytes, including CSS fonts and embedded workers.
      const assets = new Set();
      function inspect(code) {
        for (const [, wasm] of code.matchAll(
          /["'](AGFzbQE[A-Za-z0-9+/=]+)["']/g,
        )) {
          assets.add("wasm:" + hash(Buffer.from(wasm, "base64")));
        }
        if (code.includes("Liberation Sans")) {
          throw Error("Retired font in deployment");
        }
        for (const [, mime, data] of code.matchAll(
          /data:([\w.+/-]+);base64,([A-Za-z0-9+/=]+)/g,
        )) {
          const bytes = Buffer.from(data, "base64");
          if (mime === "text/javascript") inspect(bytes.toString());
          if (bytes.subarray(0, 4).toString() === "wOF2") {
            assets.add(hash(bytes));
          } else {
            assets.add(mime + ":" + hash(bytes));
          }
        }
      }
      for (const chunk of Object.values(bundle)) {
        if (chunk.type === "chunk") inspect(chunk.code);
        else if (chunk.fileName.endsWith(".css")) inspect(String(chunk.source));
        else if (chunk.fileName !== "index.html")
          throw Error("Unreviewed output " + chunk.fileName);
      }
      for (const source of [
        "packages/excalidraw/components/icons.tsx",
        "local/notices.mjs",
      ]) {
        assets.add(source + ":" + hash(read(source)));
      }
      for (const file of readdirSync("local/licenses").filter((name) =>
        name.endsWith(".txt"),
      )) {
        assets.add(file + ":" + hash(read("local/licenses/" + file)));
      }
      const fontDir = "packages/excalidraw/fonts";
      const fonts = readdirSync(fontDir, { recursive: true }).filter((file) =>
        file.endsWith(".woff2"),
      );
      for (const font of fonts) {
        const digest = hash(readFileSync(join(fontDir, font)));
        if (!assets.delete(digest))
          throw Error("Missing or duplicate inlined font " + font);
        assets.add(font.replaceAll("\\", "/") + ":" + digest);
      }
      if ([...assets].some((key) => !key.includes(":")))
        throw Error("Unknown embedded font");
      const reviewed = [...assets].sort().join("\n") + "\n";
      for (const [path, contents] of [
        ["LICENSE-INVENTORY.csv", inventory],
        ["local/licenses/assets.sha256", reviewed],
      ]) {
        if (process.env.REVIEW_LICENSES === "1" && !process.env.CI) {
          const candidate = path.split("/").pop() + ".candidate";
          this.emitFile({
            type: "asset",
            fileName: candidate,
            source: contents,
          });
        } else if (read(path) !== contents.trim()) {
          throw Error(
            "License inventory changed. Review " + path + " before release.",
          );
        }
      }
      this.emitFile({
        type: "asset",
        fileName: "THIRD-PARTY-NOTICES.txt",
        source: credits.join("\n\n") + "\n",
      });
    },
  };
}
