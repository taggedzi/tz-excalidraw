import path from "path";
import { fileURLToPath } from "url";

import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";

import { fontNotices, noticesPlugin } from "./notices.mjs";

const rootDir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);

const assetFileNames = (chunkInfo: { name?: string }) => {
  if (chunkInfo?.name?.endsWith(".woff2")) {
    const family = chunkInfo.name.split("-")[0];
    return `fonts/${family}/[name][extname]`;
  }
  return "assets/[name]-[hash][extname]";
};

export default () => {
  return {
    define: {
      __LOCAL_FONT_NOTICES__: JSON.stringify(fontNotices),
      "import.meta.env.VITE_APP_ENABLE_TRACKING": "false",
    },
    root: "local",
    base: "./",
    resolve: {
      alias: [
        {
          find: /^@excalidraw\/excalidraw$/,
          replacement: path.resolve(rootDir, "packages/excalidraw/index.tsx"),
        },
        {
          find: /^@excalidraw\/excalidraw\/(.*?)/,
          replacement: path.resolve(rootDir, "packages/excalidraw/$1"),
        },
        {
          find: /^@excalidraw\/utils$/,
          replacement: path.resolve(rootDir, "packages/utils/index.ts"),
        },
        {
          find: /^@excalidraw\/utils\/(.*?)/,
          replacement: path.resolve(rootDir, "packages/utils/$1"),
        },
        {
          find: /^@excalidraw\/math$/,
          replacement: path.resolve(rootDir, "packages/math/index.ts"),
        },
        {
          find: /^@excalidraw\/math\/(.*?)/,
          replacement: path.resolve(rootDir, "packages/math/$1"),
        },
      ],
    },
    plugins: [react(), svgr(), noticesPlugin()],
    build: {
      assetsInlineLimit: Infinity,
      outDir: "../deployment",
      emptyOutDir: true,
      rollupOptions: {
        output: { assetFileNames },
      },
    },
  };
};
