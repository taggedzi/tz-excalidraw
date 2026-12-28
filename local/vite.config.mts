import upstream from "../excalidraw-app/vite.config.mts";

import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";

export default (env) => {
  const { resolve, build } = upstream(env);
  return {
    define: { "import.meta.env.VITE_APP_ENABLE_TRACKING": "false" },
    root: "local",
    base: "./",
    resolve,
    plugins: [react(), svgr()],
    build: {
      assetsInlineLimit: Infinity,
      outDir: "../deployment",
      emptyOutDir: true,
      rollupOptions: { output: { assetFileNames: build.rollupOptions.output.assetFileNames } },
    },
  };
};
