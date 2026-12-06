import { afterEach, describe, expect, it, vi } from "vitest";
import {
  cleanForSpeech,
  createUtterances,
  hasVoiceFor,
  pickVoice,
  preferredLang,
  splitByVoice,
  splitSentences,
  SPEECH_LOCALE,
} from "./speech";

const voice = (lang: string, localService = false, name = "System") =>
  ({ lang, localService, name }) as SpeechSynthesisVoice;

const originalLanguage = navigator.language;
afterEach(() => {
  Object.defineProperty(navigator, "language", {
    value: originalLanguage,
    configurable: true,
  });
  vi.unstubAllGlobals();
});

describe("cleanForSpeech", () => {
  it("removes markdown syntax and emoji but keeps the words", () => {
    expect(cleanForSpeech("**Nova** 👋 ghada@esprit.tn • phone")).toBe(
      "Nova ghada@esprit.tn , phone",
    );
  });

  it("turns em dashes into pauses instead of reading them out", () => {
    expect(cleanForSpeech("Salut — ça va ?")).toBe("Salut, ça va ?");
  });

  it("collapses line breaks into a single readable sentence", () => {
    expect(cleanForSpeech("Bonjour\n\n  tout le monde  ")).toBe("Bonjour tout le monde");
  });
});

describe("splitSentences", () => {
  it("splits Latin and Arabic sentences and drops empty fragments", () => {
    expect(splitSentences("Bonjour ! Comment ça va ? مرحبا، كيف حالك؟")).toEqual([
      "Bonjour !",
      "Comment ça va ?",
      "مرحبا، كيف حالك؟",
    ]);
  });

  it("drops the comma left by a markdown heading before the next sentence", () => {
    expect(splitSentences("**Titre**\n\nUne réponse.")).toEqual(["Titre", "Une réponse."]);
  });

  it("returns nothing for emoji-only answers", () => {
    expect(splitSentences("👋 ✨")).toEqual([]);
  });
});

describe("pickVoice", () => {
  it("uses the exact locale first", () => {
    expect(pickVoice([voice("fr-CA"), voice("fr-FR")], "fr")?.lang).toBe("fr-FR");
  });

  it("prefers a natural/online voice over a local legacy voice", () => {
    const voices = [
      voice("fr-FR", true, "Microsoft Hortense"),
      voice("fr-FR", false, "Google français"),
    ];
    expect(pickVoice(voices, "fr")?.name).toBe("Google français");
  });

  it("prefers a local voice when the exact locale is missing", () => {
    expect(pickVoice([voice("fr-BE"), voice("fr-CH", true)], "fr")?.lang).toBe("fr-CH");
  });

  it("returns undefined when the language has no voice", () => {
    expect(pickVoice([voice("en-US"), voice("ar-SA")], "fr")).toBeUndefined();
  });

  it("detects when a language can be spoken locally", () => {
    expect(hasVoiceFor([voice("en-US"), voice("ar-SA")], "ar")).toBe(true);
    expect(hasVoiceFor([voice("en-US")], "ar")).toBe(false);
  });

  it("maps every language to a BCP-47 locale", () => {
    expect(SPEECH_LOCALE).toEqual({ fr: "fr-FR", en: "en-US", ar: "ar-SA" });
  });
});

describe("createUtterances", () => {
  it("queues one configured utterance per sentence", () => {
    class UtteranceStub {
      text: string;
      lang = "";
      pitch = 1;
      rate = 1;
      volume = 1;
      voice?: SpeechSynthesisVoice;
      constructor(text: string) {
        this.text = text;
      }
    }
    vi.stubGlobal("SpeechSynthesisUtterance", UtteranceStub);

    const french = voice("fr-FR", true, "Microsoft Hortense");
    const utterances = createUtterances("Salut ! Comment ça va ?", "fr", 1.04, french);
    expect(utterances.map((item) => item.text)).toEqual(["Salut !", "Comment ça va ?"]);
    expect(utterances[0]?.lang).toBe("fr-FR");
    expect(utterances[0]?.voice).toBe(french);
    expect(utterances[0]?.pitch).toBe(1.12);
    expect(utterances[0]?.rate).toBe(1.04);
    expect(utterances[0]?.volume).toBe(1);
  });

  it("hands technical terms to the English voice, the rest to the local voice", () => {
    class UtteranceStub {
      text: string;
      lang = "";
      pitch = 1;
      rate = 1;
      volume = 1;
      voice?: SpeechSynthesisVoice;
      constructor(text: string) {
        this.text = text;
      }
    }
    vi.stubGlobal("SpeechSynthesisUtterance", UtteranceStub);

    const french = voice("fr-FR", true, "Microsoft Hortense");
    const english = voice("en-US", false, "Google US English");
    const utterances = createUtterances(
      "Elle utilise React et Docker.",
      "fr",
      1.04,
      french,
      english,
    );

    const tech = utterances.filter((item) => item.voice === english);
    const local = utterances.filter((item) => item.voice === french);
    expect(tech.length).toBeGreaterThan(0);
    expect(local.length).toBeGreaterThan(0);
    expect(tech.every((item) => item.lang === "en-US")).toBe(true);
    expect(local.every((item) => item.lang === "fr-FR")).toBe(true);
    expect(utterances.map((item) => item.text).join("")).toContain("React");
  });

  it("keeps a single voice when no English voice is available", () => {
    class UtteranceStub {
      text: string;
      lang = "";
      pitch = 1;
      rate = 1;
      volume = 1;
      voice?: SpeechSynthesisVoice;
      constructor(text: string) {
        this.text = text;
      }
    }
    vi.stubGlobal("SpeechSynthesisUtterance", UtteranceStub);

    const french = voice("fr-FR", true, "Microsoft Hortense");
    const utterances = createUtterances("Elle utilise React et Docker.", "fr", 1.04, french);
    expect(utterances).toHaveLength(1);
    expect(utterances[0]?.voice).toBe(french);
  });
});

describe("splitByVoice", () => {
  it("marks technical terms as English in a French sentence", () => {
    const segments = splitByVoice("Elle utilise React et Docker.", "fr");
    expect(segments.map((segment) => segment.latin)).toEqual([false, true, false, true]);
    expect(segments.map((segment) => segment.text.trim())).toEqual([
      "Elle utilise",
      "React",
      "et",
      "Docker.",
    ]);
  });

  it("keeps ordinary French words on the French voice", () => {
    const segments = splitByVoice("Elle recherche un stage en 2027.", "fr");
    expect(segments.every((segment) => !segment.latin)).toBe(true);
  });

  it("sends Latin technical terms to the English voice inside Arabic", () => {
    const segments = splitByVoice("تستخدم React و Spring Boot.", "ar");
    expect(segments.some((segment) => segment.latin)).toBe(true);
    expect(segments.some((segment) => !segment.latin)).toBe(true);
  });

  it("marks every English sentence as English", () => {
    expect(splitByVoice("She uses React.", "en")).toEqual([
      { text: "She uses React.", latin: true },
    ]);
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
