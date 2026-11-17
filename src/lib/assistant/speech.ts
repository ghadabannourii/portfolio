import type { Lang } from "./engine";

/** BCP-47 locales used for both speech synthesis and speech recognition. */
export const SPEECH_LOCALE: Record<Lang, string> = {
  fr: "fr-FR",
  en: "en-US",
  ar: "ar-SA",
};

/** Strip chat markdown and emoji so the voice never reads syntax out loud. */
export function cleanForSpeech(text: string): string {
  return text
    .replace(/\*\*/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[•·]/g, ", ")
    .replace(/[`_#>]/g, "")
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "")
    .replace(/\u{FE0F}/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Prefer an exact locale, then a local voice, then any voice in that language. */
export function pickVoice(
  voices: SpeechSynthesisVoice[],
  lang: Lang,
): SpeechSynthesisVoice | undefined {
  const locale = SPEECH_LOCALE[lang].toLowerCase().replace("_", "-");
  const base = locale.slice(0, 2);
  const candidates = voices.filter((voice) =>
    voice.lang.toLowerCase().replace("_", "-").startsWith(base),
  );
  return (
    candidates.find((voice) => voice.lang.toLowerCase().replace("_", "-") === locale) ??
    candidates.find((voice) => voice.localService) ??
    candidates[0]
  );
}

/** Start in the visitor's language when it is one of the three supported ones. */
export function preferredLang(): Lang {
  if (typeof navigator === "undefined") return "fr";
  const value = (navigator.language || "fr").toLowerCase();
  if (value.startsWith("ar")) return "ar";
  if (value.startsWith("fr")) return "fr";
  return "en";
}

/** Build a configured utterance for the requested language. */
export function createUtterance(text: string, lang: Lang, rate: number): SpeechSynthesisUtterance {
  const utterance = new SpeechSynthesisUtterance(cleanForSpeech(text));
  utterance.lang = SPEECH_LOCALE[lang];
  utterance.rate = rate;
  utterance.pitch = lang === "ar" ? 1 : 1.04;
  utterance.volume = 1;
  return utterance;
}
