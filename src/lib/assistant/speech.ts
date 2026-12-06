import type { Lang } from "./engine";

/** BCP-47 locales used for both speech synthesis and speech recognition. */
export const SPEECH_LOCALE: Record<Lang, string> = {
  fr: "fr-FR",
  en: "en-US",
  ar: "ar-SA",
};

/** Natural/online voices pronounce French and Arabic far better than legacy system voices. */
export const PREFERRED_VOICE = /natural|online|google/i;

/** Strip chat markdown and emoji so the voice never reads syntax out loud. */
export function cleanForSpeech(text: string): string {
  return text
    .replace(/\*\*/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[•·]/g, ", ")
    .replace(/[`_#>]/g, "")
    .replace(/[\p{Extended_Pictographic}\u{FE0F}\p{Regional_Indicator}]/gu, "")
    .replace(/[“”„«»"]/g, "")
    .replace(/^\s*[-*]\s+/gm, "")
    .replace(/\s+[—–]\s+/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Speak one sentence at a time: clearer prosody and no long-utterance freezes in Chrome. */
export function splitSentences(text: string): string[] {
  return text
    .split(/\n+|(?<=[.!?…؟])\s+/u)
    .map((sentence) =>
      cleanForSpeech(sentence)
        .replace(/^[,;:•·\s]+/u, "")
        .replace(/[,;:•·\s]+$/u, "")
        .trim(),
    )
    .filter((sentence) => /[\p{L}\p{N}]/u.test(sentence));
}

/** Whether the browser can pronounce this language with a local voice. */
export function hasVoiceFor(voices: SpeechSynthesisVoice[], lang: Lang): boolean {
  const base = SPEECH_LOCALE[lang].slice(0, 2).toLowerCase();
  return voices.some((voice) => voice.lang.toLowerCase().replace("_", "-").startsWith(base));
}

/** Prefer a natural/online voice, then an exact locale, then a local voice, then any match. */
export function pickVoice(
  voices: SpeechSynthesisVoice[],
  lang: Lang,
): SpeechSynthesisVoice | undefined {
  const locale = SPEECH_LOCALE[lang].toLowerCase().replace("_", "-");
  const base = locale.slice(0, 2);
  const ranked = (candidates: SpeechSynthesisVoice[]) =>
    candidates.find((voice) => PREFERRED_VOICE.test(voice.name)) ??
    candidates.find((voice) => voice.lang.toLowerCase().replace("_", "-") === locale) ??
    candidates.find((voice) => voice.localService) ??
    candidates[0];

  const exact = voices.filter((voice) =>
    voice.lang.toLowerCase().replace("_", "-").startsWith(locale),
  );
  const sameLanguage = voices.filter((voice) =>
    voice.lang.toLowerCase().replace("_", "-").startsWith(base),
  );
  return ranked(exact) ?? ranked(sameLanguage);
}

/** Start in the visitor's language when it is one of the three supported ones. */
export function preferredLang(): Lang {
  if (typeof navigator === "undefined") return "fr";
  const value = (navigator.language || "fr").toLowerCase();
  if (value.startsWith("ar")) return "ar";
  if (value.startsWith("fr")) return "fr";
  return "en";
}

/**
 * English technical vocabulary that must keep its English pronunciation inside
 * a French answer — the rest of the sentence stays on the visitor's voice.
 */
const TECH_TERMS = new Set(
  `ai ml llm rag gpt ocr api rest graphql json yaml xml sql nosql nosql css html npm git github
   react angular vue svelte next nuxt node nestjs express spring boot springboot keycloak kafka
   redis minio docker kubernetes helm jenkins nginx apache postgres postgresql mongodb mysql
   python java javascript typescript fastapi flask django langchain chromadb paddleocr xgboost shap
   frontend backend fullstack microservices microservice jwt oauth oidc rbac bearer scraping
   dockercompose jupyter colab pytorch tensorflow transformers embeddings vector vectorise
   ci cd devops cloud aws azure gcp firebase curl bash shell linux ubuntu windows`.split(/\s+/),
);

/** One run of text spoken by a single voice. `latin` means "English voice". */
export type SpeechSegment = { text: string; latin: boolean };

const isTechToken = (token: string): boolean => {
  const bare = token.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
  if (!bare) return false;
  // A pure number (a year, a count) is read by the local voice, not the English one.
  if (!/\p{L}/u.test(bare)) return false;
  if (TECH_TERMS.has(bare.toLowerCase())) return true;
  if (/\d/.test(bare)) return true; // p5, xgboost2, node20
  if (/^[A-Z0-9]{2,}$/.test(bare)) return true; // JWT, OCR, API, PFE
  if (/[a-z][A-Z]/.test(bare)) return true; // XGBoost, SpringBoot
  if (/^[A-Za-z]+[.#/+][A-Za-z0-9.#/+]*$/.test(bare)) return true; // Node.js, ci/cd
  return bare.includes("-"); // spring-boot, full-stack
};

const hasArabic = (token: string) => /[\p{Script=Arabic}]/u.test(token);
const hasLatin = (token: string) => /[\p{Script=Latin}]/u.test(token);

/**
 * Split a cleaned sentence into voice runs: Arabic words stay on the Arabic
 * voice, English technical terms are handed to the English voice, and ordinary
 * French words keep the French voice.
 */
export function splitByVoice(text: string, lang: Lang): SpeechSegment[] {
  if (lang === "en") return [{ text, latin: true }];

  const segments: SpeechSegment[] = [];
  const push = (raw: string, latin: boolean) => {
    if (!raw) return;
    const last = segments[segments.length - 1];
    if (last && last.latin === latin) last.text += raw;
    else segments.push({ text: raw, latin });
  };

  for (const match of text.matchAll(/\s*\S+/gu)) {
    const token = match[0];
    const bare = token.trim();
    // Punctuation-only tokens follow the voice of the word they follow.
    const latin =
      /[\p{L}\p{N}]/u.test(bare) === false
        ? (segments[segments.length - 1]?.latin ?? lang === "ar")
        : lang === "ar"
          ? !hasArabic(bare) && hasLatin(bare)
          : isTechToken(bare);
    push(token, latin);
  }
  return segments.filter((segment) => /[\p{L}\p{N}]/u.test(segment.text));
}

function configureUtterance(
  text: string,
  lang: Lang,
  rate: number,
  voice?: SpeechSynthesisVoice,
): SpeechSynthesisUtterance {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = SPEECH_LOCALE[lang];
  if (voice) utterance.voice = voice;
  utterance.rate = rate;
  utterance.pitch = 1.12;
  utterance.volume = 1;
  return utterance;
}

/** Build a configured utterance for a single piece of text. */
export function createUtterance(
  text: string,
  lang: Lang,
  rate: number,
  voice?: SpeechSynthesisVoice,
): SpeechSynthesisUtterance {
  return configureUtterance(cleanForSpeech(text), lang, rate, voice);
}

/**
 * Build one utterance per sentence, ready to be queued in order.
 *
 * When an English `latinVoice` is supplied, each sentence is further split
 * into voice runs: technical terms (React, JWT, Docker…) are spoken by the
 * English voice while the surrounding French/Arabic words keep the visitor's
 * voice — so the model names are pronounced correctly in every language.
 */
export function createUtterances(
  text: string,
  lang: Lang,
  rate: number,
  voice?: SpeechSynthesisVoice,
  latinVoice?: SpeechSynthesisVoice,
): SpeechSynthesisUtterance[] {
  const sentences = splitSentences(text);
  if (!latinVoice || latinVoice === voice || lang === "en") {
    return sentences.map((sentence) => configureUtterance(sentence, lang, rate, voice));
  }
  return sentences.flatMap((sentence) =>
    splitByVoice(sentence, lang).map((segment) =>
      segment.latin
        ? configureUtterance(segment.text, "en", rate, latinVoice)
        : configureUtterance(segment.text, lang, rate, voice),
    ),
  );
}
