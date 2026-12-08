import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { AnimatePresence, motion, useReducedMotion, useScroll } from "motion/react";
import novaChatbot from "@/assets/ai-assistant.png";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type MouseEvent,
  type ReactNode,
} from "react";
import {
  Activity,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  BookOpen,
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  Camera,
  Check,
  Clock3,
  Code2,
  Copy,
  Database,
  Download,
  ExternalLink,
  FileText,
  FolderOpen,
  Github,
  GraduationCap,
  Heart,
  Linkedin,
  Loader2,
  Mail,
  Map,
  Menu,
  Mic2,
  Minus,
  Music2,
  Phone,
  Play,
  Radio,
  Rocket,
  Send,
  Server,
  ShieldCheck,
  Sparkles,
  Square,
  Volume2,
  X,
  Zap,
} from "lucide-react";
import {
  SiAngular,
  SiBootstrap,
  SiDjango,
  SiDocker,
  SiDotnet,
  SiFastapi,
  SiGithubactions,
  SiHtml5,
  SiJavascript,
  SiKeycloak,
  SiKubernetes,
  SiLaravel,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiPostgresql,
  SiPython,
  SiRabbitmq,
  SiReact,
  SiSpringboot,
  SiStripe,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { AIAssistant } from "@/components/AIAssistant";
import { CommandPalette } from "@/components/CommandPalette";
import { RecruiterDock } from "@/components/RecruiterDock";
import { SignalProgress, SignalToken } from "@/components/SignalHunt";
import {
  AuroraBackground,
  ChapterDivider,
  Counter,
  CursorGlow,
  Magnetic,
  Marquee,
  OrbitRing,
  RevealText,
  ScrollCue,
  ShineOverlay,
  Typewriter,
} from "@/components/VisualEffects";

import { useSignalHunt } from "@/hooks/use-signal-hunt";
import { contactSchema, firstContactError } from "@/lib/contact";
import { buildMailto } from "@/lib/mailto";
import { submitContact } from "@/functions/contact";
import { trackShine } from "@/lib/track-shine";
import {
  certificates,
  education,
  experience,
  hasRealLink,
  profile,
  projects,
  signals,
  skillGroups,
  type Project,
} from "@/data/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ghada Bannouri | Software Engineering Portfolio" },
      {
        name: "description",
        content:
          "Portfolio de Ghada Bannouri : projets web, IA, cloud et fintech, compétences techniques et certificats. Posez vos questions à Nova, son assistant IA vocal.",
      },
      { property: "og:title", content: "Ghada Bannouri | Software Engineering Portfolio" },
      {
        property: "og:description",
        content: "Building intelligent, scalable and modern web applications.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "certificates", label: "Certificates" },
  { id: "assistant", label: "Ask Nova" },
  { id: "contact", label: "Contact" },
];

/** File-explorer paths used by the window chrome on each section. */
const sectionPaths: Record<string, string> = {
  about: "PROFILE",
  skills: "SKILLS",
  experience: "JOURNEY",
  projects: "WORKS",
  certificates: "CERTIFICATES",
  assistant: "NOVA.EXE",
};

const sectionMeta: Record<string, string> = {
  about: "4 traits · 3 records",
  skills: `${skillGroups.length} folders · ${new Set(skillGroups.flatMap((group) => group.items)).size} items`,
  experience: `${experience.length + 1} records`,
  projects: `${projects.length} objects · click a row to open`,
  certificates: `${certificates.length} items · read-only`,
  assistant: "1 process · online",
};

const skillIcons: Record<string, ReactNode> = {
  "Spring Boot": <SiSpringboot />,
  NestJS: <SiNestjs />,
  React: <SiReact />,
  Angular: <SiAngular />,
  Django: <SiDjango />,
  Laravel: <SiLaravel />,
  FastAPI: <SiFastapi />,
  "Express.js": <Code2 />,
  ".NET": <SiDotnet />,
  "REST APIs": <Server />,
  TypeScript: <SiTypescript />,
  JavaScript: <SiJavascript />,
  "Tailwind CSS": <SiTailwindcss />,
  Bootstrap: <SiBootstrap />,
  HTML5: <SiHtml5 />,
  CSS3: <Sparkles />,
  PostgreSQL: <SiPostgresql />,
  MySQL: <SiMysql />,
  MongoDB: <SiMongodb />,
  "MongoDB Atlas": <SiMongodb />,
  SQLite: <Database />,
  ChromaDB: <Database />,
  RabbitMQ: <SiRabbitmq />,
  Kafka: <Radio />,
  "Apache Jena Fuseki": <Database />,
  Python: <SiPython />,
  RAG: <Database />,
  Ollama: <Bot />,
  "Groq API": <Zap />,
  "Machine Learning": <BrainCircuit />,
  "scikit-learn": <BrainCircuit />,
  "Computer Vision": <Activity />,
  YOLOv8: <Camera />,
  OCR: <FileText />,
  PaddleOCR: <FileText />,
  XGBoost: <BrainCircuit />,
  SHAP: <Activity />,
  spaCy: <BookOpen />,
  Protégé: <Database />,
  "OWL 2": <Database />,
  SPARQL: <Database />,
  Git: <Code2 />,
  GitHub: <Github />,
  Docker: <SiDocker />,
  "Docker Compose": <SiDocker />,
  "GitHub Actions": <SiGithubactions />,
  "CI/CD": <SiGithubactions />,
  Linux: <Server />,
  Kubernetes: <SiKubernetes />,
  AWS: <Server />,
  "OAuth 2.0 / OIDC": <ShieldCheck />,
  JWT: <ShieldCheck />,
  Keycloak: <SiKeycloak />,
  RBAC: <ShieldCheck />,
  Argon2id: <ShieldCheck />,
  Microservices: <Server />,
  Stripe: <SiStripe />,
  fpdf2: <FileText />,
  Agile: <Code2 />,
  Scrum: <Code2 />,
  "Object-Oriented Programming": <Code2 />,
  "Arabic — Native": <BookOpen />,
  "English — Intermediate": <BookOpen />,
  "French — Intermediate": <BookOpen />,
};

const skillGroupIcons: Record<string, ReactNode> = {
  Frontend: <Code2 className="size-4" />,
  Backend: <Server className="size-4" />,
  Databases: <Database className="size-4" />,
  "AI & Data": <BrainCircuit className="size-4" />,
  "DevOps & Cloud": <Rocket className="size-4" />,
  "Security & Architecture": <ShieldCheck className="size-4" />,
  Methodologies: <BookOpen className="size-4" />,
  Languages: <BookOpen className="size-4" />,
};

const reveal = {
  initial: { opacity: 0, y: 34 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.65 },
};

const profileCard = `{
  "name": "${profile.name}",
  "focus": "Web · Microservices · AI",
  "email": "${profile.email}",
  "status": "open to a 2027 PFE"
}`;

const tickerItems = [
  ...profile.focus,
  "Spring Boot",
  "NestJS",
  "React",
  "Keycloak",
  "Kafka",
  "RAG / Ollama",
  "SPARQL",
  "Clean UX",
];

const heroStats = [
  { to: projects.length, label: "Projects", suffix: "+" },
  { to: new Set(skillGroups.flatMap((group) => group.items)).size, label: "Technologies" },
  { to: certificates.length, label: "Certificates", suffix: "+" },
];

function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [activeTech, setActiveTech] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [videoOpen, setVideoOpen] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [volume, setVolume] = useState(45);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [assistantPrompt, setAssistantPrompt] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [copiedValue, setCopiedValue] = useState<string | null>(null);
  const [tunisTime, setTunisTime] = useState("--:--");
  const [message, setMessage] = useState({ name: "", email: "", text: "" });
  const [sending, setSending] = useState(false);
  const [sendStatus, setSendStatus] = useState<"idle" | "success" | "error">("idle");
  const sendContact = useServerFn(submitContact);
  const playerRef = useRef<HTMLIFrameElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const hunt = useSignalHunt();

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => Boolean(element));
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        }),
      { rootMargin: "-25% 0px -65%" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const tick = () =>
      setTunisTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Africa/Tunis",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date()),
      );
    tick();
    const timer = window.setInterval(tick, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((value) => !value);
      } else if (event.key === "Escape") {
        setPaletteOpen(false);
        setMenuOpen(false);
        setMapOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const playerCommand = (func: string, args: number[] = []) =>
    playerRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func, args }),
      "*",
    );
  const toggleMusic = () => {
    if (musicPlaying) playerCommand("pauseVideo");
    else playerCommand("playVideo");
    setMusicPlaying((value) => !value);
  };
  const changeVolume = (next: number) => {
    setVolume(next);
    playerCommand("setVolume", [next]);
  };
  const askNova = (prompt?: string) => {
    if (prompt) setAssistantPrompt(prompt);
    setAssistantOpen(true);
  };
  const goToSection = (id: string) => {
    setMenuOpen(false);
    setMapOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };
  /** Clicking a technology jumps to the projects that actually use it. */
  const pickTech = (tech: string) => {
    setActiveTech((current) => (current === tech ? null : tech));
    setFilter("All");
    goToSection("projects");
  };
  const visibleProjects = projects.filter(
    (project) =>
      (filter === "All" || project.category === filter) &&
      (!activeTech || project.stack.includes(activeTech)),
  );
  const copyText = async (value: string, label: string) => {
    const done = () => {
      setCopiedValue(value);
      toast.success(`${label} copié`, { description: value });
      window.setTimeout(() => {
        setCopiedValue((current) => (current === value ? null : current));
      }, 1800);
    };
    try {
      await navigator.clipboard.writeText(value);
      done();
    } catch {
      const field = document.createElement("textarea");
      field.value = value;
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      if (copied) done();
      else toast.error("Copie impossible", { description: value });
    }
  };
  const emailCopied = copiedValue === profile.email;
  const copyEmail = () => copyText(profile.email, "E-mail");
  const sendMessage = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;

    const formData = new FormData(event.currentTarget);
    const honeypot = String(formData.get("company") ?? "");
    const parsed = contactSchema.safeParse({
      name: message.name,
      email: message.email,
      message: message.text,
      company: honeypot,
    });
    if (!parsed.success) {
      toast.error("Please check your message", { description: firstContactError(parsed.error) });
      return;
    }

    setSending(true);
    setSendStatus("idle");
    try {
      const result = await sendContact({ data: parsed.data });
      if (result.ok) {
        setMessage({ name: "", email: "", text: "" });
        setSendStatus("success");
        toast.success("Message sent!", {
          description: "It was delivered to Ghada's Gmail and ESPRIT inboxes.",
        });
        return;
      }

      if (result.code === "not_configured") {
        setSendStatus("idle");
        toast.info("Opening your mail app", {
          description:
            "The email service is not configured yet, so we prefilled a message for you.",
        });
        window.location.href = buildMailto(
          parsed.data.name,
          parsed.data.email,
          parsed.data.message,
        );
        return;
      }

      setSendStatus("error");
      toast.error("Message not sent", { description: result.message });
    } catch (error) {
      console.error("Contact form failed", error);
      setSendStatus("error");
      toast.error("Message not sent", {
        description: "Please try again, or use the email link directly.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <Toaster position="top-center" richColors />
      <motion.div
        aria-hidden
        style={{ scaleX: scrollYProgress }}
        className="fixed inset-x-0 top-0 z-[85] h-0.5 origin-left bg-gradient-to-r from-neon-pink via-magenta to-primary-bright shadow-neon-strong"
      />
      <AuroraBackground />
      <CursorGlow />

      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/75 backdrop-blur-xl">
        <nav
          className="mx-auto grid h-16 max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 lg:px-8"
          aria-label="Primary navigation"
        >
          <a
            href="#home"
            className="flex min-w-0 items-center gap-2 font-display text-base font-bold"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-full border border-primary/60 bg-accent text-primary-bright">
              <Code2 className="size-5" />
            </span>
            <span className="truncate">
              Ghada <span className="text-primary-bright">Bannouri</span>
            </span>
          </a>
          <div className="hidden items-center gap-1 xl:flex">
            <button
              onClick={() => setPaletteOpen(true)}
              className="mr-2 flex items-center gap-1.5 rounded-full border border-border px-2 py-1 text-[10px] text-muted-foreground hover:border-primary hover:text-foreground"
              title="Open command palette"
            >
              <span className="rounded border border-border px-1">⌘</span>K
            </button>
            <span className="mr-2 inline-flex">
              <SignalProgress
                count={hunt.count}
                total={hunt.total}
                onClick={() => setMapOpen(true)}
              />
            </span>
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative px-2.5 py-5 text-[11px] font-semibold transition-colors ${active === item.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {item.label}
                {active === item.id && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute inset-x-2.5 bottom-2 h-0.5 rounded-full bg-primary"
                  />
                )}
              </a>
            ))}
            <Button
              variant="icon"
              size="icon"
              className="ml-1.5"
              onClick={() => setMapOpen(true)}
              aria-label="Open case map"
              title="Case map"
            >
              <Map />
            </Button>
            <Button asChild size="sm" className="ml-1.5">
              <a href={profile.cv} download>
                <Download className="size-4" /> CV
              </a>
            </Button>
          </div>
          <div className="flex items-center justify-end gap-2 xl:hidden">
            <span className="hidden sm:inline-flex">
              <SignalProgress
                count={hunt.count}
                total={hunt.total}
                onClick={() => setMapOpen(true)}
              />
            </span>
            <Button
              variant="icon"
              size="icon"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu />
            </Button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[70] bg-background/75 backdrop-blur-sm xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
          >
            <motion.nav
              className="glass-panel absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col p-6"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <SignalProgress
                  count={hunt.count}
                  total={hunt.total}
                  onClick={() => setMapOpen(true)}
                />
                <Button
                  variant="icon"
                  size="icon"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <X />
                </Button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setMapOpen(true);
                }}
                className="mt-6 flex items-center justify-between border-b border-border py-3.5 text-left font-mono text-[11px] uppercase tracking-widest text-gold"
              >
                <span className="flex items-center gap-2">
                  <Map className="size-4" /> Case map
                </span>
                <span>
                  {hunt.count}/{hunt.total}
                </span>
              </button>
              <div className="flex flex-col">
                {navItems.map((item) =>
                  item.id === "assistant" ? (
                    <button
                      key={item.id}
                      onClick={() => {
                        setMenuOpen(false);
                        askNova();
                      }}
                      className="border-b border-border py-3.5 text-left font-display text-lg font-semibold text-primary-bright"
                    >
                      {item.label} · AI assistant
                    </button>
                  ) : (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setMenuOpen(false)}
                      className="border-b border-border py-3.5 font-display text-lg font-semibold"
                    >
                      {item.label}
                    </a>
                  ),
                )}
              </div>
              <Button asChild className="mt-auto">
                <a href={profile.cv} download>
                  <Download className="size-4" /> Download CV
                </a>
              </Button>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Case map — a compact evidence index inspired by investigation dossiers */}
      <AnimatePresence>
        {mapOpen && (
          <motion.div
            className="fixed inset-0 z-[75] flex items-center justify-center bg-background/80 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMapOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-map-title"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(event) => event.stopPropagation()}
              className="glass-panel relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-primary/30 p-6 shadow-neon sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="kicker-rule" />
                    <p className="font-mono text-[10px] uppercase tracking-[.28em] text-gold/80">
                      Evidence index · {profile.caseNumber}
                    </p>
                  </div>
                  <h2
                    id="case-map-title"
                    className="mt-3 font-editorial text-4xl leading-none sm:text-5xl"
                  >
                    The case <span className="text-gradient animate-shine">map.</span>
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
                    Five signals are hidden across the dossier. Follow the files, collect the clues,
                    then ask Nova for the full briefing.
                  </p>
                </div>
                <Button
                  variant="icon"
                  size="icon"
                  onClick={() => setMapOpen(false)}
                  aria-label="Close case map"
                >
                  <X />
                </Button>
              </div>

              <div className="mt-6 flex items-center gap-4">
                <SignalProgress count={hunt.count} total={hunt.total} />
                <span className="h-px flex-1 bg-gradient-to-r from-primary/40 to-transparent" />
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {signals.map((signal, index) => {
                  const found = hunt.found.includes(signal.id);
                  return (
                    <button
                      key={signal.id}
                      type="button"
                      onClick={() => goToSection(signal.id)}
                      className="group flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-background/40 p-4 text-left transition-all hover:border-primary/50 hover:bg-primary/5"
                    >
                      <div className="min-w-0">
                        <p className="font-mono text-[9px] uppercase tracking-[.2em] text-muted-foreground/50">
                          File {String(index + 1).padStart(2, "0")} /{" "}
                          {String(signals.length).padStart(2, "0")}
                        </p>
                        <p className="mt-1 font-display text-base font-semibold">
                          {signal.section}
                        </p>
                        <p
                          className={`mt-1 font-mono text-[9px] uppercase tracking-wider ${found ? "text-emerald-300" : "text-muted-foreground/50"}`}
                        >
                          {found ? "Signal collected" : "Signal pending"}
                        </p>
                      </div>
                      <span
                        className={`grid size-8 shrink-0 place-items-center rounded-full border transition-colors ${
                          found
                            ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-300"
                            : "border-border text-muted-foreground group-hover:border-primary group-hover:text-primary-bright"
                        }`}
                      >
                        {found ? <Check className="size-4" /> : <ArrowRight className="size-4" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-col gap-3 border-t border-border/40 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <Button
                  onClick={() => {
                    setMapOpen(false);
                    askNova();
                  }}
                >
                  <Bot className="size-4" /> Ask Nova for the briefing
                </Button>
                <Button asChild variant="outline">
                  <a href={profile.cv} download>
                    <Download className="size-4" /> Download CV
                  </a>
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <section
        id="home"
        aria-labelledby="home-title"
        className="relative z-10 mx-auto grid min-h-[92vh] max-w-7xl items-center gap-10 px-5 pb-10 pt-20 lg:grid-cols-[1.05fr_.95fr] lg:gap-10 lg:px-8 xl:pb-16 xl:pt-24"
      >
        <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <img
            src={profile.banner}
            alt=""
            className="animate-hero-pan absolute inset-0 h-full w-full object-cover object-center opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-background/60" />
        </div>
        <div className="relative z-10">
          {/* Status badge — editorial strip like Aya Aidi */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gradient-to-r from-gold/10 via-gold/5 to-gold/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[.16em] text-gold shadow-[0_0_20px_color-mix(in_oklab,var(--gold)_15%,transparent)] backdrop-blur-sm transition-all hover:shadow-[0_0_30px_color-mix(in_oklab,var(--gold)_25%,transparent)] hover:scale-105">
              <Radio className="size-3.5 animate-pulse" /> {profile.caseNumber} · 2026
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/5 px-3 py-1.5 text-[10px] font-semibold text-emerald-300 backdrop-blur-sm">
              <span className="size-1.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_rgb(52,211,153)]" />
              Open to opportunities
            </span>
          </motion.div>

          <div className="mb-2 flex items-center gap-3">
            <span className="kicker-rule" />
            <p className="font-mono text-[10px] uppercase tracking-[.28em] text-muted-foreground/60">
              Subject · The case of
            </p>
          </div>

          {/* Name — bold with neon effect on last name */}
          <h1
            id="home-title"
            className="relative font-display text-5xl font-bold leading-[.92] tracking-tight sm:text-7xl lg:text-[5.2rem] xl:text-[5.8rem]"
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="block text-foreground"
            >
              Ghada
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-gradient animate-shine block relative"
            >
              Bannouri
              <span className="absolute -right-4 -top-4 text-2xl opacity-80 animate-float-slow">
                ✨
              </span>
            </motion.span>
          </h1>

          {/* Role — clean, single line */}
          <motion.p
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="mt-5 font-display text-lg font-semibold text-muted-foreground/90 sm:text-xl"
          >
            Software Engineering Student
            <span className="mx-3 text-primary/50">·</span>
            <span className="text-primary-bright">Full-Stack &amp; AI</span>
          </motion.p>

          {/* Bio — straight and direct, no filler */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-4 max-w-[48ch] text-[15px] leading-[1.7] text-muted-foreground/90 sm:text-base"
          >
            I build intelligent, scalable web applications — from Spring Boot microservices and
            Keycloak security to RAG assistants and computer vision. Latest internship: full-stack
            &amp; AI at{" "}
            <strong className="font-semibold text-foreground">Excellia Solutions</strong> — now
            seeking a 2027 final-year internship (PFE).
          </motion.p>

          {/* Focus tags — horizontal, spaced */}
          <div className="mt-5 flex flex-wrap gap-2">
            {profile.focus.map((word, index) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.08 }}
                whileHover={{ scale: 1.05, y: -2 }}
                className="group relative overflow-hidden rounded-full border border-border/60 bg-gradient-to-br from-accent/50 to-accent/30 px-3.5 py-1.5 text-[10px] font-semibold text-muted-foreground backdrop-blur-sm transition-all hover:border-primary/50 hover:text-foreground hover:shadow-lg"
              >
                <span className="relative z-10">{word}</span>
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              </motion.span>
            ))}
          </div>

          {/* CTAs */}
          <div className="mt-7 flex flex-wrap gap-3">
            <Magnetic>
              <Button
                asChild
                size="lg"
                className="group relative overflow-hidden shadow-lg hover:shadow-glow"
              >
                <a href="#projects">
                  <span className="absolute inset-0 bg-gradient-to-r from-primary-bright/20 via-purple/20 to-primary-bright/20 opacity-0 transition-opacity group-hover:opacity-100" />
                  <Rocket className="size-4 transition-transform group-hover:translate-y-[-2px]" />
                  <span className="relative">See my work</span>
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
            </Magnetic>
            <Magnetic strength={0.18}>
              <Button
                size="lg"
                variant="outline"
                onClick={() => askNova()}
                className="group relative overflow-hidden border-primary/40 hover:border-primary-bright hover:shadow-lg"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <img
                  src={novaChatbot}
                  alt=""
                  aria-hidden
                  className="size-5 object-contain transition-transform group-hover:rotate-12"
                />
                <span className="relative">Ask Nova</span>
              </Button>
            </Magnetic>
          </div>

          {/* Footer micro-info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-4 flex flex-wrap items-center gap-4 text-[10px] text-muted-foreground/70"
          >
            <span className="flex items-center gap-1.5">
              <span className="rounded border border-border px-1.5 py-0.5 font-mono">⌘ K</span>
              quick search
            </span>
            <span className="flex items-center gap-1.5">
              <Radio className="size-3 text-gold" /> {hunt.total} signals hidden
            </span>
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-1.5 hover:text-foreground"
            >
              <Mail className="size-3 text-primary-bright" /> {profile.email}
            </a>
            <button
              type="button"
              onClick={() => copyText(profile.phone, "Téléphone")}
              className="flex items-center gap-1.5 hover:text-foreground"
            >
              {copiedValue === profile.phone ? (
                <Check className="size-3 text-emerald-400" />
              ) : (
                <Phone className="size-3 text-primary-bright" />
              )}
              {profile.phone}
            </button>
          </motion.div>

          <ScrollCue className="mt-4" />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="group relative z-10 mx-auto w-full max-w-[28rem] self-center sm:max-w-[32rem] lg:max-w-[32rem] xl:max-w-[34rem]"
        >
          <div className="absolute inset-[12%] rounded-full bg-primary/40 blur-[90px] transition-opacity duration-700 group-hover:opacity-80" />
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[112%] -translate-x-1/2 -translate-y-1/2"
          >
            <OrbitRing className="inset-0 animate-spin-slow" />
            <OrbitRing className="inset-[13%] animate-spin-slow-reverse" />
          </div>
          <div className="relative aspect-square overflow-hidden rounded-[28%_28%_10%_10%] border border-primary/50 bg-surface-strong shadow-neon transition-colors duration-500 group-hover:border-primary-bright/70">
            {portraitFailed ? (
              <div className="grid h-full w-full place-items-center bg-gradient-to-br from-accent via-secondary to-primary font-display text-8xl font-bold text-primary-foreground">
                {profile.initials}
              </div>
            ) : (
              <img
                src={profile.portrait}
                alt="Ghada Bannouri, étudiante en génie logiciel"
                onError={() => setPortraitFailed(true)}
                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                width="1200"
                height="997"
              />
            )}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_22%,color-mix(in_oklab,var(--primary-bright)_18%,transparent),transparent_62%)]" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/35 via-transparent to-transparent" />
          </div>
          <div className="font-hand absolute -left-3 top-12 rotate-[-8deg] text-3xl text-primary-bright sm:-left-12">
            Dream.
            <br />
            Code.
            <br />
            Build ♡
          </div>
          {[Code2, Heart, Sparkles].map((Icon, index) => (
            <motion.div
              key={index}
              animate={reduceMotion ? {} : { y: [0, -12, 0] }}
              transition={{ duration: 3 + index, repeat: Infinity }}
              className={`glass-panel absolute grid size-9 place-items-center rounded-xl text-primary-bright ${index === 0 ? "right-0 top-10" : index === 1 ? "-right-3 top-28" : "left-1 top-1/3"}`}
            >
              <Icon className="size-4" />
            </motion.div>
          ))}
          <motion.div
            {...reveal}
            transition={{ delay: 0.7 }}
            className="glass-panel absolute bottom-3 left-2 right-2 overflow-hidden rounded-xl border-primary/40 shadow-neon backdrop-blur-md sm:-left-10 sm:right-auto sm:w-64 lg:-left-16 lg:w-72"
          >
            <div className="flex items-center gap-1.5 border-b border-border bg-accent/25 px-3 py-2 text-[9px] text-muted-foreground">
              <FolderOpen className="size-3 shrink-0 text-primary-bright" />
              <span className="truncate font-mono uppercase tracking-wider">
                C:\GHADA\PROFILE\GHADA.PROFILE.JSON
              </span>
              <span className="ml-auto flex shrink-0 items-center gap-1" aria-hidden>
                <Minus className="size-2.5" />
                <Square className="size-2" />
                <X className="size-2.5" />
              </span>
            </div>
            <pre className="overflow-x-auto px-3 py-2.5 text-[9px] leading-4 text-primary-bright/90">
              <Typewriter text={profileCard} />
            </pre>
            <div className="flex items-center gap-3 border-t border-border/60 px-3 py-1.5 font-mono text-[8px] uppercase tracking-wider text-muted-foreground/50">
              <span>Ln 4, Col 1</span>
              <span>UTF-8</span>
              <span className="ml-auto">read-only</span>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <Marquee items={tickerItems} />

      <ChapterDivider title="Who I am" note="About · Skills · Focus" stamp="CLASSIFIED" />

      <Section
        id="about"
        number="01"
        icon={<Heart />}
        title="About"
        eyebrow="I build systems that reason — and interfaces people enjoy using"
      >
        <SignalToken
          id="about"
          found={hunt.found.includes("about")}
          onCollect={hunt.collect}
          className="absolute right-2 top-1"
        />
        <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <motion.h3
              {...reveal}
              className="font-display text-2xl font-bold leading-[1.15] sm:text-3xl lg:text-4xl"
            >
              I build systems that reason — and interfaces people enjoy using.
            </motion.h3>
            <p className="mt-5 max-w-3xl text-base leading-[1.75] text-muted-foreground/90 sm:text-lg">
              {profile.summary}
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              {(
                [
                  [BrainCircuit, "Problem Solver", "Tackles complex challenges head-on"],
                  [Rocket, "Fast Learner", "Adapts quickly to new stacks"],
                  [Heart, "Team Player", "Collaboration over competition"],
                  [Sparkles, "Dream Big", "Ambitious ideas, real execution"],
                ] as const
              ).map(([Icon, label, sublabel], index) => {
                const I = Icon;
                return (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    whileHover={{
                      y: -6,
                      scale: 1.02,
                      transition: { duration: 0.25, ease: "easeOut" },
                    }}
                    className="glass-panel group relative overflow-hidden flex flex-col items-center gap-2.5 rounded-xl p-5 text-center"
                  >
                    <span className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-purple/5 opacity-0 transition-opacity group-hover:opacity-100" />
                    <span className="relative grid size-11 place-items-center rounded-full border border-primary/30 bg-gradient-to-br from-primary/15 to-purple/10 text-primary-bright transition-all duration-300 group-hover:border-primary/60 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/20">
                      <I className="size-5" />
                    </span>
                    <span className="relative text-xs font-bold leading-tight">{label}</span>
                    <span className="relative text-[9px] leading-[1.4] text-muted-foreground/70">
                      {sublabel}
                    </span>
                  </motion.div>
                );
              })}
            </div>
            <div className="mt-7 relative overflow-hidden rounded-xl border border-primary/40 bg-gradient-to-br from-accent/40 via-accent/25 to-accent/40 p-5 shadow-lg backdrop-blur-sm">
              <div className="absolute inset-0 bg-gradient-to-r from-neon-pink/8 via-magenta/8 to-purple/8 opacity-80" />
              <div className="absolute -right-10 -top-10 size-40 rounded-full bg-neon-pink/10 blur-3xl" />
              <div className="absolute -bottom-10 -left-10 size-40 rounded-full bg-purple/10 blur-3xl" />
              <div className="relative grid grid-cols-3 gap-4">
                {heroStats.map((stat) => (
                  <Counter key={stat.label} {...stat} />
                ))}
              </div>
            </div>
          </div>
          <div className="relative space-y-8 border-l border-primary/40 pl-7">
            <span className="absolute -left-1 top-0 size-2 rounded-full bg-primary shadow-[0_0_8px_var(--primary)]" />
            <Timeline
              icon={<GraduationCap />}
              title="Education"
              primary={education.degree}
              secondary={`${education.school} · ${education.period}`}
            />
            <Timeline
              icon={<BriefcaseBusiness />}
              title="Latest internship"
              primary={experience[0]!.role}
              secondary={`${experience[0]!.company} · ${experience[0]!.period}`}
            />
            <Timeline
              icon={<Code2 />}
              title="CV projects"
              primary={`${projects.length} real projects`}
              secondary="Microservices, RAG, ontology, ML"
            />
          </div>
        </div>
      </Section>

      <Section
        id="skills"
        number="02"
        icon={<BrainCircuit />}
        title="Skills"
        eyebrow="What I work with — tools I've used to ship something real"
      >
        <SignalToken
          id="skills"
          found={hunt.found.includes("skills")}
          onCollect={hunt.collect}
          className="absolute right-2 top-1"
        />
        <div className="grid gap-5 md:grid-cols-3">
          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: groupIndex * 0.12, duration: 0.55 }}
              className="glass-panel group relative overflow-hidden rounded-xl p-6 shadow-lg hover:shadow-[0_12px_40px_color-mix(in_oklab,var(--primary)_15%,transparent)]"
            >
              {/* Gradient background on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-purple/5 opacity-0 transition-opacity group-hover:opacity-100" />

              <div className="relative mb-5 flex items-center gap-2.5">
                <span className="grid size-9 place-items-center rounded-lg border border-primary/30 bg-gradient-to-br from-primary/15 to-purple/10 text-primary-bright shadow-md transition-all group-hover:scale-110 group-hover:shadow-lg">
                  {skillGroupIcons[group.title] ?? <Sparkles className="size-4" />}
                </span>
                <h3 className="font-display text-[15px] font-bold text-foreground">
                  {group.title}
                </h3>
                <span className="ml-auto font-mono text-[10px] text-muted-foreground/60">
                  {String(group.items.length).padStart(2, "0")}
                </span>
              </div>
              <div className="relative flex flex-wrap gap-2.5">
                {group.items.map((skill, index) => {
                  const usedInProject = projects.some((project) => project.stack.includes(skill));
                  const chipClass = `flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold shadow-sm transition-all ${
                    usedInProject
                      ? "cursor-pointer hover:border-primary/60 hover:bg-gradient-to-r hover:from-primary/10 hover:to-purple/10 hover:text-foreground hover:shadow-md"
                      : "cursor-default"
                  } ${
                    activeTech === skill
                      ? "border-primary bg-primary/15 text-foreground shadow-glow"
                      : "border-border/60 bg-gradient-to-r from-accent/50 to-accent/40"
                  }`;
                  const content = (
                    <>
                      <span aria-hidden className="text-sm text-primary-bright">
                        {skillIcons[skill] ?? <Sparkles className="size-3" />}
                      </span>
                      {skill}
                    </>
                  );

                  if (!usedInProject) {
                    return (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: groupIndex * 0.1 + index * 0.05 }}
                        title="Used in internships and coursework"
                        className={chipClass}
                      >
                        {content}
                      </motion.span>
                    );
                  }

                  return (
                    <motion.button
                      key={skill}
                      type="button"
                      onClick={() => pickTech(skill)}
                      aria-pressed={activeTech === skill}
                      title={`Voir les projets qui utilisent ${skill}`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: groupIndex * 0.1 + index * 0.05 }}
                      whileHover={{ scale: 1.08, y: -2, transition: { duration: 0.2 } }}
                      className={chipClass}
                    >
                      {content}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3">
          <p className="text-xs text-muted-foreground/85">
            💡 Astuce : cliquez sur une technologie pour voir les projets où elle est utilisée.
          </p>
          {activeTech && (
            <button
              type="button"
              onClick={() => setActiveTech(null)}
              className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-bright transition-colors hover:bg-primary/25"
            >
              {activeTech} <X className="size-3" />
            </button>
          )}
        </div>
        <p className="font-hand mt-6 text-right text-3xl text-primary-bright">
          Code. Innovate. Impact ♡
        </p>
      </Section>

      <ChapterDivider
        title="Where I've been"
        note="Experience · Education · Timeline"
        stamp="REVIEWED"
      />

      <Section
        id="experience"
        number="03"
        icon={<BriefcaseBusiness />}
        title="Experience"
        eyebrow="Roles and projects that shaped my journey"
      >
        <div className="grid gap-5 md:grid-cols-2">
          {experience.map((item, index) => (
            <motion.article
              key={item.role}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: index * 0.12, duration: 0.5 }}
              className="glass-panel rounded-xl p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <span
                  className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${item.tag === "Recent" ? "bg-primary/20 text-primary-bright ring-1 ring-primary/30" : "border border-border text-muted-foreground"}`}
                >
                  {item.tag}
                </span>
                <span className="text-xs font-medium text-muted-foreground/80">{item.period}</span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold leading-tight">{item.role}</h3>
              <p className="mt-2 text-sm font-semibold text-primary-bright">{item.company}</p>
              <p className="mt-4 text-[14px] leading-[1.65] text-muted-foreground/90">
                {item.detail}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {item.highlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="rounded-md border border-border/60 bg-accent/40 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-muted-foreground transition-colors hover:border-primary/40 hover:bg-accent/60"
                  >
                    {highlight}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.24, duration: 0.5 }}
            className="glass-panel rounded-xl p-6 md:col-span-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-bold leading-tight">{education.degree}</h3>
                <p className="mt-2 text-sm font-semibold text-primary-bright">{education.school}</p>
              </div>
              <span className="text-xs font-medium text-muted-foreground/80">
                {education.period}
              </span>
            </div>
            <p className="mt-4 text-[14px] leading-[1.65] text-muted-foreground/90">
              {education.detail}
            </p>
          </motion.article>
        </div>
      </Section>

      <ChapterDivider
        title="Things I've built"
        note="Selected projects · Real work"
        stamp="VERIFIED"
      />

      <Section
        id="projects"
        number="04"
        icon={<Code2 />}
        title="Projects"
        eyebrow="Work I've shipped — not just tech stacks, but what they actually do"
      >
        <SignalToken
          id="projects"
          found={hunt.found.includes("projects")}
          onCollect={hunt.collect}
          className="absolute right-2 top-1"
        />
        <div className="mb-7 flex flex-wrap items-center gap-2">
          {["All", "Web Apps", "AI/ML", "Full Stack"].map((item) => (
            <Button
              key={item}
              size="sm"
              variant={filter === item ? "primary" : "outline"}
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
              className="font-mono text-[10px] uppercase tracking-wider"
            >
              {item}
            </Button>
          ))}
          <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-muted-foreground/60">
            {String(visibleProjects.length).padStart(2, "0")} /{" "}
            {String(projects.length).padStart(2, "0")} cases
          </span>
        </div>
        {activeTech && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/10 px-3 py-2 text-xs text-primary-bright"
          >
            <Sparkles className="size-3.5" />
            Projets utilisant <strong className="font-bold">{activeTech}</strong>
            <button
              type="button"
              onClick={() => setActiveTech(null)}
              className="ml-auto inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-muted-foreground hover:text-foreground"
            >
              Tout voir <X className="size-3" />
            </button>
          </motion.div>
        )}
        <motion.div layout className="grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} onAsk={askNova} />
            ))}
          </AnimatePresence>
        </motion.div>
        {visibleProjects.length === 0 && (
          <div className="glass-panel rounded-xl p-8 text-center text-sm text-muted-foreground">
            Aucun projet avec cette combinaison — essayez une autre technologie ou{" "}
            <button
              type="button"
              onClick={() => {
                setActiveTech(null);
                setFilter("All");
              }}
              className="font-semibold text-primary-bright hover:underline"
            >
              réinitialiser les filtres
            </button>
            .
          </div>
        )}
      </Section>

      <ChapterDivider title="Certified & verified" note="Continuous learning" stamp="AWARDED" />

      <Section
        id="certificates"
        number="05"
        icon={<Award />}
        title="Certificates"
        eyebrow="Certified & verified — continuous learning, continuous growth"
      >
        <SignalToken
          id="certificates"
          found={hunt.found.includes("certificates")}
          onCollect={hunt.collect}
          className="absolute right-2 top-1"
        />
        <div
          className={`-mx-5 flex snap-x gap-5 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:overflow-visible md:px-0 ${
            certificates.length <= 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-4"
          }`}
        >
          {certificates.map((cert, index) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.3 } }}
              onMouseMove={trackShine}
              className="glass-panel group relative min-w-[78vw] snap-center overflow-hidden rounded-xl p-6 shadow-lg hover:shadow-[0_0_40px_color-mix(in_oklab,var(--gold)_25%,transparent),0_12px_48px_color-mix(in_oklab,var(--gold)_15%,transparent)] md:min-w-0"
            >
              <ShineOverlay />

              {/* Gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-gold/5 opacity-0 transition-opacity group-hover:opacity-100" />

              <div className="relative z-10 flex h-full flex-col">
                {/* Top: mark + icon */}
                <div className="mb-6 flex items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-xl border border-gold/50 bg-gradient-to-br from-gold/15 to-gold/10 font-display text-sm font-bold text-gold shadow-md transition-all group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-gold/20">
                    {cert.mark}
                  </span>
                  <Award className="size-4 text-gold/60 transition-all group-hover:scale-110 group-hover:text-gold group-hover:drop-shadow-glow" />
                </div>

                {/* Info */}
                <div className="flex-1">
                  <h3 className="font-display text-base font-bold leading-tight">{cert.title}</h3>
                  <p className="mt-2 text-xs text-muted-foreground/90">{cert.issuer}</p>
                  <p className="mt-1 text-[10px] font-semibold text-gold/70">{cert.year}</p>
                </div>

                {/* CTA */}
                <div className="mt-6">
                  {hasRealLink(cert.link) ? (
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="w-full border-gold/30 hover:border-gold/60"
                    >
                      <a href={cert.link} target="_blank" rel="noreferrer">
                        View <ExternalLink className="size-3" />
                      </a>
                    </Button>
                  ) : (
                    <Button asChild variant="outline" size="sm" className="w-full border-border/40">
                      <a href="#contact">On request</a>
                    </Button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Section>

      <ChapterDivider title="Interview room" note="Nova · AI assistant" stamp="LIVE" />

      <Section
        id="assistant"
        number="06"
        icon={<img src={novaChatbot} alt="" aria-hidden className="size-8 object-contain" />}
        title="Meet Nova"
        eyebrow="An AI assistant that actually knows Ghada — no hallucinations, only her portfolio"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65 }}
          className="glass-panel relative overflow-hidden rounded-2xl border-primary/40 p-6 md:p-10"
        >
          {/* Decorative glows */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-primary/15 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -left-10 bottom-0 size-56 rounded-full bg-secondary/10 blur-3xl"
          />

          <div className="relative grid gap-8 md:grid-cols-[1fr_.9fr] md:items-center">
            <motion.img
              src={novaChatbot}
              alt="Chatbot Nova, l'assistant IA de Ghada"
              loading="lazy"
              initial={{ opacity: 0, y: 30, rotate: -12 }}
              whileInView={{ opacity: 1, y: 0, rotate: -7 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.25 }}
              whileHover={{ rotate: 0, scale: 1.05 }}
              className="absolute -left-10 bottom-3 z-20 hidden w-36 rounded-xl border border-primary/40 bg-background/80 p-1 shadow-neon backdrop-blur-sm md:block lg:-left-14 lg:w-40"
            />
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-primary-bright">
                <Sparkles className="size-3" /> RAG · Voice · FR / EN / AR
              </div>
              <h3 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl">
                Ask questions.
                <br />
                <span className="text-gradient animate-shine">Get real answers.</span>
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
                Nova retrieves information from Ghada&apos;s own portfolio — projects, skills,
                experience, certifications — and answers out loud in your language. No external API,
                no hallucinations. Try one of these:
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["Who is Ghada?", "Ses projets IA", "Comment la contacter ?", "من هي غادة؟"].map(
                  (prompt) => (
                    <button
                      key={prompt}
                      onClick={() => askNova(prompt)}
                      className="rounded-full border border-border/60 bg-accent/50 px-3 py-2 text-xs font-semibold transition-all hover:border-primary/60 hover:bg-primary/15 hover:shadow-sm"
                    >
                      {prompt}
                    </button>
                  ),
                )}
              </div>
              <Button className="mt-6" onClick={() => askNova()}>
                <Mic2 className="size-4" /> Talk to Nova <ArrowRight className="size-4" />
              </Button>
            </div>

            {/* Chat preview */}
            <div className="relative overflow-hidden rounded-xl border border-border/60 bg-background/50 shadow-neon backdrop-blur-sm">
              <div className="flex items-center gap-2.5 border-b border-border/60 px-4 py-3">
                <span className="relative grid size-9 place-items-center overflow-hidden rounded-full bg-background/80 ring-1 ring-primary/40">
                  <img
                    src={novaChatbot}
                    alt=""
                    aria-hidden
                    className="size-full object-contain p-0.5"
                  />
                  <span className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full border-2 border-background bg-emerald-400" />
                </span>
                <div>
                  <span className="text-xs font-bold">Nova</span>
                  <span className="ml-1.5 text-[10px] text-muted-foreground">· Ghada's AI</span>
                </div>
                <span className="ml-auto flex gap-1">
                  {[0, 1, 2].map((dot) => (
                    <span
                      key={dot}
                      className="size-1.5 animate-bounce rounded-full bg-primary-bright"
                      style={{ animationDelay: `${dot * 0.18}s` }}
                    />
                  ))}
                </span>
              </div>
              <div className="space-y-3 p-4 text-xs">
                <div className="ml-auto w-fit max-w-[82%] rounded-2xl rounded-br-sm bg-gradient-to-br from-primary to-primary/80 px-3 py-2 text-primary-foreground">
                  Who is Ghada?
                </div>
                <div className="w-fit max-w-[90%] rounded-2xl rounded-tl-sm border border-border/50 bg-accent/30 px-3 py-2 leading-5 text-foreground/80 backdrop-blur-sm">
                  Final-year Software Engineering student at ESPRIT — seeking a 2027 PFE. She builds
                  microservices, RAG assistants and semantic data apps 🤖
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-primary-bright/70">
                  <span className="size-1 rounded-full bg-primary-bright/60" />
                  Sources: Profile · Experience · Skills
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </Section>

      <section
        id="contact"
        aria-labelledby="contact-title"
        className="relative z-10 mx-auto max-w-7xl scroll-mt-24 px-5 pb-16 pt-10 lg:px-8"
      >
        <SignalToken
          id="contact"
          found={hunt.found.includes("contact")}
          onCollect={hunt.collect}
          className="absolute right-6 top-6"
        />

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-accent/30 via-background to-secondary/10 p-8 md:p-14"
        >
          {/* Decorative glows */}
          <div
            aria-hidden
            className="pointer-events-none absolute -left-24 -top-24 size-80 rounded-full bg-primary/10 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-20 -right-20 size-72 rounded-full bg-secondary/15 blur-3xl"
          />

          <div className="relative grid gap-10 lg:grid-cols-[.95fr_1.05fr] lg:items-start">
            <div>
              {/* Eyebrow */}
              <p className="text-[11px] font-bold uppercase tracking-[.2em] text-primary-bright">
                Have a project or opportunity in mind?
              </p>

              {/* Headline — Aya style: direct, confident */}
              <h2
                id="contact-title"
                className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl"
              >
                Let&apos;s build
                <br />
                <span className="text-gradient animate-shine">something.</span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground">
                A question, a collaboration, or just a hello — I&apos;d love to hear from you.
                Whether it&apos;s web, AI, cloud, or something new, my inbox is open.
              </p>

              {/* CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Magnetic>
                  <Button asChild size="lg" className="shadow-neon">
                    <a href={`mailto:${profile.email}`}>
                      <Send className="size-4" /> Write to me
                    </a>
                  </Button>
                </Magnetic>
                <Magnetic strength={0.18}>
                  <Button variant="outline" size="lg" onClick={copyEmail}>
                    {emailCopied ? (
                      <Check className="size-4 text-emerald-400" />
                    ) : (
                      <Copy className="size-4" />
                    )}
                    {emailCopied ? "Copied!" : "Copy email"}
                  </Button>
                </Magnetic>
              </div>

              {/* Social links */}
              <div className="mt-6 flex items-center gap-3">
                <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/60">
                  Find me on
                </span>
                <div className="flex gap-2">
                  <Social href={profile.github} label="GitHub">
                    <Github />
                  </Social>
                  <Social href={profile.linkedin} label="LinkedIn">
                    <Linkedin />
                  </Social>
                  <Social href={`mailto:${profile.email}`} label="Email">
                    <Mail />
                  </Social>
                </div>
              </div>
            </div>

            {/* Right column — full contact record + message form */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="glass-panel rounded-2xl border-primary/30 p-6 md:p-7"
            >
              {/* Notepad-style title bar — hello.txt */}
              <div className="-mx-6 -mt-6 mb-6 flex items-center gap-2 border-b border-border/60 bg-accent/25 px-4 py-2 md:-mx-7 md:-mt-7">
                <FileText className="size-3.5 shrink-0 text-gold" />
                <span className="truncate font-mono text-[9px] uppercase tracking-wider text-muted-foreground/80">
                  C:\GHADA\CONTACT\HELLO.TXT — Notepad
                </span>
                <span className="ml-auto shrink-0 font-mono text-[9px] text-muted-foreground/45">
                  UTF-8
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <p className="text-[10px] font-bold uppercase tracking-[.18em] text-gold">
                  Contact record
                </p>
                <span className="font-mono text-[9px] text-muted-foreground/60">
                  {profile.caseNumber} · OPEN
                </span>
              </div>

              <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                <ContactRow
                  icon={<Mail className="size-3.5" />}
                  label="Email"
                  value={profile.email}
                  href={`mailto:${profile.email}`}
                  onCopy={copyEmail}
                  copied={emailCopied}
                />
                <ContactRow
                  icon={<GraduationCap className="size-3.5" />}
                  label="University"
                  value={profile.outlook}
                  href={`mailto:${profile.outlook}`}
                  onCopy={() => copyText(profile.outlook, "E-mail universitaire")}
                  copied={copiedValue === profile.outlook}
                />
                <ContactRow
                  icon={<Phone className="size-3.5" />}
                  label="Phone"
                  value={profile.phone}
                  href={profile.phoneHref}
                  onCopy={() => copyText(profile.phone, "Téléphone")}
                  copied={copiedValue === profile.phone}
                />
                <ContactRow
                  icon={<Linkedin className="size-3.5" />}
                  label="LinkedIn"
                  value="ghada-bannouri-9082392b4"
                  href={profile.linkedin}
                />
                <ContactRow
                  icon={<Github className="size-3.5" />}
                  label="GitHub"
                  value="ghadabannourii"
                  href={profile.github}
                />
              </div>

              <form
                onSubmit={sendMessage}
                className="mt-6 space-y-3 border-t border-border/50 pt-5"
              >
                <p className="text-[10px] font-bold uppercase tracking-[.18em] text-primary-bright">
                  Send a message
                </p>
                <input
                  type="text"
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block text-[10px] text-muted-foreground">Your name</span>
                    <input
                      required
                      name="name"
                      disabled={sending}
                      value={message.name}
                      onChange={(event) => setMessage({ ...message, name: event.target.value })}
                      placeholder="Jane Doe"
                      className="w-full rounded-lg border border-border/60 bg-background/60 px-3 py-2 text-xs outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-primary disabled:opacity-60"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[10px] text-muted-foreground">Your email</span>
                    <input
                      required
                      type="email"
                      name="email"
                      disabled={sending}
                      value={message.email}
                      onChange={(event) => setMessage({ ...message, email: event.target.value })}
                      placeholder="jane@company.com"
                      className="w-full rounded-lg border border-border/60 bg-background/60 px-3 py-2 text-xs outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-primary disabled:opacity-60"
                    />
                  </label>
                </div>
                <label className="block">
                  <span className="mb-1 block text-[10px] text-muted-foreground">Message</span>
                  <textarea
                    required
                    rows={3}
                    name="message"
                    disabled={sending}
                    value={message.text}
                    onChange={(event) => setMessage({ ...message, text: event.target.value })}
                    placeholder="Tell me about your project or opportunity…"
                    className="w-full resize-none rounded-lg border border-border/60 bg-background/60 px-3 py-2 text-xs outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-primary disabled:opacity-60"
                  />
                </label>
                <Button type="submit" disabled={sending} className="w-full">
                  {sending ? (
                    <>
                      <Loader2 className="size-4 animate-spin" /> Sending…
                    </>
                  ) : (
                    <>
                      <Send className="size-4" /> Send message
                    </>
                  )}
                </Button>
                {sendStatus === "success" && (
                  <p
                    role="status"
                    className="rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-3 py-2 text-[10px] leading-4 text-emerald-300"
                  >
                    Thanks! Your message was delivered to Ghada&apos;s Gmail and ESPRIT inboxes.
                  </p>
                )}
                {sendStatus === "error" && (
                  <p
                    role="alert"
                    className="rounded-lg border border-red-400/30 bg-red-400/10 px-3 py-2 text-[10px] leading-4 text-red-300"
                  >
                    Could not send right now.{" "}
                    <a className="font-semibold underline" href={`mailto:${profile.email}`}>
                      Email Ghada directly
                    </a>
                    .
                  </p>
                )}
                <p className="text-center text-[9px] leading-4 text-muted-foreground/60">
                  Delivered straight to Gmail + ESPRIT inboxes. No mail app needed.
                </p>
              </form>
            </motion.div>
          </div>
        </motion.div>

        {/* Footer */}
        <div className="mt-8 border-t border-border/40 pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs font-semibold text-muted-foreground/60">
              © 2026 <span className="text-foreground/70">{profile.name}</span>
            </span>
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap gap-x-5 gap-y-2 text-[11px] font-semibold text-muted-foreground/70"
            >
              {navItems
                .filter((item) => item.id !== "assistant")
                .map((item) => (
                  <a key={item.id} href={`#${item.id}`} className="hover:text-primary-bright">
                    {item.label}
                  </a>
                ))}
              <a
                href={profile.cv}
                download
                className="inline-flex items-center gap-1 hover:text-primary-bright"
              >
                <Download className="size-3" /> CV
              </a>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="inline-flex items-center gap-1 hover:text-primary-bright"
              >
                <ArrowUp className="size-3" /> Top
              </button>
            </nav>
            <span className="font-hand text-base text-primary-bright/70">Code. Build. Dream ♡</span>
          </div>
          <p className="mt-5 text-center font-mono text-[9px] uppercase tracking-[.15em] text-muted-foreground/40">
            {profile.caseNumber} · Case closed · TanStack Start · React · Tailwind · Motion
          </p>
        </div>
      </section>

      {/* Persistent system bar — ties the file-manager idea together */}
      <aside
        aria-label="System status bar"
        className="fixed inset-x-0 bottom-0 z-[65] flex h-8 items-center gap-3 border-t border-border/70 bg-background/85 px-4 font-mono text-[10px] backdrop-blur-xl"
      >
        <a
          href="#home"
          aria-label="Back to top"
          className="font-display text-xs font-bold tracking-tight text-foreground/80 transition-colors hover:text-primary-bright"
        >
          GB<span className="text-primary-bright">.</span>
        </a>
        <span aria-hidden className="h-3 w-px bg-border" />
        <span className="hidden text-muted-foreground/45 sm:inline">C:\GHADA\</span>
        <span className="hidden truncate uppercase tracking-wider text-foreground/75 sm:inline">
          {active}
        </span>
        <button
          type="button"
          onClick={() => setPaletteOpen(true)}
          title="Open command palette"
          className="hidden items-center gap-1 rounded border border-border/70 px-1.5 py-0.5 text-[9px] text-muted-foreground/60 transition-colors hover:border-primary hover:text-primary-bright md:inline-flex"
        >
          ⌘ K
        </button>
        <span className="ml-auto inline-flex items-center gap-1.5 text-emerald-300/90">
          <span className="size-1.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_6px_rgb(52,211,153)]" />
          <span className="hidden sm:inline">open to opportunities</span>
        </span>
        <span aria-hidden className="h-3 w-px bg-border" />
        <span className="flex items-center gap-1.5 text-muted-foreground/70">
          <Clock3 className="size-3 text-primary-bright/80" />
          <span className="hidden sm:inline">Tunis</span> {tunisTime}
        </span>
      </aside>

      <RecruiterDock
        cv={profile.cv}
        email={profile.email}
        linkedin={profile.linkedin}
        copied={emailCopied}
        suppressed={assistantOpen || videoOpen || menuOpen || paletteOpen || mapOpen}
        onCopyEmail={copyEmail}
        onAsk={() => askNova()}
      />

      <div className="group fixed bottom-14 left-5 z-[60] flex items-center gap-2">
        <div className="glass-panel pointer-events-none w-0 overflow-hidden rounded-full opacity-0 transition-all duration-300 group-hover:pointer-events-auto group-hover:w-28 group-hover:px-3 group-hover:opacity-100">
          <input
            aria-label="Music volume"
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(event) => changeVolume(Number(event.target.value))}
            className="w-20 accent-primary"
          />
        </div>
        <Button
          variant="icon"
          size="icon"
          onClick={toggleMusic}
          aria-label={musicPlaying ? "Pause background music" : "Play background music"}
          className="animate-pulse-ring size-12"
        >
          {musicPlaying ? (
            <>
              <Music2 />
              <span className="flex h-4 items-end gap-0.5">
                {[0, 1, 2].map((bar) => (
                  <i
                    key={bar}
                    className="animate-equalize w-0.5 bg-primary-bright"
                    style={{ animationDelay: `${bar * 0.15}s` }}
                  />
                ))}
              </span>
            </>
          ) : (
            <Play className="fill-current" />
          )}
        </Button>
      </div>
      <iframe
        ref={playerRef}
        title="Background music"
        aria-hidden
        className="pointer-events-none fixed -left-[9999px] size-px opacity-0"
        src="https://www.youtube.com/embed/xAR6N9N8e6U?enablejsapi=1&autoplay=0&loop=1&playlist=xAR6N9N8e6U&playsinline=1"
        allow="autoplay"
      />

      <CommandPalette
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        onAskAssistant={() => askNova()}
        sections={navItems.map((item) => ({ id: item.id, label: item.label }))}
      />
      <AIAssistant
        open={assistantOpen}
        onOpenChange={setAssistantOpen}
        initialPrompt={assistantPrompt}
        onPromptConsumed={() => setAssistantPrompt(null)}
        signalsFound={hunt.count}
      />

      <AnimatePresence>
        {videoOpen && (
          <motion.div
            className="fixed inset-0 z-[80] grid place-items-center bg-background/90 p-4 backdrop-blur-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setVideoOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              className="relative aspect-video w-full max-w-5xl overflow-hidden rounded-lg border border-border-strong bg-card shadow-neon"
              onClick={(event) => event.stopPropagation()}
            >
              <Button
                variant="icon"
                size="icon"
                className="absolute right-3 top-3 z-10"
                onClick={() => setVideoOpen(false)}
                aria-label="Close video"
              >
                <X />
              </Button>
              <iframe
                className="h-full w-full"
                src="https://www.youtube.com/embed/xAR6N9N8e6U?autoplay=1"
                title="Portfolio demo"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
  onCopy,
  copied,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href: string;
  onCopy?: () => void;
  copied?: boolean;
}) {
  const external = href.startsWith("http");
  return (
    <div className="flex min-w-0 items-center gap-2.5 rounded-lg border border-border/60 bg-background/40 p-2.5 transition-colors hover:border-primary/50">
      <span className="grid size-8 shrink-0 place-items-center rounded-md border border-primary/30 bg-primary/10 text-primary-bright">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[9px] font-semibold uppercase tracking-wider text-muted-foreground/60">
          {label}
        </p>
        <a
          href={href}
          {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
          className="block truncate text-[11px] font-semibold hover:text-primary-bright"
        >
          {value}
        </a>
      </div>
      {onCopy && (
        <button
          type="button"
          onClick={onCopy}
          aria-label={`Copier ${label}`}
          title={`Copier ${label}`}
          className="grid size-7 shrink-0 place-items-center rounded-md border border-border/60 text-muted-foreground transition-colors hover:border-primary hover:text-primary-bright"
        >
          {copied ? <Check className="size-3 text-emerald-400" /> : <Copy className="size-3" />}
        </button>
      )}
    </div>
  );
}

function Section({
  id,
  number,
  icon,
  title,
  eyebrow,
  children,
}: {
  id: string;
  number: string;
  icon: ReactNode;
  title: string;
  eyebrow: string;
  children: ReactNode;
}) {
  const path = `C:\\GHADA\\${sectionPaths[id] ?? id.toUpperCase()}`;
  const meta = sectionMeta[id] ?? "read-only";

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="relative z-10 scroll-mt-24 py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Explorer-style window header — inspired by the desktop-folder portfolio */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative mb-10 overflow-hidden rounded-2xl border border-border/60 bg-background/25 shadow-[inset_0_1px_0_color-mix(in_oklab,var(--primary-bright)_8%,transparent)]"
        >
          <div className="flex h-9 items-center gap-2 border-b border-border/60 bg-gradient-to-r from-accent/60 via-surface-strong/40 to-accent/20 px-3 sm:px-4">
            <FolderOpen className="size-3.5 shrink-0 text-primary-bright" />
            <span className="truncate font-mono text-[10px] uppercase tracking-[.14em] text-foreground/80">
              {path}
            </span>
            <span className="ml-auto hidden font-mono text-[9px] uppercase tracking-wider text-muted-foreground/45 sm:inline">
              {meta}
            </span>
            <span
              aria-hidden
              className="ml-1 flex shrink-0 items-center gap-1.5 text-muted-foreground/55"
            >
              <Minus className="size-2.5" />
              <Square className="size-2" />
              <X className="size-2.5" />
            </span>
          </div>
          <div className="relative flex items-start gap-4 px-5 py-6 sm:px-7 md:py-8">
            <span
              aria-hidden
              className="pointer-events-none absolute -top-2 right-2 font-display text-[5.5rem] font-bold leading-none text-primary/[0.07] sm:text-[7rem]"
            >
              {number}
            </span>
            <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-primary/40 bg-gradient-to-br from-accent to-accent/60 text-primary-bright shadow-sm">
              {icon}
            </span>
            <div className="min-w-0">
              <div className="mb-1.5 flex items-center gap-3">
                <span className="kicker-rule" />
                <p className="font-mono text-[10px] uppercase tracking-[.24em] text-gold/80">
                  File {number} / 06
                </p>
              </div>
              <h2 id={`${id}-title`} className="font-display text-3xl font-bold sm:text-4xl">
                <RevealText text={title} />
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground/80">{eyebrow}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-border/50 bg-background/45 px-4 py-2 font-mono text-[9px] uppercase tracking-wider text-muted-foreground/50">
            <span>{meta}</span>
            <span className="hidden sm:inline">UTF-8</span>
            <span className="ml-auto">{`File ${number} / 06 · read-only`}</span>
          </div>
        </motion.div>
        {children}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  onAsk,
}: {
  project: Project;
  index: number;
  onAsk: (prompt?: string) => void;
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const move = (event: MouseEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    setTilt({
      x: ((event.clientY - box.top) / box.height - 0.5) * -3,
      y: ((event.clientX - box.left) / box.width - 0.5) * 3,
    });
    trackShine(event);
  };

  return (
    <motion.article
      layout
      {...reveal}
      onMouseMove={move}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      animate={{ rotateX: tilt.x, rotateY: tilt.y }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ type: "spring", stiffness: 280, damping: 28, delay: Math.min(index, 5) * 0.06 }}
      className="glass-panel group relative overflow-hidden rounded-xl [transform-style:preserve-3d] transition-all duration-300 hover:border-primary/60 hover:shadow-[0_8px_32px_color-mix(in_oklab,var(--primary)_18%,transparent)]"
    >
      <ShineOverlay />

      {/* Whole card links to the dedicated case study */}
      <Link
        to="/projects/$id"
        params={{ id: project.id }}
        aria-label={`Lire le case study de ${project.title}`}
        className="absolute inset-0 z-20 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-bright"
      />

      {/* Gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-purple/5 opacity-0 transition-opacity group-hover:opacity-100 pointer-events-none" />

      {/* Image with overlay */}
      <div className="relative z-10 aspect-[16/9] overflow-hidden bg-gradient-to-br from-background via-muted/20 to-background">
        <img
          src={project.image}
          alt={`Aperçu du projet ${project.title}`}
          loading="lazy"
          width="1024"
          height="640"
          className="h-full w-full object-contain transition-all duration-500 group-hover:scale-105"
        />

        {/* Browser chrome — evidence preview frame */}
        <div className="absolute inset-x-0 top-0 z-20 flex h-5 items-center gap-1.5 border-b border-border/50 bg-background/75 px-3 backdrop-blur-sm shadow-sm">
          <span className="size-1.5 rounded-full bg-rose-400/70 shadow-[0_0_4px_rgb(251,113,133)]" />
          <span className="size-1.5 rounded-full bg-gold/70 shadow-[0_0_4px_var(--gold)]" />
          <span className="size-1.5 rounded-full bg-emerald-400/70 shadow-[0_0_4px_rgb(52,211,153)]" />
          <span className="ml-2 truncate font-mono text-[8px] uppercase tracking-wider text-muted-foreground/60">
            C:\GHADA\WORKS\{project.id}.case
          </span>
        </div>

        {/* Category + year badges */}
        <span className="absolute left-3 top-7 rounded-full border border-primary/50 bg-gradient-to-r from-primary via-primary-bright to-primary px-3 py-1 text-[10px] font-bold text-primary-foreground backdrop-blur-sm shadow-lg transition-transform hover:scale-105">
          {project.category}
        </span>
        <span className="absolute right-3 top-7 rounded-full border border-border/60 bg-background/80 px-2.5 py-1 text-[10px] font-semibold backdrop-blur-sm shadow-md">
          {project.year}
        </span>
        <span className="case-stamp absolute bottom-3 left-3 z-20 rotate-[-8deg] rounded px-2 py-0.5 font-mono text-[8px] shadow-md">
          verified
        </span>

        {/* Case study hint */}
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-background/40 via-background/0 to-background/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="flex items-center gap-1.5 rounded-full border border-primary/40 bg-background/90 px-4 py-2 text-[11px] font-semibold text-foreground shadow-xl backdrop-blur-md transition-all group-hover:border-primary group-hover:shadow-glow">
            Read case study <ArrowUpRight className="size-3.5" />
          </span>
        </div>
      </div>

      {/* Card body */}
      <div className="relative z-10 p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-xl font-bold">{project.title}</h3>
          <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-primary/40 bg-primary/10 text-primary-bright">
            <ArrowUpRight className="size-3.5" />
          </span>
        </div>

        <p className="mt-2 text-sm leading-6 text-muted-foreground">{project.description}</p>

        {/* Tags always visible — the full stack lives in the case study */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border/50 bg-accent/50 px-2.5 py-1 text-[10px] font-semibold"
            >
              {tag}
            </span>
          ))}
          {project.stack.length > project.tags.length && (
            <span
              className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 font-mono text-[10px] text-primary-bright"
              title={project.stack.join(" · ")}
            >
              +{project.stack.length - project.tags.length} tech
            </span>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-border/40 pt-3">
          <span className="flex items-center gap-1.5 text-[10px] font-semibold text-primary-bright">
            Read case study <ArrowRight className="size-3" />
          </span>
          <button
            type="button"
            onClick={() => onAsk(`Parle-moi du projet ${project.title}`)}
            className="relative z-30 flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/8 px-2.5 py-1 text-[10px] font-semibold text-primary-bright/80 transition-all hover:border-primary hover:bg-primary/15 hover:text-primary-bright"
          >
            <Sparkles className="size-3" /> Ask Nova
          </button>
        </div>
      </div>
    </motion.article>
  );
}

function Timeline({
  icon,
  title,
  primary,
  secondary,
}: {
  icon: ReactNode;
  title: string;
  primary: string;
  secondary: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center gap-2 text-primary-bright">
        <span className="grid size-6 place-items-center rounded-md border border-primary/30 bg-primary/10 text-primary-bright">
          {icon}
        </span>
        <h3 className="font-display text-sm font-bold text-foreground">{title}</h3>
      </div>
      <p className="mt-2 text-sm font-semibold">{primary}</p>
      <p className="mt-1 text-xs text-muted-foreground">{secondary}</p>
    </motion.div>
  );
}

function Social({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <Button asChild variant="icon" size="icon">
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel="noreferrer"
        aria-label={label}
        title={label}
      >
        {children}
      </a>
    </Button>
  );
}
