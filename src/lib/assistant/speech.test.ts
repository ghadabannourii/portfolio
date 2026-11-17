import { afterEach, describe, expect, it } from "vitest";
import { cleanForSpeech, pickVoice, preferredLang, SPEECH_LOCALE } from "./speech";

const voice = (lang: string, localService = false) =>
  ({ lang, localService }) as SpeechSynthesisVoice;

const originalLanguage = navigator.language;
afterEach(() => {
  Object.defineProperty(navigator, "language", {
    value: originalLanguage,
    configurable: true,
  });
});

describe("cleanForSpeech", () => {
  it("removes markdown syntax and emoji but keeps the words", () => {
    expect(cleanForSpeech("**Nova** 👋 —UNIVERSITY— ghada@esprit.tn • phone")).toBe(
      "Nova —UNIVERSITY— ghada@esprit.tn , phone",
    );
  });

  it("collapses line breaks into a single readable sentence", () => {
    expect(cleanForSpeech("Bonjour\n\n  tout le monde  ")).toBe("Bonjour tout le monde");
  });
});

describe("pickVoice", () => {
  it("uses the exact locale first", () => {
    expect(pickVoice([voice("fr-CA"), voice("fr-FR")], "fr")?.lang).toBe("fr-FR");
  });

  it("prefers a local voice when the exact locale is missing", () => {
    expect(pickVoice([voice("fr-BE"), voice("fr-CH", true)], "fr")?.lang).toBe("fr-CH");
  });

  it("returns undefined when the language has no voice", () => {
    expect(pickVoice([voice("en-US"), voice("ar-SA")], "fr")).toBeUndefined();
  });

  it("maps every language to a BCP-47 locale", () => {
    expect(SPEECH_LOCALE).toEqual({ fr: "fr-FR", en: "en-US", ar: "ar-SA" });
  });
});

describe("preferredLang", () => {
  it("detects supported browser languages", () => {
    Object.defineProperty(navigator, "language", { value: "ar-TN", configurable: true });
    expect(preferredLang()).toBe("ar");
    Object.defineProperty(navigator, "language", { value: "fr-FR", configurable: true });
    expect(preferredLang()).toBe("fr");
  });

  it("falls back to English for any other language", () => {
    Object.defineProperty(navigator, "language", { value: "de-DE", configurable: true });
    expect(preferredLang()).toBe("en");
  });
});
