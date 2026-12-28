import React from "react";
import { cleanup, render, waitFor } from "./test-utils";
import { Excalidraw } from "../index";
import { API } from "./helpers/api";
import type { ExcalidrawIframeElement } from "../element/types";

const hostileIframe = () =>
  ({
    ...API.createElement({
      type: "iframe",
      x: 0,
      y: 0,
      width: 200,
      height: 200,
    }),
    customData: {
      generationData: {
        status: "done" as const,
        html: `<img src="https://example.invalid/pixel" alt="pixel"><script>document.body.dataset.ran="1"</script>`,
      },
    },
  } as ExcalidrawIframeElement);

describe("embeddables", () => {
  afterEach(() => {
    cleanup();
  });

  it("mounts file HTML for an iframe when embeds are allowed", async () => {
    const { container } = await render(<Excalidraw />);

    API.updateScene({ elements: [hostileIframe()] });

    await waitFor(() => {
      expect(
        container.querySelector("iframe.excalidraw__embeddable"),
      ).not.toBeNull();
    });
  });

  it("does not mount file HTML when embeds are disabled", async () => {
    const { container } = await render(
      <Excalidraw validateEmbeddable={false} />,
    );

    API.updateScene({ elements: [hostileIframe()] });

    await waitFor(() => {
      expect(container.querySelector(".excalidraw")).not.toBeNull();
    });
    expect(container.querySelector("iframe")).toBeNull();
    expect(document.body.dataset.ran).toBeUndefined();
  });
});
