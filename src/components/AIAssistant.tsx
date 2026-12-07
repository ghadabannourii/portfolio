import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  Check,
  ChevronDown,
  Languages,
  Mic,
  MicOff,
  RotateCcw,
  Send,
  Server,
  Settings2,
  Volume2,
  VolumeX,
  X,
  Zap,
} from "lucide-react";
import novaChatbot from "@/assets/ai-assistant.png";
import { Button } from "@/components/ui/button";
import {
  answer,
  detectLang,
  quickPrompts,
  type Lang,
  type Suggestion,
} from "@/lib/assistant/engine";
import {
  askOllama,
  buildContext,
  DEFAULT_OLLAMA_URL,
  listModels,
  pickBestModel,
} from "@/lib/assistant/ollama";
import { playOnlineVoice } from "@/lib/assistant/onlineSpeech";
import { riskRefusal } from "@/lib/assistant/safety";
import {
  createUtterances,
  hasVoiceFor,
  pickVoice,
  preferredLang,
  SPEECH_LOCALE,
} from "@/lib/assistant/speech";
import { profile } from "@/data/portfolio";

type ChatMessage = {
  id: number;
  role: "user" | "assistant";
  text: string;
  sources: string[];
  suggestions: Suggestion[];
  notice: string;
};

type RecognitionEvent = {
  results: ArrayLike<{ 0: { transcript: string }; isFinal: boolean }>;
};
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
    title: "Nova",
    subtitle: "Assistant IA · Ghada",
    badge: "RAG · voix · 3 langues",
    placeholder: "Pose ta question à Nova…",
    send: "Envoyer",
    listening: "Je t'écoute…",
    sources: "Sources",
    clear: "Nouvelle conversation",
    voice: "Voix",
    close: "Fermer",
    open: "Parler à Nova, l'assistant IA",
    thinking: "Nova analyse…",
    online: "en ligne",
    settings: "Réglages",
    language: "Langue",
    engine: "Moteur de réponse",
    local: "RAG local",
    ollama: "Ollama",
    model: "Modèle installé",
    url: "Adresse Ollama",
    scanning: "Recherche du démon…",
    rate: "Vitesse de la voix",
    replay: "Réécouter",
    stopVoice: "Arrêter la voix",
    fallback: "Ollama indisponible — réponse locale",
    offline: "hors ligne",
    micError: "Micro indisponible",
    onlineArabic: "Voix arabe en ligne",
    noArabicVoice:
      "Aucune voix arabe installée : activez la voix en ligne ci-dessous ou ajoutez la langue arabe dans les paramètres du système.",
    voiceError: "Voix en ligne indisponible — réponse affichée sans audio.",
  },
  en: {
    title: "Nova",
    subtitle: "AI assistant · Ghada",
    badge: "RAG · voice · 3 languages",
    placeholder: "Ask Nova anything…",
    send: "Send",
    listening: "Listening…",
    sources: "Sources",
    clear: "New conversation",
    voice: "Voice",
    close: "Close",
    open: "Talk to Nova, the AI assistant",
    thinking: "Nova is thinking…",
    online: "online",
    settings: "Settings",
    language: "Language",
    engine: "Answer engine",
    local: "Local RAG",
    ollama: "Ollama",
    model: "Installed model",
    url: "Ollama address",
    scanning: "Looking for the daemon…",
    rate: "Voice speed",
    replay: "Replay",
    stopVoice: "Stop voice",
    fallback: "Ollama unavailable — local answer",
    offline: "offline",
    micError: "Microphone unavailable",
    onlineArabic: "Online Arabic voice",
    noArabicVoice:
      "No Arabic voice installed: enable the online voice below or add Arabic in your system language settings.",
    voiceError: "Online voice unavailable — answer shown without audio.",
  },
  ar: {
    title: "نوفا",
    subtitle: "المساعد الذكي · غادة",
    badge: "RAG · صوت · 3 لغات",
    placeholder: "اسأل نوفا أي شيء…",
    send: "إرسال",
    listening: "أصغي إليك…",
    sources: "المصادر",
    clear: "محادثة جديدة",
    voice: "الصوت",
    close: "إغلاق",
    open: "تحدث مع نوفا",
    thinking: "نوفا تفكر…",
    online: "متصل",
    settings: "الإعدادات",
    language: "اللغة",
    engine: "محرك الإجابة",
    local: "بحث محلي",
    ollama: "أولاما",
    model: "النموذج المثبّت",
    url: "عنوان أولاما",
    scanning: "جارٍ البحث عن الخادم…",
    rate: "سرعة الصوت",
    replay: "إعادة الاستماع",
    stopVoice: "إيقاف الصوت",
    fallback: "أولاما غير متاح — إجابة محلية",
    offline: "غير متصل",
    micError: "الميكروفون غير متاح",
    onlineArabic: "صوت عربي عبر الإنترنت",
    noArabicVoice:
      "لا يوجد صوت عربي مثبّت: فعّل الصوت عبر الإنترنت أدناه أو أضف اللغة العربية في إعدادات النظام.",
    voiceError: "الصوت عبر الإنترنت غير متاح — الإجابة معروضة بدون صوت.",
  },
} as const;

const languageName: Record<Lang, string> = { fr: "FR", en: "EN", ar: "AR" };
const languageLabel: Record<Lang, string> = {
  fr: "Français",
  en: "English",
  ar: "العربية",
};
let messageId = 0;
const nextId = () => ++messageId;

/** Renders **bold** text and line breaks without dangerouslySetInnerHTML. */
function RichText({ text }: { text: string }): ReactNode {
  return text.split("\n").map((line, lineIndex) => (
    <span key={lineIndex} className="block">
      {line.split(/(\*\*[^*]+\*\*)/g).map((part, partIndex) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={partIndex} className="font-semibold text-foreground">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={partIndex}>{part}</span>
        ),
      )}
    </span>
  ));
}

/** Animated Nova avatar with pulse ring */
function NovaAvatar({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const dims = size === "lg" ? "size-16" : size === "sm" ? "size-8" : "size-11";
  const dot = size === "sm" ? "size-2.5" : "size-3";
  return (
    <span className={`relative shrink-0 grid ${dims} place-items-center`}>
      <span
        className={`absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 animate-ping opacity-40`}
      />
      <span
        className={`relative grid ${dims} place-items-center overflow-hidden rounded-full bg-background/80 ring-1 ring-primary/40 shadow-neon`}
      >
        <img src={novaChatbot} alt="" aria-hidden className="size-full object-contain p-0.5" />
      </span>
      <span
        className={`absolute -bottom-0.5 -right-0.5 ${dot} rounded-full border-2 border-background bg-emerald-400`}
      />
    </span>
  );
}

/** Thinking indicator with animated dots */
function ThinkingBubble({ label }: { label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-start gap-2.5"
    >
      <NovaAvatar size="sm" />
      <div className="flex items-center gap-2 rounded-2xl rounded-tl-sm border border-primary/20 bg-accent/40 px-4 py-2.5 text-[11px] text-muted-foreground backdrop-blur-sm">
        <span className="flex gap-1">
          {[0, 1, 2].map((dot) => (
            <span
              key={dot}
              className="animate-bounce size-1.5 rounded-full bg-primary-bright"
              style={{ animationDelay: `${dot * 0.18}s` }}
            />
          ))}
        </span>
        <span>{label}</span>
      </div>
    </motion.div>
  );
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
  // Keep the first client render identical to the server render (French), then
  // adopt the visitor's language after hydration to avoid attribute mismatches.
  const [lang, setLang] = useState<Lang>("fr");
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: nextId(),
      role: "assistant",
      text: welcome.fr,
      sources: [],
      suggestions: quickPrompts.fr,
      notice: "",
    },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [listening, setListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [engine, setEngine] = useState<"local" | "ollama">("local");
  const [ollamaUrl, setOllamaUrl] = useState(DEFAULT_OLLAMA_URL);
  const [models, setModels] = useState<string[]>([]);
  const [model, setModel] = useState("");
  const [ollamaState, setOllamaState] = useState<"idle" | "scanning" | "ready" | "offline">("idle");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [voiceRate, setVoiceRate] = useState(1.04);
  const [speakingId, setSpeakingId] = useState<number | null>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voicesLoaded, setVoicesLoaded] = useState(false);
  const [onlineArabic, setOnlineArabic] = useState(true);
  const [voiceError, setVoiceError] = useState(false);
  const recognitionRef = useRef<Recognition | null>(null);
  const langRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const speakTokenRef = useRef(0);
  const stopOnlineRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    setLang(preferredLang());
    setSpeechSupported(
      Boolean(
        (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown })
          .SpeechRecognition ||
        (window as unknown as { webkitSpeechRecognition?: unknown }).webkitSpeechRecognition,
      ),
    );
    return () => {
      recognitionRef.current?.stop();
      stopOnlineRef.current?.();
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  // Close the language menu when clicking outside or collapsing the panel.
  useEffect(() => {
    if (!langOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!langRef.current?.contains(event.target as Node)) setLangOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [langOpen]);

  useEffect(() => {
    setLangOpen(false);
  }, [open]);

  // Voices are loaded asynchronously by the browser; Aya-style natural voices
  // are only usable once the voiceschanged event has fired.
  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    const refresh = () => {
      const available = window.speechSynthesis.getVoices();
      setVoices(available);
      if (available.length > 0) setVoicesLoaded(true);
    };
    refresh();
    window.speechSynthesis.addEventListener("voiceschanged", refresh);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", refresh);
  }, []);

  // Restore the preferred engine locally — no network call until Ollama is enabled.
  useEffect(() => {
    try {
      const saved = localStorage.getItem("nova-engine");
      if (saved === "ollama" || saved === "local") setEngine(saved);
      const savedModel = localStorage.getItem("nova-ollama-model");
      if (savedModel) setModel(savedModel);
      if (localStorage.getItem("nova-online-arabic") === "0") setOnlineArabic(false);
    } catch {
      // Private browsing: keep the defaults.
    }
  }, []);

  // Discover installed models only when the Ollama engine is selected.
  useEffect(() => {
    if (engine !== "ollama") return;
    let cancelled = false;
    setOllamaState("scanning");
    listModels(ollamaUrl)
      .then((names) => {
        if (cancelled) return;
        let saved: string | null = null;
        try {
          saved = localStorage.getItem("nova-ollama-model");
        } catch {
          // Preference storage is optional.
        }
        const best = saved && names.includes(saved) ? saved : pickBestModel(names);
        setModels(names);
        setModel(best ?? "");
        setOllamaState(best ? "ready" : "offline");
      })
      .catch(() => {
        if (cancelled) return;
        setModels([]);
        setModel("");
        setOllamaState("offline");
      });
    return () => {
      cancelled = true;
    };
  }, [engine, ollamaUrl]);

  useEffect(() => {
    try {
      localStorage.setItem("nova-engine", engine);
    } catch {
      // Non-critical preference.
    }
  }, [engine]);

  useEffect(() => {
    try {
      localStorage.setItem("nova-online-arabic", onlineArabic ? "1" : "0");
    } catch {
      // Non-critical preference.
    }
  }, [onlineArabic]);

  useEffect(() => {
    if (messages.length === 1 && messages[0]?.role === "assistant") {
      const extra =
        signalsFound === 5
          ? `\n\n🔓 Tous les signaux trouvés : demande-moi le résumé complet !`
          : "";
      setMessages([
        { ...messages[0], text: welcome[lang] + extra, suggestions: quickPrompts[lang] },
      ]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, signalsFound]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking, open]);

  // Focus input when panel opens
  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 300);
    return () => clearTimeout(timer);
  }, [open]);

  const stopSpeaking = () => {
    speakTokenRef.current += 1;
    stopOnlineRef.current?.();
    stopOnlineRef.current = null;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  };

  const speak = (text: string, language: Lang, id?: number, force = false) => {
    if ((!force && !autoSpeak) || typeof window === "undefined" || !("speechSynthesis" in window))
      return;

    const token = speakTokenRef.current + 1;
    speakTokenRef.current = token;
    stopOnlineRef.current?.();
    stopOnlineRef.current = null;
    window.speechSynthesis.cancel();
    setVoiceError(false);

    const clearWhenDone = () => {
      if (speakTokenRef.current === token) setSpeakingId(null);
    };

    // No Arabic engine in the browser: fall back to a public audio voice.
    if (language === "ar" && !hasVoiceFor(voices, "ar")) {
      if (!onlineArabic) return;
      if (id !== undefined) setSpeakingId(id);
      stopOnlineRef.current = playOnlineVoice(text, language, {
        onEnd: clearWhenDone,
        onError: () => {
          if (speakTokenRef.current !== token) return;
          setSpeakingId(null);
          setVoiceError(true);
        },
      });
      return;
    }

    const voice = pickVoice(voices, language);
    // French is read entirely by the French voice, technical terms included.
    // Only Arabic hands Latin technical terms to an English voice.
    const latinVoice = language === "ar" ? pickVoice(voices, "en") : undefined;
    const utterances = createUtterances(text, language, voiceRate, voice, latinVoice);
    if (utterances.length === 0) return;
    if (id !== undefined) setSpeakingId(id);
    utterances.forEach((utterance, index) => {
      if (id !== undefined && index === 0) {
        utterance.onstart = () => {
          if (speakTokenRef.current === token) setSpeakingId(id);
        };
      }
      if (id !== undefined && index === utterances.length - 1) {
        utterance.onend = clearWhenDone;
        utterance.onerror = clearWhenDone;
      }
      window.speechSynthesis.speak(utterance);
    });
  };

  const send = async (value?: string) => {
    const question = (value ?? input).trim();
    if (!question || thinking) return;
    const detected = detectLang(question, lang);
    setLang(detected);
    setInput("");
    setThinking(true);
    setMessages((current) => [
      ...current,
      {
        id: nextId(),
        role: "user",
        text: question,
        sources: [],
        suggestions: [],
        notice: "",
      },
    ]);

    const requestId = requestRef.current + 1;
    requestRef.current = requestId;

    try {
      // Security guard rail: risky questions are refused before any model call.
      const refusal = riskRefusal(question, detected);
      if (refusal) {
        if (requestRef.current !== requestId) return;
        setMessages((current) => [
          ...current,
          {
            id: nextId(),
            role: "assistant",
            text: refusal,
            sources: [],
            suggestions: [],
            notice: "",
          },
        ]);
        setThinking(false);
        speak(refusal, detected);
        return;
      }

      if (engine === "ollama" && model) {
        const context = buildContext(question, detected);
        const text = await askOllama({
          baseUrl: ollamaUrl,
          model,
          question,
          lang: detected,
          context: context.text,
        });
        if (requestRef.current !== requestId) return;
        setMessages((current) => [
          ...current,
          {
            id: nextId(),
            role: "assistant",
            text,
            sources: context.sources,
            suggestions: [],
            notice: "",
          },
        ]);
        setThinking(false);
        speak(text, detected);
        return;
      }

      await new Promise((resolve) => setTimeout(resolve, 420));
      if (requestRef.current !== requestId) return;
      const result = answer(question, detected);
      setMessages((current) => [
        ...current,
        {
          id: nextId(),
          role: "assistant",
          text: result.text,
          sources: result.sources,
          suggestions: result.suggestions,
          notice: "",
        },
      ]);
      setThinking(false);
      speak(result.text, detected);
    } catch {
      if (requestRef.current !== requestId) return;
      const result = answer(question, detected);
      setMessages((current) => [
        ...current,
        {
          id: nextId(),
          role: "assistant",
          text: result.text,
          sources: result.sources,
          suggestions: result.suggestions,
          notice: engine === "ollama" ? ui[detected].fallback : "",
        },
      ]);
      setThinking(false);
      speak(result.text, detected);
    }
  };

  useEffect(() => {
    if (!initialPrompt || !open) return;
    void send(initialPrompt);
    onPromptConsumed?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt, open]);

  const reset = () => {
    requestRef.current += 1;
    stopSpeaking();
    setThinking(false);
    setMessages([
      {
        id: nextId(),
        role: "assistant",
        text: welcome[lang],
        sources: [],
        suggestions: quickPrompts[lang],
        notice: "",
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
    recognition.lang = SPEECH_LOCALE[lang];
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.onresult = (event) => {
      let finalText = "";
      let interim = "";
      for (let index = 0; index < event.results.length; index += 1) {
        const result = event.results[index];
        if (!result) continue;
        const transcript = result[0]?.transcript ?? "";
        if (result.isFinal) finalText += transcript;
        else interim += transcript;
      }
      if (finalText.trim()) {
        setInput(finalText.trim());
        void send(finalText.trim());
      } else {
        setInput(interim);
      }
    };
    recognition.onerror = () => {
      setListening(false);
      setInput("");
    };
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
    setListening(true);
    recognition.start();
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    void send();
  };

  const t = ui[lang];
  const missingArabicVoice = voicesLoaded && lang === "ar" && !hasVoiceFor(voices, "ar");
  const voiceNotice =
    missingArabicVoice && (voiceError || !onlineArabic)
      ? voiceError
        ? t.voiceError
        : t.noArabicVoice
      : "";
  const lastAssistant = [...messages].reverse().find((m) => m.role === "assistant");
  const ollamaStatusLabel =
    ollamaState === "ready"
      ? model
      : ollamaState === "scanning"
        ? t.scanning
        : ollamaState === "offline"
          ? t.offline
          : "";

  return (
    <>
      {/* Floating trigger button */}
      <AnimatePresence>
        {!open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 10 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            className="fixed bottom-5 right-5 z-[70]"
          >
            <button
              onClick={() => onOpenChange(true)}
              aria-label={t.open}
              title={t.open}
              className="group relative grid size-16 place-items-center rounded-full border border-primary/50 bg-gradient-to-br from-primary to-secondary shadow-neon transition-transform hover:scale-110 active:scale-95"
            >
              {/* outer pulse ring */}
              <span className="animate-pulse-ring absolute inset-0 rounded-full border border-primary/40" />
              <img
                src={novaChatbot}
                alt=""
                aria-hidden
                className="size-10 object-contain transition-transform group-hover:rotate-12"
              />
              {/* "Nova" label on hover */}
              <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-border bg-background/90 px-3 py-1 text-[10px] font-bold tracking-wider text-foreground opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                Ask Nova
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.section
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
            dir={lang === "ar" ? "rtl" : "ltr"}
            aria-label={t.title}
            className="fixed bottom-4 right-3 z-[75] flex h-[min(80vh,42rem)] w-[min(96vw,27rem)] flex-col overflow-hidden rounded-2xl border border-primary/30 bg-[oklch(0.13_0.04_317/92%)] shadow-neon backdrop-blur-xl sm:bottom-6 sm:right-6"
          >
            {/* Header */}
            <header className="relative flex items-center gap-3 border-b border-border/60 px-4 py-3.5">
              {/* subtle gradient glow behind header */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10"
              />

              <NovaAvatar size="md" />

              <div className="relative min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-sm font-bold">{t.title}</h2>
                  <span className="rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-primary-bright">
                    {engine === "ollama" ? (
                      <Server className="mr-0.5 inline-block size-2.5" />
                    ) : (
                      <Zap className="mr-0.5 inline-block size-2.5" />
                    )}
                    {engine === "ollama" ? "Ollama" : "RAG"}
                  </span>
                </div>
                <p className="text-[10px] text-muted-foreground">
                  {t.subtitle} <span className="text-emerald-400">· {t.online}</span>
                </p>
              </div>

              {/* Controls */}
              <div className="relative flex items-center gap-0.5">
                <button
                  onClick={() => setSettingsOpen((value) => !value)}
                  aria-label={t.settings}
                  aria-expanded={settingsOpen}
                  title={t.settings}
                  className={`grid size-8 place-items-center rounded-lg transition-colors hover:bg-accent/60 hover:text-foreground ${
                    settingsOpen ? "bg-accent/60 text-primary-bright" : "text-muted-foreground"
                  }`}
                >
                  <Settings2 className="size-3.5" />
                </button>

                {/* Language selector */}
                <div ref={langRef} className="relative">
                  <button
                    type="button"
                    onClick={() => setLangOpen((value) => !value)}
                    aria-label={t.language}
                    aria-expanded={langOpen}
                    aria-haspopup="listbox"
                    title={t.language}
                    className={`flex h-8 cursor-pointer items-center gap-1 rounded-lg border px-2 text-[10px] font-bold outline-none transition-colors ${
                      langOpen
                        ? "border-primary/70 bg-primary/15 text-primary-bright"
                        : "border-border/60 bg-background/50 text-foreground hover:border-primary/60 hover:text-primary-bright"
                    }`}
                  >
                    <Languages className="size-3.5" />
                    {languageName[lang]}
                    <ChevronDown
                      className={`size-3 transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  <AnimatePresence>
                    {langOpen && (
                      <motion.div
                        role="listbox"
                        aria-label={t.language}
                        initial={{ opacity: 0, y: -6, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.96 }}
                        transition={{ duration: 0.16, ease: "easeOut" }}
                        className="absolute end-0 top-full z-50 mt-1.5 w-40 origin-top-end rounded-xl border border-primary/30 bg-[oklch(0.13_0.04_317/97%)] p-1 shadow-neon backdrop-blur-xl"
                      >
                        {(Object.keys(languageName) as Lang[]).map((code) => {
                          const active = code === lang;
                          return (
                            <button
                              key={code}
                              type="button"
                              role="option"
                              aria-selected={active}
                              onClick={() => {
                                setLang(code);
                                setLangOpen(false);
                              }}
                              className={`flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-start text-[11px] font-semibold transition-colors ${
                                active
                                  ? "bg-primary/20 text-primary-bright"
                                  : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                              }`}
                            >
                              <span
                                className={`grid size-5 shrink-0 place-items-center rounded-md border text-[9px] font-bold tracking-wide ${
                                  active
                                    ? "border-primary/50 bg-primary/15 text-primary-bright"
                                    : "border-border/60 bg-background/50 text-muted-foreground"
                                }`}
                              >
                                {languageName[code]}
                              </span>
                              <span className="flex-1 truncate">{languageLabel[code]}</span>
                              {active && (
                                <Check className="size-3.5 shrink-0 text-primary-bright" />
                              )}
                            </button>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <button
                  onClick={() => {
                    const next = !autoSpeak;
                    setAutoSpeak(next);
                    if (!next) stopSpeaking();
                  }}
                  aria-label={autoSpeak ? t.stopVoice : t.voice}
                  title={autoSpeak ? t.voice : t.voice}
                  className="grid size-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground"
                >
                  {autoSpeak ? (
                    <Volume2 className="size-3.5 text-primary-bright" />
                  ) : (
                    <VolumeX className="size-3.5" />
                  )}
                </button>

                <button
                  onClick={reset}
                  aria-label={t.clear}
                  title={t.clear}
                  className="grid size-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground"
                >
                  <RotateCcw className="size-3.5" />
                </button>

                <button
                  onClick={() => onOpenChange(false)}
                  aria-label={t.close}
                  className="grid size-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-accent/60 hover:text-rose-400"
                >
                  <X className="size-3.5" />
                </button>
              </div>
            </header>

            {/* Settings — engine, model and voice, collapsed by default */}
            <AnimatePresence initial={false}>
              {settingsOpen && (
                <motion.div
                  key="settings"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden border-b border-border/60 bg-background/45"
                >
                  <div className="space-y-3 px-4 py-3 text-[10px]">
                    <div>
                      <p className="mb-1.5 font-bold uppercase tracking-wider text-muted-foreground">
                        {t.engine}
                      </p>
                      <div className="grid grid-cols-2 gap-1.5">
                        {(["local", "ollama"] as const).map((mode) => (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => setEngine(mode)}
                            className={`rounded-lg border px-2.5 py-1.5 font-semibold transition-colors ${
                              engine === mode
                                ? "border-primary/60 bg-primary/15 text-primary-bright"
                                : "border-border/60 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                            }`}
                          >
                            {mode === "local" ? t.local : t.ollama}
                          </button>
                        ))}
                      </div>
                    </div>

                    {engine === "ollama" && (
                      <>
                        <label className="block">
                          <span className="mb-1 block text-muted-foreground">{t.url}</span>
                          <input
                            value={ollamaUrl}
                            onChange={(event) => setOllamaUrl(event.target.value)}
                            spellCheck={false}
                            className="h-8 w-full rounded-lg border border-border/60 bg-background/60 px-2.5 font-mono text-[10px] outline-none transition-colors focus:border-primary/60"
                          />
                        </label>
                        <label className="block">
                          <span className="mb-1 flex items-center justify-between gap-2 text-muted-foreground">
                            {t.model}
                            <span
                              className={`truncate font-mono text-[9px] ${
                                ollamaState === "ready"
                                  ? "text-emerald-400"
                                  : ollamaState === "offline"
                                    ? "text-rose-300"
                                    : "text-gold"
                              }`}
                            >
                              {ollamaStatusLabel}
                            </span>
                          </span>
                          <select
                            value={model}
                            onChange={(event) => {
                              setModel(event.target.value);
                              try {
                                localStorage.setItem("nova-ollama-model", event.target.value);
                              } catch {
                                // Optional preference.
                              }
                            }}
                            disabled={models.length === 0}
                            className="h-8 w-full cursor-pointer rounded-lg border border-border/60 bg-background/60 px-2 text-[10px] font-semibold outline-none transition-colors focus:border-primary/60 disabled:opacity-50"
                          >
                            {models.length > 0 ? (
                              models.map((name) => (
                                <option key={name} value={name}>
                                  {name}
                                </option>
                              ))
                            ) : (
                              <option value="">{t.offline}</option>
                            )}
                          </select>
                        </label>
                        <p className="text-[9px] leading-4 text-muted-foreground/70">
                          {lang === "fr"
                            ? "Ollama doit tourner en local sur le port 11434. Qwen 2.5 est recommandé pour FR/EN/AR."
                            : lang === "ar"
                              ? "يجب تشغيل أولاما محلياً على المنفذ 11434. يُنصح بـ Qwen 2.5 للغات الثلاث."
                              : "Ollama must run locally on port 11434. Qwen 2.5 is recommended for FR/EN/AR."}
                        </p>
                      </>
                    )}

                    <label className="block">
                      <span className="mb-1 flex items-center justify-between text-muted-foreground">
                        {t.rate}
                        <span className="font-mono text-foreground/80">
                          {voiceRate.toFixed(2)}×
                        </span>
                      </span>
                      <input
                        type="range"
                        min="0.8"
                        max="1.3"
                        step="0.05"
                        value={voiceRate}
                        onChange={(event) => setVoiceRate(Number(event.target.value))}
                        className="w-full accent-[var(--primary)]"
                      />
                    </label>

                    <label className="flex cursor-pointer items-center justify-between gap-2 text-muted-foreground">
                      {t.onlineArabic}
                      <input
                        type="checkbox"
                        checked={onlineArabic}
                        onChange={(event) => {
                          setOnlineArabic(event.target.checked);
                          if (!event.target.checked) stopSpeaking();
                        }}
                        className="size-3.5 accent-[var(--primary)]"
                      />
                    </label>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Messages area */}
            <div
              ref={scrollRef}
              className="nova-scrollbar flex-1 space-y-4 overflow-y-auto px-4 py-5"
              aria-live="polite"
              aria-atomic="false"
            >
              {messages.map((message, idx) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: idx === messages.length - 1 ? 0 : 0 }}
                  className={`flex items-end gap-2.5 ${message.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                >
                  {/* Avatar — assistant only */}
                  {message.role === "assistant" && <NovaAvatar size="sm" />}

                  <div className={`max-w-[84%] space-y-1.5`}>
                    <div
                      className={`rounded-2xl px-3.5 py-2.5 text-[12.5px] leading-[1.65] ${
                        message.role === "user"
                          ? "rounded-br-sm bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-sm"
                          : "rounded-tl-sm border border-border/50 bg-accent/30 text-foreground/90 backdrop-blur-sm"
                      }`}
                    >
                      <RichText text={message.text} />
                    </div>

                    {message.role === "assistant" && (
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 px-1">
                        <button
                          type="button"
                          onClick={() =>
                            speakingId === message.id
                              ? stopSpeaking()
                              : speak(message.text, lang, message.id, true)
                          }
                          aria-label={speakingId === message.id ? t.stopVoice : t.replay}
                          className="inline-flex items-center gap-1 text-[9px] font-semibold text-muted-foreground/70 transition-colors hover:text-primary-bright"
                        >
                          {speakingId === message.id ? (
                            <VolumeX className="size-2.5" />
                          ) : (
                            <Volume2 className="size-2.5" />
                          )}
                          {speakingId === message.id ? t.stopVoice : t.replay}
                        </button>
                        {message.sources.length > 0 && (
                          <p className="inline-flex items-center gap-1 text-[9px] font-semibold uppercase tracking-wider text-primary-bright/70">
                            <span className="size-1 rounded-full bg-primary-bright/60" />
                            {t.sources}: {message.sources.join(" · ")}
                          </p>
                        )}
                      </div>
                    )}

                    {message.notice && (
                      <p className="px-1 text-[9px] font-semibold text-amber-300/90">
                        {message.notice}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}

              {voiceNotice && (
                <p className="rounded-lg border border-amber-400/25 bg-amber-400/5 px-3 py-2 text-[10px] leading-4 text-amber-200/85">
                  {voiceNotice}
                </p>
              )}

              {/* Thinking animation */}
              {thinking && <ThinkingBubble label={t.thinking} />}

              {/* Quick suggestion chips */}
              <AnimatePresence>
                {!thinking && lastAssistant?.suggestions.length ? (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-wrap gap-1.5 pt-1"
                  >
                    {lastAssistant.suggestions.map((s, i) => (
                      <motion.button
                        key={s.label}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.06 }}
                        onClick={() => void send(s.prompt)}
                        className="rounded-full border border-primary/30 bg-primary/8 px-2.5 py-1 text-[10px] font-semibold text-foreground/80 transition-all hover:border-primary/60 hover:bg-primary/15 hover:text-foreground active:scale-95"
                      >
                        {s.label}
                      </motion.button>
                    ))}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            {/* Input bar */}
            <form
              onSubmit={onSubmit}
              className="relative flex items-center gap-2 border-t border-border/50 bg-background/40 px-3 py-3 backdrop-blur-sm"
            >
              {/* Listening indicator */}
              <AnimatePresence>
                {listening && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-x-0 -top-7 flex items-center justify-center gap-2 text-[10px] font-semibold text-rose-300"
                  >
                    <span className="size-1.5 animate-pulse rounded-full bg-rose-400" />
                    {t.listening}
                  </motion.div>
                )}
              </AnimatePresence>

              {speechSupported && (
                <button
                  type="button"
                  onClick={toggleListening}
                  aria-label={t.listening}
                  className={`grid size-9 shrink-0 place-items-center rounded-xl transition-all ${
                    listening
                      ? "border border-rose-400/60 bg-rose-400/15 text-rose-300"
                      : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                  }`}
                >
                  {listening ? <MicOff className="size-4" /> : <Mic className="size-4" />}
                </button>
              )}

              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.placeholder}
                aria-label={t.placeholder}
                disabled={thinking}
                className="h-10 min-w-0 flex-1 rounded-xl border border-border/50 bg-background/60 px-4 text-[12.5px] text-foreground outline-none placeholder:text-muted-foreground/60 transition-colors focus:border-primary/60 disabled:opacity-60"
              />

              <motion.button
                type="submit"
                whileTap={{ scale: 0.9 }}
                disabled={!input.trim() || thinking}
                aria-label={t.send}
                className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-sm transition-all hover:shadow-neon disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Send className="size-4" />
              </motion.button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
