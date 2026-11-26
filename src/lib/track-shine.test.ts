import type { MouseEvent } from "react";
import { describe, expect, it } from "vitest";
import { trackShine } from "./track-shine";

describe("trackShine", () => {
  it("writes pointer position as CSS coordinates on the hovered card", () => {
    const element = document.createElement("div");
    element.getBoundingClientRect = () =>
      ({
        left: 100,
        top: 50,
        width: 200,
        height: 100,
        right: 300,
        bottom: 150,
        x: 100,
        y: 50,
        toJSON: () => ({}),
      }) as DOMRect;

    trackShine({
      currentTarget: element,
      clientX: 150,
      clientY: 75,
    } as unknown as MouseEvent<HTMLElement>);

    expect(element.style.getPropertyValue("--mx")).toBe("25%");
    expect(element.style.getPropertyValue("--my")).toBe("25%");
  });
});
