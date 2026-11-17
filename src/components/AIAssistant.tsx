import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Bot, Mic, RotateCcw, Send, Sparkles, Volume2, VolumeX, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  answer,
  detectLang,
  quickPrompts,
  type Lang,
  type Suggestion,
} from "@/lib/assistant/engine";
import { profile } from "@/data/portfolio";

type ChatMessage = {
  id: number;
  role: "user" | "assistant";
  text: string;
  sources: string[];
  suggestions: Suggestion[];
};

type RecognitionEvent = { results: ArrayLike<{ 0: { transcript: string } }> };
type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: RecognitionEvent) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};
type RecognitionCtor = new () => Recognition;

const welcome: Record<Lang, string> = {
  fr: `Salut, moi c'est Nova 👋\nL'assistant IA de ${profile.firstName}. Je connais ses projets, ses compétences et son parcours. Pose-moi une question !`,
  en: `Hi, I'm Nova 👋\n${profile.firstName}'s AI assistant. I know her projects, skills and background. Ask me anything!`,
  ar: `مرحباً، أنا نوفا 👋\nالمساعد الذكي لغادة. أعرف مشاريعها ومهاراتها ومسارها. اسألني أي شيء!`,
};

const ui = {
  fr: {
    title: "Assistant IA de Ghada",
    subtitle: "RAG · voix · 3 langues",
    placeholder: "Pose ta question…",
    send: "Envoyer",
    listening: "Je t'écoute…",
    sources: "Sources",
    clear: "Effacer",
    voice: "Voix",
    close: "Fermer",
    open: "Ouvrir l'assistant IA",
    thinking: "Nova réfléchit",
  },
  en: {
    title: "Ghada's AI assistant",
    subtitle: "RAG · voice · 3 languages",
    placeholder: "Ask a question…",
    send: "Send",
    listening: "Listening…",
    sources: "Sources",
    clear: "Clear",
    voice: "Voice",
    close: "Close",
    open: "Open AI assistant",
    thinking: "Nova is thinking",
  },
  ar: {
    title: "المساعد الذكي لغادة",
    subtitle: "RAG · صوت · 3 لغات",
    placeholder: "اطرح سؤالك…",
    send: "إرسال",
    listening: "أصغي إليك…",
    sources: "المصادر",
    clear: "مسح",
    voice: "الصوت",
    close: "إغلاق",
    open: "فتح المساعد الذكي",
    thinking: "نوفا يفكر",
  },
} as const;

const languageName: Record<Lang, string> = { fr: "FR", en: "EN", ar: "AR" };
let messageId = 0;
const nextId = () => ++messageId;

/** Tiny inline renderer for **bold** lines — avoids dangerouslySetInnerHTML. */
function RichText({ text }: { text: string }): ReactNode {
  return text.split("\n").map((line, lineIndex) => (
    <span key={lineIndex} className="block">
      {line.split(/(\*\*[^*]+\*\*)/g).map((part, partIndex) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={partIndex} className="font-bold text-foreground">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={partIndex}>{part}</span>
        ),
      )}
    </span>
  ));
}

export function AIAssistant({
  open,
  onOpenChange,
  initialPrompt,
  onPromptConsumed,
  signalsFound = 0,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialPrompt?: string | null;
  onPromptConsumed?: () => void;
  signalsFound?: number;
}) {
  const [lang, setLang] = useState<Lang>("fr");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: nextId(),
      role: "assistant",
      text: welcome.fr,
      sources: [],
      suggestions: quickPrompts.fr,
    },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [listening, setListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const recognitionRef = useRef<Recognition | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const langRef = useRef(lang);
  langRef.current = lang;

  useEffect(() => {
    setSpeechSupported(
      Boolean(
        (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown })
          .SpeechRecognition ||
        (window as unknown as { webkitSpeechRecognition?: unknown }).webkitSpeechRecognition,
      ),
    );
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      recognitionRef.current?.stop();
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  useEffect(() => {
    if (messages.length === 1 && messages[0]?.role === "assistant") {
      const extra =
        signalsFound === 5
          ? `\n\n🔓 Tous les signaux trouvés : demande-moi le briefing complet !`
          : "";
      setMessages([
        { ...messages[0], text: welcome[lang] + extra, suggestions: quickPrompts[lang] },
      ]);
    }
    // Only react to language / progress changes, not to every message.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, signalsFound]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking, open]);

  const speak = (text: string, language: Lang) => {
    if (!autoSpeak || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const clean = text.replace(/\*\*/g, "").replace(/[•·]/g, ", ").replace(/\s+/g, " ").trim();
    const utterance = new SpeechSynthesisUtterance(clean);
    utterance.lang = language === "ar" ? "ar-SA" : language === "fr" ? "fr-FR" : "en-US";
    utterance.rate = 1.02;
    utterance.pitch = 1.05;
    const voices = window.speechSynthesis.getVoices();
    const matching = voices.find((voice) =>
      voice.lang.toLowerCase().startsWith(utterance.lang.slice(0, 2)),
    );
    if (matching) utterance.voice = matching;
    window.speechSynthesis.speak(utterance);
  };

  const send = (value?: string) => {
    const question = (value ?? input).trim();
    if (!question || thinking) return;
    const detected = detectLang(question, lang);
    setLang(detected);
    setInput("");
    setThinking(true);
    setMessages((current) => [
      ...current,
      { id: nextId(), role: "user", text: question, sources: [], suggestions: [] },
    ]);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      const result = answer(question, detected);
      setMessages((current) => [
        ...current,
        {
          id: nextId(),
          role: "assistant",
          text: result.text,
          sources: result.sources,
          suggestions: result.suggestions,
        },
      ]);
      setThinking(false);
      speak(result.text, detected);
    }, 420);
  };

  useEffect(() => {
    if (!initialPrompt || !open) return;
    send(initialPrompt);
    onPromptConsumed?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt, open]);

  const reset = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setThinking(false);
    setMessages([
      {
        id: nextId(),
        role: "assistant",
        text: welcome[lang],
        sources: [],
        suggestions: quickPrompts[lang],
      },
    ]);
  };

  const toggleListening = () => {
    if (!speechSupported) return;
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }
    const scope = window as unknown as {
      SpeechRecognition?: RecognitionCtor;
      webkitSpeechRecognition?: RecognitionCtor;
    };
    const Ctor = scope.SpeechRecognition ?? scope.webkitSpeechRecognition;
    if (!Ctor) return;
    const recognition = new Ctor();
    recognition.lang = lang === "ar" ? "ar-SA" : lang === "fr" ? "fr-FR" : "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript ?? "";
      setInput(transcript);
      send(transcript);
    };
    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
    setListening(true);
    recognition.start();
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    send();
  };

  const t = ui[lang];
  const lastAssistant = [...messages].reverse().find((message) => message.role === "assistant");

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            className="fixed bottom-5 right-5 z-[70]"
          >
            <Button
              onClick={() => onOpenChange(true)}
              size="icon"
              className="animate-pulse-ring size-14 border border-primary/60 bg-gradient-to-br from-primary to-secondary text-lg shadow-neon"
              aria-label={t.open}
              title={t.open}
            >
              <Sparkles className="size-6" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.section
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            dir={lang === "ar" ? "rtl" : "ltr"}
            aria-label={t.title}
            className="glass-panel fixed bottom-4 right-3 z-[75] flex h-[min(76vh,38rem)] w-[min(94vw,26rem)] flex-col overflow-hidden rounded-2xl border-primary/40 shadow-neon sm:bottom-6 sm:right-6"
          >
            <header className="flex items-center gap-3 border-b border-border bg-accent/50 px-4 py-3">
              <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-secondary text-primary-foreground">
                <Bot className="size-5" />
                <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-background bg-emerald-400" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="truncate font-display text-sm font-bold">
                  Nova{" "}
                  <span className="font-normal text-muted-foreground">
                    · {profile.firstName} AI
                  </span>
                </h2>
                <p className="truncate text-[10px] uppercase tracking-wider text-primary-bright">
                  {t.subtitle}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <select
                  value={lang}
                  onChange={(event) => setLang(event.target.value as Lang)}
                  aria-label="Language"
                  className="rounded-full border border-border bg-background/60 px-2 py-1 text-[10px] font-bold text-foreground outline-none focus:border-primary"
                >
                  {(Object.keys(languageName) as Lang[]).map((code) => (
                    <option key={code} value={code}>
                      {languageName[code]}
                    </option>
                  ))}
                </select>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-8"
                  onClick={() => {
                    setAutoSpeak((value) => !value);
                    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
                  }}
                  aria-label={autoSpeak ? `${t.voice}: on` : `${t.voice}: off`}
                  title={autoSpeak ? "Voice on" : "Voice off"}
                >
                  {autoSpeak ? (
                    <Volume2 className="size-4 text-primary-bright" />
                  ) : (
                    <VolumeX className="size-4" />
                  )}
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-8"
                  onClick={reset}
                  aria-label={t.clear}
                  title={t.clear}
                >
                  <RotateCcw className="size-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-8"
                  onClick={() => onOpenChange(false)}
                  aria-label={t.close}
                >
                  <X className="size-4" />
                </Button>
              </div>
            </header>

            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
              aria-live="polite"
            >
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-6 ${message.role === "user" ? "rounded-br-sm bg-primary text-primary-foreground" : "rounded-bl-sm border border-border bg-background/70 text-muted-foreground"}`}
                  >
                    <RichText text={message.text} />
                    {message.sources.length > 0 && (
                      <p className="mt-2 border-t border-border pt-1.5 text-[9px] uppercase tracking-wider text-primary-bright/80">
                        {t.sources}: {message.sources.join(" · ")}
                      </p>
                    )}
                  </div>
                </div>
              ))}

              {thinking && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-2 rounded-2xl rounded-bl-sm border border-border bg-background/70 px-4 py-3 text-[11px] text-muted-foreground">
                    <span className="flex gap-1">
                      {[0, 1, 2].map((dot) => (
                        <span
                          key={dot}
                          className="animate-bounce size-1.5 rounded-full bg-primary-bright"
                          style={{ animationDelay: `${dot * 0.15}s` }}
                        />
                      ))}
                    </span>
                    {t.thinking}
                  </div>
                </div>
              )}

              {!thinking && lastAssistant?.suggestions.length ? (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {lastAssistant.suggestions.map((suggestion) => (
                    <button
                      key={suggestion.label}
                      onClick={() => send(suggestion.prompt)}
                      className="rounded-full border border-primary/40 bg-accent/60 px-2.5 py-1 text-[10px] font-semibold text-foreground transition-colors hover:border-primary hover:bg-primary/20"
                    >
                      {suggestion.label}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            <form
              onSubmit={onSubmit}
              className="flex items-center gap-2 border-t border-border bg-accent/40 p-3"
            >
              {speechSupported && (
                <Button
                  type="button"
                  variant="icon"
                  size="icon"
                  onClick={toggleListening}
                  aria-label={t.listening}
                  title={t.listening}
                  className={`size-9 shrink-0 ${listening ? "border-rose-400 text-rose-300" : ""}`}
                >
                  <Mic className="size-4" />
                </Button>
              )}
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder={t.placeholder}
                aria-label={t.placeholder}
                className="h-10 min-w-0 flex-1 rounded-full border border-border bg-background/80 px-4 text-xs text-foreground outline-none placeholder:text-muted-foreground focus:border-primary"
              />
              <Button
                type="submit"
                size="icon"
                className="size-10 shrink-0"
                aria-label={t.send}
                disabled={!input.trim() || thinking}
              >
                <Send className="size-4" />
              </Button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
