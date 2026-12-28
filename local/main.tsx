import React from "react";
import { createRoot } from "react-dom/client";
import { Excalidraw, MainMenu } from "@excalidraw/excalidraw";
import { clearAppStateForLocalStorage } from "@excalidraw/excalidraw/appState";
import { get, set } from "idb-keyval";

window.EXCALIDRAW_ASSET_PATH = new URL(".", location.href).href;
window.fetch = new Proxy(window.fetch, {
  apply(target, context, args) {
    const url = String(args[0]?.url ?? args[0]);
    if (!/^(blob:|data:)/.test(url)) return Promise.reject(new Error("Network disabled"));
    return Reflect.apply(target, context, args);
  },
});
window.open = () => null;
document.addEventListener("click", event => {
  const link = (event.target as Element).closest?.("a");
  if (link && !/^(blob:|data:)/.test(link.href)) event.preventDefault();
}, true);

async function start() {
  const scene = await get("drawing");
  createRoot(document.getElementById("root")).render(
    <Excalidraw
      initialData={scene}
      validateEmbeddable={false}
      onLinkOpen={(_, event) => event.preventDefault()}
      onChange={(elements, state, files) => {
        set("drawing", { elements, appState: clearAppStateForLocalStorage(state), files })
          .catch(() => document.title = "Autosave failed — save a local copy");
      }}
    >
      <MainMenu>
        <MainMenu.DefaultItems.LoadScene />
        <MainMenu.DefaultItems.SaveToActiveFile />
        <MainMenu.DefaultItems.Export />
        <MainMenu.DefaultItems.SaveAsImage />
        <MainMenu.DefaultItems.ClearCanvas />
        <MainMenu.DefaultItems.ToggleTheme />
        <MainMenu.DefaultItems.ChangeCanvasBackground />
      </MainMenu>
    </Excalidraw>
  );
}
start().catch(() => document.body.textContent = "Enable browser storage to open the editor.");
