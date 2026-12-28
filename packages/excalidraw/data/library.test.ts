import { validateLibraryUrl } from "./library";

describe("validateLibraryUrl", () => {
  it("rejects every remote library URL", () => {
    expect(() =>
      validateLibraryUrl("https://libraries.excalidraw.com/libraries"),
    ).toThrow(/disabled/);
    expect(() =>
      validateLibraryUrl(
        "https://raw.githubusercontent.com/excalidraw/excalidraw-libraries/main/libraries.json",
      ),
    ).toThrow(/disabled/);
    expect(() =>
      validateLibraryUrl("https://excalidraw.com", ["excalidraw.com"]),
    ).toThrow(/disabled/);
  });
});
