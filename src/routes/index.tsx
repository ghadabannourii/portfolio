import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion, useScroll } from "motion/react";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import {
  ArrowRight,
  Award,
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  Check,
  Code2,
  Copy,
  Database,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Heart,
  Linkedin,
  Mail,
  Menu,
  Mic2,
  Music2,
  Pause,
  Play,
  Radio,
  Rocket,
  Send,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import {
  SiDjango,
  SiDotnet,
  SiFastapi,
  SiLaravel,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSpringboot,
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
import { trackShine } from "@/lib/track-shine";
import {
  certificates,
  education,
  experience,
  hasRealLink,
  profile,
  projects,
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

const skillIcons: Record<string, ReactNode> = {
  "Spring Boot": <SiSpringboot />,
  NestJS: <SiNestjs />,
  "React JS": <SiReact />,
  Django: <SiDjango />,
  Laravel: <SiLaravel />,
  MongoDB: <SiMongodb />,
  MySQL: <SiMysql />,
  PostgreSQL: <SiPostgresql />,
  Python: <SiPython />,
  ".NET": <SiDotnet />,
  FastAPI: <SiFastapi />,
  OpenAI: <Sparkles />,
  LLM: <BrainCircuit />,
  RAG: <Database />,
  "Tool Calling": <Bot />,
};

const reveal = {
  initial: { opacity: 0, y: 34 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.65 },
};

const profileCard = `{
  "name": "${profile.name}",
  "role": "${profile.role}",
  "current": "${profile.current}",
  "focus": ["Web", "AI / LLM", "Cloud"],
  "available_for": "great ideas"
}`;

const tickerItems = [
  ...profile.focus,
  "Spring Boot",
  "React",
  "RAG / LLMs",
  "Cloud",
  "Fintech",
  "Clean UX",
];

const heroStats = [
  { to: projects.length, label: "Projects", suffix: "+" },
  { to: new Set(skillGroups.flatMap((group) => group.items)).size, label: "Technologies" },
  { to: certificates.length, label: "Certificates", suffix: "+" },
];

function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [videoOpen, setVideoOpen] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [volume, setVolume] = useState(45);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [assistantPrompt, setAssistantPrompt] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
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
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((value) => !value);
      } else if (event.key === "Escape") {
        setPaletteOpen(false);
        setMenuOpen(false);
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
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setEmailCopied(true);
      toast.success("E-mail copié", { description: profile.email });
      window.setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      const field = document.createElement("textarea");
      field.value = profile.email;
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      if (copied) {
        setEmailCopied(true);
        toast.success("E-mail copié", { description: profile.email });
      } else {
        toast.error("Copie impossible", { description: profile.email });
      }
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <Toaster position="top-center" richColors />
      <motion.div
        aria-hidden
        style={{ scaleX: scrollYProgress }}
        className="fixed inset-x-0 top-0 z-[85] h-0.5 origin-left bg-gradient-to-r from-primary via-primary-bright to-gold"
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
            <span className="mr-2 hidden 2xl:inline-flex">
              <SignalProgress
                count={hunt.count}
                total={hunt.total}
                onClick={() =>
                  document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
                }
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
            <Button asChild size="sm" className="ml-2">
              <a href={profile.cv} download>
                <Download className="size-4" /> CV
              </a>
            </Button>
          </div>
          <Button
            variant="icon"
            size="icon"
            className="xl:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu />
          </Button>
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
                <SignalProgress count={hunt.count} total={hunt.total} />
                <Button
                  variant="icon"
                  size="icon"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <X />
                </Button>
              </div>
              <div className="mt-8 flex flex-col">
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

      <section
        id="home"
        aria-labelledby="home-title"
        className="relative z-10 mx-auto grid min-h-[94vh] max-w-7xl items-center gap-8 px-5 pb-12 pt-28 lg:grid-cols-[1.05fr_.95fr] lg:px-8"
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
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/5 px-4 py-2 text-[10px] font-bold uppercase tracking-[.16em] text-gold"
          >
            <Radio className="size-3.5" /> Dossier {profile.caseNumber} · Portfolio 2026
          </motion.div>
          <h1
            id="home-title"
            className="font-display text-5xl font-bold leading-[.95] sm:text-7xl lg:text-[5.5rem]"
          >
            Ghada <span className="text-gradient animate-shine">Bannouri</span>
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-gradient animate-shine mt-4 font-display text-2xl font-semibold sm:text-4xl"
          >
            Software Engineering Student
          </motion.p>
          <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
            {profile.headline} Currently interning in{" "}
            <strong className="text-foreground">Cloud &amp; Fintech</strong> — and always shipping
            something new.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[.12em] text-muted-foreground">
            {profile.focus.map((word, index) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65 + index * 0.15 }}
              >
                {index > 0 && <span className="mr-3 text-primary">•</span>}
                {word}
              </motion.span>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic>
              <Button asChild size="lg">
                <a href="#projects">
                  <Rocket className="size-4" /> Explore my work <ArrowRight className="size-4" />
                </a>
              </Button>
            </Magnetic>
            <Magnetic strength={0.18}>
              <Button size="lg" variant="outline" onClick={() => askNova()}>
                <Sparkles className="size-4" /> Ask Nova (AI)
              </Button>
            </Magnetic>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-4 text-[10px] text-muted-foreground">
            <span className="flex items-center gap-1.5 font-semibold text-emerald-300">
              <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" /> Open to
              opportunities
            </span>
            <span className="flex items-center gap-1.5">
              <span className="rounded border border-border px-1.5 py-0.5 font-mono">⌘ K</span>{" "}
              quick navigation
            </span>
            <span className="flex items-center gap-1.5">
              <Radio className="size-3 text-gold" /> {hunt.total} hidden signals to find
            </span>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 mx-auto w-full max-w-[35rem] self-end"
        >
          <div className="absolute inset-[12%] rounded-full bg-primary/35 blur-[80px]" />
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[112%] -translate-x-1/2 -translate-y-1/2"
          >
            <OrbitRing className="inset-0 animate-spin-slow" />
            <OrbitRing className="inset-[13%] animate-spin-slow-reverse" />
          </div>
          <div className="relative aspect-[6/5] overflow-hidden rounded-[28%_28%_10%_10%] border border-primary/50 bg-surface-strong shadow-neon">
            {portraitFailed ? (
              <div className="grid h-full w-full place-items-center bg-gradient-to-br from-accent via-secondary to-primary font-display text-8xl font-bold text-primary-foreground">
                {profile.initials}
              </div>
            ) : (
              <img
                src={profile.portrait}
                alt="Ghada Bannouri, étudiante en génie logiciel"
                onError={() => setPortraitFailed(true)}
                className="h-full w-full object-cover object-center"
                width="1200"
                height="997"
              />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/35 via-transparent to-transparent" />
          </div>
          <div className="font-hand absolute -left-3 top-10 rotate-[-8deg] text-3xl text-primary-bright sm:-left-12">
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
              className={`glass-panel absolute grid size-11 place-items-center rounded-xl text-primary-bright ${index === 0 ? "right-0 top-12" : index === 1 ? "-right-3 top-32" : "left-2 top-1/3"}`}
            >
              <Icon className="size-5" />
            </motion.div>
          ))}
          <motion.div
            {...reveal}
            transition={{ delay: 0.7 }}
            className="glass-panel absolute -bottom-6 left-2 right-2 hidden overflow-hidden rounded-xl border-primary/40 sm:block lg:-left-16 lg:right-auto lg:w-72"
          >
            <div className="flex items-center gap-1.5 border-b border-border px-3 py-2 text-[10px] text-muted-foreground">
              <span className="size-2 rounded-full bg-rose-400/70" />
              <span className="size-2 rounded-full bg-gold/70" />
              <span className="size-2 rounded-full bg-emerald-400/70" />
              <span className="ml-2 font-mono">ghada.profile.json</span>
            </div>
            <pre className="overflow-x-auto px-3 py-3 text-[10px] leading-5 text-primary-bright/90">
              <Typewriter text={profileCard} />
            </pre>
          </motion.div>
        </motion.div>
        <ScrollCue />
      </section>

      <Marquee items={tickerItems} />
      <ChapterDivider
        number="01"
        title="Dossier opened"
        note="About · Skills · Experience"
        stamp="CLASSIFIED"
      />

      <Section
        id="about"
        number="01"
        icon={<Heart />}
        title="About Me"
        eyebrow="Curious mind, builder at heart"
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
              className="font-display text-2xl font-bold leading-snug sm:text-3xl"
            >
              I build systems that work — and interfaces people enjoy using.
            </motion.h3>
            <p className="mt-4 max-w-3xl text-base leading-8 text-muted-foreground">
              {profile.summary}
            </p>
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {(
                [
                  [BrainCircuit, "Problem Solver"],
                  [Rocket, "Fast Learner"],
                  [Heart, "Team Player"],
                  [Sparkles, "Dream Big"],
                ] as const
              ).map(([Icon, label], index) => {
                const I = Icon;
                return (
                  <motion.div
                    key={label}
                    {...reveal}
                    transition={{ delay: index * 0.08 }}
                    className="glass-panel flex flex-col items-center gap-2 rounded-lg p-4 text-center text-xs font-semibold"
                  >
                    <I className="text-primary-bright" />
                    {label}
                  </motion.div>
                );
              })}
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 rounded-xl border border-border/60 bg-accent/20 p-4">
              {heroStats.map((stat) => (
                <Counter key={stat.label} {...stat} />
              ))}
            </div>
          </div>
          <div className="relative space-y-7 border-l border-primary/40 pl-7">
            <span className="absolute -left-1 top-0 size-2 rounded-full bg-primary" />
            <Timeline
              icon={<GraduationCap />}
              title="Education"
              primary={education.degree}
              secondary={`${education.school} · ${education.period}`}
            />
            <Timeline
              icon={<BriefcaseBusiness />}
              title="Experience"
              primary={experience[0]!.role}
              secondary={`${experience[0]!.company} · ${experience[0]!.period}`}
            />
            <Timeline
              icon={<Code2 />}
              title="Personal Projects"
              primary="Web & AI products"
              secondary="RAG, computer vision, full-stack"
            />
          </div>
        </div>
      </Section>

      <Section
        id="skills"
        number="02"
        icon={<BrainCircuit />}
        title="My Skills"
        eyebrow="Tools I use to ship something real"
      >
        <SignalToken
          id="skills"
          found={hunt.found.includes("skills")}
          onCollect={hunt.collect}
          className="absolute right-2 top-1"
        />
        <div className="grid gap-4 md:grid-cols-3">
          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              {...reveal}
              transition={{ delay: groupIndex * 0.1 }}
              className="glass-panel rounded-xl p-5 hover:border-primary hover:shadow-neon"
            >
              <h3 className="font-display text-sm font-bold text-primary-bright">{group.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.04 }}
                    className="flex items-center gap-2 rounded-full border border-border bg-accent/60 px-3 py-1.5 text-[11px] font-semibold"
                  >
                    <span aria-hidden className="text-base text-primary-bright">
                      {skillIcons[skill] ?? <Sparkles />}
                    </span>
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        <p className="font-hand mt-8 text-right text-3xl text-primary-bright">
          Code. Innovate. Impact ♡
        </p>
      </Section>

      <ChapterDivider
        number="02"
        title="Track record"
        note="Experience · Education"
        stamp="REVIEWED"
      />

      <Section
        id="experience"
        number="03"
        icon={<BriefcaseBusiness />}
        title="Where I've Been"
        eyebrow="Experience & education, newest first"
      >
        <div className="grid gap-4 md:grid-cols-2">
          {experience.map((item, index) => (
            <motion.article
              key={item.role}
              {...reveal}
              transition={{ delay: index * 0.1 }}
              className="glass-panel rounded-xl p-6 hover:border-primary"
            >
              <div className="flex items-start justify-between gap-3">
                <span
                  className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${item.tag === "Current" ? "bg-primary/20 text-primary-bright" : "border border-border text-muted-foreground"}`}
                >
                  {item.tag}
                </span>
                <span className="text-xs text-muted-foreground">{item.period}</span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold">{item.role}</h3>
              <p className="mt-1 text-sm font-semibold text-primary-bright">{item.company}</p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.detail}</p>
            </motion.article>
          ))}
          <motion.article
            {...reveal}
            transition={{ delay: 0.2 }}
            className="glass-panel rounded-xl p-6 md:col-span-2 hover:border-primary"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-bold">{education.degree}</h3>
                <p className="mt-1 text-sm text-primary-bright">{education.school}</p>
              </div>
              <span className="text-xs text-muted-foreground">{education.period}</span>
            </div>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{education.detail}</p>
          </motion.article>
        </div>
      </Section>

      <ChapterDivider
        number="03"
        title="Evidence locker"
        note="Selected work · Case studies"
        stamp="VERIFIED"
      />

      <Section
        id="projects"
        number="04"
        icon={<Code2 />}
        title="Top Projects"
        eyebrow="Selected work — click a card to see what it really involved"
      >
        <SignalToken
          id="projects"
          found={hunt.found.includes("projects")}
          onCollect={hunt.collect}
          className="absolute right-2 top-1"
        />
        <div className="mb-7 flex flex-wrap gap-2">
          {["All", "Web Apps", "AI/ML", "Full Stack"].map((item) => (
            <Button
              key={item}
              size="sm"
              variant={filter === item ? "primary" : "outline"}
              onClick={() => setFilter(item)}
            >
              {item}
            </Button>
          ))}
        </div>
        <motion.div layout className="grid gap-5 md:grid-cols-2">
          {projects
            .filter((project) => filter === "All" || project.category === filter)
            .map((project) => (
              <ProjectCard key={project.id} project={project} onAsk={askNova} />
            ))}
        </motion.div>
      </Section>

      <Section
        id="certificates"
        number="05"
        icon={<Award />}
        title="Certificates & Achievements"
        eyebrow="Continuous learning, continuous growth"
      >
        <SignalToken
          id="certificates"
          found={hunt.found.includes("certificates")}
          onCollect={hunt.collect}
          className="absolute right-2 top-1"
        />
        <div className="-mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
          {certificates.map((cert, index) => (
            <motion.article
              key={cert.id}
              {...reveal}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -6 }}
              onMouseMove={trackShine}
              className="glass-panel relative min-w-[78vw] snap-center rounded-lg p-5 hover:border-gold md:min-w-0"
            >
              <ShineOverlay />
              <div className="relative z-10">
                <div className="mb-8 flex items-start justify-between">
                  <span className="grid size-14 place-items-center rounded-lg border border-gold/50 bg-gold/10 font-display text-sm font-bold text-gold">
                    {cert.mark}
                  </span>
                  <Award className="text-gold" />
                </div>
                <h3 className="font-display text-lg font-bold">{cert.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {cert.issuer} · {cert.year}
                </p>
                {hasRealLink(cert.link) ? (
                  <Button asChild variant="outline" size="sm" className="mt-5">
                    <a href={cert.link} target="_blank" rel="noreferrer">
                      View Certificate <ExternalLink className="size-3.5" />
                    </a>
                  </Button>
                ) : (
                  <Button asChild variant="outline" size="sm" className="mt-5">
                    <a href="#contact">Available on request</a>
                  </Button>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </Section>

      <ChapterDivider number="04" title="Interview room" note="Nova · Demo" stamp="LIVE" />

      <Section
        id="assistant"
        number="06"
        icon={<Bot />}
        title="Meet Nova"
        eyebrow="An AI assistant that actually knows Ghada"
      >
        <motion.div
          {...reveal}
          className="glass-panel relative overflow-hidden rounded-2xl border-primary/40 p-6 md:p-10"
        >
          <div
            aria-hidden
            className="absolute -right-16 -top-16 size-64 rounded-full bg-primary/20 blur-3xl"
          />
          <div className="relative grid gap-8 md:grid-cols-[1fr_.9fr] md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-primary-bright">
                <Sparkles className="size-3" /> RAG · Voice · FR / EN / AR
              </div>
              <h3 className="mt-5 font-display text-3xl font-bold leading-tight">
                Ask questions. Get real answers.
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
                Nova retrieves information from Ghada&apos;s own portfolio — projects, skills,
                experience, certifications — and answers out loud in your language. Try one of
                these:
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["Who is Ghada?", "Ses projets", "Comment la contacter ?", "من هي غادة؟"].map(
                  (prompt) => (
                    <button
                      key={prompt}
                      onClick={() => askNova(prompt)}
                      className="rounded-full border border-border bg-accent/60 px-3 py-2 text-xs font-semibold transition-colors hover:border-primary hover:bg-primary/15"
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
            <div className="relative rounded-xl border border-border bg-background/60 p-4 shadow-neon">
              <div className="flex items-center gap-2 border-b border-border pb-3">
                <span className="grid size-8 place-items-center rounded-full bg-gradient-to-br from-primary to-secondary">
                  <Bot className="size-4 text-primary-foreground" />
                </span>
                <span className="text-xs font-bold">
                  Nova <span className="font-normal text-muted-foreground">· online</span>
                </span>
                <span className="ml-auto flex gap-1">
                  {[0, 1, 2].map((dot) => (
                    <span key={dot} className="size-1.5 rounded-full bg-primary-bright" />
                  ))}
                </span>
              </div>
              <div className="space-y-3 py-4 text-xs">
                <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-3 py-2 text-primary-foreground">
                  Who is Ghada?
                </div>
                <div className="w-fit max-w-[90%] rounded-2xl rounded-bl-sm border border-border bg-accent/50 px-3 py-2 leading-5 text-muted-foreground">
                  Fourth-year Software Engineering student, currently interning in Cloud &amp;
                  Fintech. She builds intelligent web apps with Spring Boot, React and RAG 🤖
                </div>
                <div className="flex items-center gap-2 text-[10px] text-primary-bright">
                  <Volume2 className="size-3" /> Sources: Profile · Experience · Skills
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </Section>

      <Section
        id="demo"
        number="07"
        icon={<Play />}
        title="Watch My Demo"
        eyebrow="See the projects in action"
      >
        <div className="glass-panel grid overflow-hidden rounded-lg md:grid-cols-[1.05fr_.95fr]">
          <button
            onClick={() => setVideoOpen(true)}
            className="group relative aspect-video overflow-hidden text-left"
            aria-label="Play portfolio demo — 03:45"
          >
            <img
              src={projects[0]!.image}
              alt="Aperçu de la démonstration SmartStudy AI"
              loading="lazy"
              width="1024"
              height="640"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-background/25" />
            <span className="animate-pulse-ring absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-primary-foreground">
              <Play className="ml-1 fill-current" />
            </span>
            <span className="absolute bottom-3 right-3 rounded-full bg-background/80 px-3 py-1 text-xs">
              03:45
            </span>
          </button>
          <div className="flex flex-col justify-center p-6 md:p-10">
            <h3 className="font-display text-3xl font-bold">From idea to impact.</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              A short look at how I design intelligent applications, connect robust services and
              turn a concept into a polished experience.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button onClick={() => setVideoOpen(true)}>
                <Play className="size-4" /> Watch Demo
              </Button>
              <Button asChild variant="outline">
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <Github className="size-4" /> GitHub
                </a>
              </Button>
            </div>
            <p className="font-hand mt-7 text-right text-3xl text-primary-bright">
              From idea to impact ♡
            </p>
          </div>
        </div>
      </Section>

      <section
        id="contact"
        aria-labelledby="contact-title"
        className="relative z-10 mx-auto max-w-7xl scroll-mt-24 px-5 pb-10 pt-10 lg:px-8"
      >
        <SignalToken
          id="contact"
          found={hunt.found.includes("contact")}
          onCollect={hunt.collect}
          className="absolute right-6 top-6"
        />
        <motion.div
          {...reveal}
          className="glass-panel grid items-center gap-7 rounded-lg p-6 md:grid-cols-[1fr_auto_auto] md:p-9"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-[.16em] text-primary-bright">
              Have a project in mind?
            </p>
            <h2 id="contact-title" className="mt-2 font-display text-3xl font-bold">
              Let&apos;s Work Together
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              A question, an opportunity or just hello — I&apos;d love to hear from you.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Magnetic>
              <Button asChild size="lg">
                <a href={`mailto:${profile.email}`}>
                  <Send className="size-4" /> Send Message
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
                {emailCopied ? "Copié !" : "Copy email"}
              </Button>
            </Magnetic>
          </div>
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
        </motion.div>
        <div className="mt-7 flex flex-col justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <span>
            © 2026 {profile.name} · {profile.role}
          </span>
          <span>Code · Learn · Build · Grow ♡</span>
        </div>
      </section>

      <RecruiterDock
        cv={profile.cv}
        email={profile.email}
        linkedin={profile.linkedin}
        copied={emailCopied}
        suppressed={assistantOpen || videoOpen || menuOpen || paletteOpen}
        onCopyEmail={copyEmail}
        onAsk={() => askNova()}
      />

      <div className="group fixed bottom-5 left-5 z-[60] flex items-center gap-2">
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
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="relative z-10 scroll-mt-24 py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div {...reveal} className="mb-8 flex items-start gap-4">
          <span className="grid size-11 shrink-0 place-items-center rounded-lg border border-primary/50 bg-accent text-primary-bright">
            {icon}
          </span>
          <div className="min-w-0">
            <p className="mb-1 font-mono text-[10px] uppercase tracking-[.2em] text-gold">
              {number} / 07
            </p>
            <h2 id={`${id}-title`} className="font-display text-3xl font-bold sm:text-4xl">
              <RevealText text={title} />
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{eyebrow}</p>
          </div>
        </motion.div>
        {children}
      </div>
    </section>
  );
}

function ProjectCard({ project, onAsk }: { project: Project; onAsk: (prompt?: string) => void }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const move = (event: MouseEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    setTilt({
      x: ((event.clientY - box.top) / box.height - 0.5) * -4,
      y: ((event.clientX - box.left) / box.width - 0.5) * 4,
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
      className="glass-panel group relative overflow-hidden rounded-lg [transform-style:preserve-3d] hover:border-primary hover:shadow-neon"
    >
      <ShineOverlay />
      <div className="relative z-10 aspect-[16/9] overflow-hidden">
        <img
          src={project.image}
          alt={`Aperçu du projet ${project.title}`}
          loading="lazy"
          width="1024"
          height="640"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-[10px] font-bold text-primary-foreground">
          {project.category}
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-background/80 px-2 py-1 text-[10px] font-semibold">
          {project.year}
        </span>
        <ExternalLink className="absolute bottom-3 right-4 opacity-0 transition-opacity group-hover:opacity-100" />
      </div>
      <div className="relative z-10 p-5">
        <h3 className="font-display text-xl font-bold">{project.title}</h3>
        <p className="mt-2 min-h-12 text-sm leading-6 text-muted-foreground">
          {project.description}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.highlights.slice(0, 2).map((highlight) => (
            <span key={highlight} className="text-[10px] text-gold">
              ✦ {highlight}
            </span>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border bg-accent/60 px-2.5 py-1 text-[10px] font-semibold"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <Button asChild size="sm">
            <a
              href={hasRealLink(project.demo) ? project.demo : "#demo"}
              target={hasRealLink(project.demo) ? "_blank" : undefined}
              rel="noreferrer"
            >
              <Play className="size-3.5" /> {hasRealLink(project.demo) ? "Live Demo" : "Watch Demo"}
            </a>
          </Button>
          <Button asChild variant="outline" size="sm">
            <a
              href={hasRealLink(project.github) ? project.github : profile.github}
              target="_blank"
              rel="noreferrer"
            >
              <Github className="size-3.5" /> GitHub
            </a>
          </Button>
        </div>
        <button
          onClick={() => onAsk(`Parle-moi de ${project.title}`)}
          className="mt-3 flex items-center gap-1.5 text-[10px] font-semibold text-primary-bright hover:underline"
        >
          <Sparkles className="size-3" /> Ask Nova about this project
        </button>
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
    <motion.div {...reveal}>
      <div className="flex items-center gap-2 text-primary-bright">
        {icon}
        <h3 className="font-display font-bold text-foreground">{title}</h3>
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
