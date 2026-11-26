import type { Lang } from "./engine";
import { splitSentences } from "./speech";

/**
 * Last-resort voice for browsers with no Arabic speech engine installed.
 * Uses the same public Google Translate audio endpoint that many readers use;
 * no API key or project configuration is needed. The caller handles failures.
 */
export function buildTtsUrl(lang: Lang, text: string): string {
  const locale = lang === "ar" ? "ar" : lang === "fr" ? "fr" : "en";
  return `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${locale}&q=${encodeURIComponent(text)}`;
}

export type OnlineVoiceHandlers = {
  onStart?: () => void;
  onEnd: () => void;
  onError: (message: string) => void;
};

/** Speak each sentence as a short audio clip. Returns a function that stops playback. */
export function playOnlineVoice(
  text: string,
  lang: Lang,
  handlers: OnlineVoiceHandlers,
): () => void {
  const sentences = splitSentences(text);
  let index = 0;
  let stopped = false;
  let finished = false;
  let audio: HTMLAudioElement | null = null;

  const fail = () => {
    if (stopped || finished) return;
    finished = true;
    handlers.onError("online-tts");
  };

  const next = () => {
    if (stopped || finished) return;
    const sentence = sentences[index];
    if (!sentence) {
      finished = true;
      handlers.onEnd();
      return;
    }
    index += 1;
    try {
      const element = new Audio(buildTtsUrl(lang, sentence));
      audio = element;
      element.preload = "auto";
      element.onended = next;
      element.onerror = fail;
      if (index === 1) handlers.onStart?.();
      void element.play().catch(fail);
    } catch {
      fail();
    }
  };

  next();

  return () => {
    stopped = true;
    if (audio) {
      audio.onended = null;
      audio.onerror = null;
      audio.pause();
      audio.src = "";
      audio = null;
    }
  };
}
