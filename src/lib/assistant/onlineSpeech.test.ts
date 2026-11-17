import { describe, expect, it } from "vitest";
import { buildTtsUrl } from "./onlineSpeech";

describe("buildTtsUrl", () => {
  it("uses the Arabic audio endpoint and encodes the sentence", () => {
    const url = new URL(buildTtsUrl("ar", "مرحبا يا غادة"));
    expect(url.searchParams.get("tl")).toBe("ar");
    expect(url.searchParams.get("q")).toBe("مرحبا يا غادة");
  });

  it("uses French and English locales for the other answers", () => {
    expect(new URL(buildTtsUrl("fr", "bonjour")).searchParams.get("tl")).toBe("fr");
    expect(new URL(buildTtsUrl("en", "hello")).searchParams.get("tl")).toBe("en");
  });
});
