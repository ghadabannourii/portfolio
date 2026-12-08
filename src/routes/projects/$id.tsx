import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import {
  Activity,
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Check,
  Cloud,
  Code2,
  Database,
  Github,
  HardDrive,
  Layers,
  Lightbulb,
  Monitor,
  Play,
  Server,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  UserRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AIAssistant } from "@/components/AIAssistant";
import { AuroraBackground, CursorGlow, ShineOverlay } from "@/components/VisualEffects";
import { hasRealLink, profile, projects, type Project } from "@/data/portfolio";

/** Accepts both the semantic slug (/projects/smartstudy) and a 1-based number (/projects/1). */
function resolveProject(id: string): Project | undefined {
  const bySlug = projects.find((project) => project.id.toLowerCase() === id.toLowerCase());
  if (bySlug) return bySlug;
  const numeric = Number(id);
  return Number.isInteger(numeric) ? projects[numeric - 1] : undefined;
}

export const Route = createFileRoute("/projects/$id")({
  head: ({ params }) => {
    const found = resolveProject(params.id);
    return {
      meta: [
        {
          title: found
            ? `${found.title} — Case study | Ghada Bannouri`
            : "Case study | Ghada Bannouri",
        },
        {
          name: "description",
          content:
            found?.description ??
            "Case study détaillé d'un projet de Ghada Bannouri : défi, contribution, solution et résultats.",
        },
      ],
    };
  },
  component: ProjectCaseStudy,
});

type Tone = "primary" | "rose" | "emerald" | "cyan" | "purple" | "gold";

const toneStyles: Record<Tone, { icon: string; bar: string; wash: string; stamp: string }> = {
  primary: {
    icon: "border-primary/40 bg-primary/10 text-primary-bright",
    bar: "from-primary via-primary-bright/70 to-transparent",
    wash: "from-primary/[0.08]",
    stamp: "border-primary/40 text-primary-bright",
  },
  rose: {
    icon: "border-rose-500/40 bg-rose-500/10 text-rose-400",
    bar: "from-rose-500 via-rose-400/70 to-transparent",
    wash: "from-rose-500/[0.09]",
    stamp: "border-rose-500/40 text-rose-400",
  },
  emerald: {
    icon: "border-emerald-500/40 bg-emerald-500/10 text-emerald-400",
    bar: "from-emerald-500 via-emerald-400/70 to-transparent",
    wash: "from-emerald-500/[0.08]",
    stamp: "border-emerald-500/40 text-emerald-400",
  },
  cyan: {
    icon: "border-cyan/40 bg-cyan/10 text-cyan",
    bar: "from-cyan via-cyan/70 to-transparent",
    wash: "from-cyan/[0.08]",
    stamp: "border-cyan/40 text-cyan",
  },
  purple: {
    icon: "border-purple/40 bg-purple/10 text-purple",
    bar: "from-purple via-purple/70 to-transparent",
    wash: "from-purple/[0.09]",
    stamp: "border-purple/40 text-purple",
  },
  gold: {
    icon: "border-gold/40 bg-gold/10 text-gold",
    bar: "from-gold via-gold/70 to-transparent",
    wash: "from-gold/[0.08]",
    stamp: "border-gold/40 text-gold",
  },
};

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.55 },
};

function CaseBlock({
  id,
  number,
  title,
  icon,
  tone = "primary",
  stamp,
  children,
}: {
  id: string;
  number: string;
  title: string;
  icon: ReactNode;
  tone?: Tone;
  stamp?: string;
  children: ReactNode;
}) {
  const style = toneStyles[tone];

  return (
    <motion.section id={id} {...reveal} className="scroll-mt-24">
      <div className="glass-panel group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:border-primary-bright/60 hover:shadow-glow sm:p-7">
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${style.wash} to-transparent`}
        />
        <div
          aria-hidden
          className={`absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r ${style.bar}`}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute -right-3 -top-8 select-none font-display text-[8rem] font-bold leading-none text-foreground/[0.035] sm:text-[10rem]"
        >
          {number}
        </span>

        <div className="relative flex flex-wrap items-center gap-3">
          <span
            className={`grid size-10 shrink-0 place-items-center rounded-xl border ${style.icon}`}
          >
            {icon}
          </span>
          <div className="min-w-0">
            <p className="font-mono text-[9px] uppercase tracking-[.22em] text-muted-foreground/50">
              Section {number} / 08
            </p>
            <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">{title}</h2>
          </div>
          {stamp && (
            <span
              className={`ml-auto rounded border bg-background/60 px-2 py-1 font-mono text-[9px] uppercase tracking-[.18em] ${style.stamp}`}
            >
              {stamp}
            </span>
          )}
        </div>

        <div className="relative mt-5 text-[14px] leading-8 text-muted-foreground/90 sm:text-[15px]">
          {children}
        </div>
      </div>
    </motion.section>
  );
}

function ProjectHeader({ onAsk, projectTitle }: { onAsk: () => void; projectTitle: string }) {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <nav
        aria-label="Case study navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 lg:px-8"
      >
        <Link to="/" className="flex min-w-0 items-center gap-2 font-display text-base font-bold">
          <span className="grid size-9 shrink-0 place-items-center rounded-full border border-primary/60 bg-accent text-primary-bright">
            <Code2 className="size-5" />
          </span>
          <span className="truncate">
            Ghada <span className="text-primary-bright">Bannouri</span>
          </span>
        </Link>

        <div className="flex min-w-0 items-center gap-3">
          <span className="hidden truncate font-mono text-[10px] uppercase tracking-[.18em] text-muted-foreground/50 md:block">
            {projectTitle}
          </span>
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <Link to="/" hash="projects">
              <ArrowLeft className="size-4" /> All projects
            </Link>
          </Button>
          <Button size="sm" onClick={onAsk}>
            <Sparkles className="size-3.5" /> Ask Nova
          </Button>
        </div>
      </nav>
    </header>
  );
}

function ProjectNotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-5 text-foreground">
      <AuroraBackground />
      <div className="glass-panel relative z-10 max-w-md rounded-xl p-8 text-center">
        <span className="case-stamp inline-block -rotate-6 rounded px-2 py-1 font-mono text-[9px]">
          file missing
        </span>
        <h1 className="mt-5 font-display text-3xl font-bold">Projet introuvable</h1>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          Ce dossier n'existe pas — l'identifiant ne correspond à aucun projet.
        </p>
        <Button asChild className="mt-6">
          <Link to="/" hash="projects">
            <ArrowLeft className="size-4" /> Retour aux projets
          </Link>
        </Button>
      </div>
    </main>
  );
}

function ProjectCaseStudy() {
  const id = Route.useParams({ select: (params) => params.id });
  const project = resolveProject(id);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [assistantPrompt, setAssistantPrompt] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState("concept");

  useEffect(() => {
    const update = () => {
      const nodes = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
      if (!nodes.length) return;
      const marker = window.scrollY + 220;
      let current = nodes[0]!.id;
      nodes.forEach((node) => {
        if (node.getBoundingClientRect().top + window.scrollY <= marker) current = node.id;
      });
      setActiveSection(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [id]);

  if (!project) return <ProjectNotFound />;

  const index = projects.findIndex((item) => item.id === project.id);
  const nextIndex = (index + 1) % projects.length;
  const next = projects[nextIndex];
  const askAboutProject = () => {
    setAssistantPrompt(`Parle-moi du projet ${project.title}`);
    setAssistantOpen(true);
  };

  const sections = [
    { id: "concept", label: "The concept", show: true, number: "01" },
    { id: "challenge", label: "The challenge", show: Boolean(project.challenge), number: "02" },
    {
      id: "contribution",
      label: "My contribution",
      show: Boolean(project.contribution),
      number: "03",
    },
    { id: "solution", label: "The solution", show: Boolean(project.solution), number: "04" },
    {
      id: "workflow",
      label: "Technical workflow",
      show: Boolean(project.workflow?.length),
      number: "05",
    },
    {
      id: "learnings",
      label: "What I learned",
      show: Boolean(project.learnings?.length),
      number: "06",
    },
    { id: "outcomes", label: "Outcomes & status", show: true, number: "07" },
    {
      id: "architecture",
      label: "Technical architecture",
      show: Boolean(project.architecture),
      number: "08",
    },
  ].filter((section) => section.show);

  const facts = [
    { icon: <CalendarDays className="size-4" />, label: "Year", value: project.year },
    { icon: <Target className="size-4" />, label: "Category", value: project.category },
    { icon: <UserRound className="size-4" />, label: "Role", value: "Design & development" },
    {
      icon: <Activity className="size-4" />,
      label: "Status",
      value: project.status ?? "Completed",
    },
  ];

  const architectureLayers = project.architecture
    ? [
        {
          label: "Frontend",
          value: project.architecture.frontend,
          icon: <Monitor className="size-4" />,
        },
        {
          label: "Backend",
          value: project.architecture.backend,
          icon: <Server className="size-4" />,
        },
        {
          label: "Database",
          value: project.architecture.database,
          icon: <HardDrive className="size-4" />,
        },
        {
          label: "Infrastructure",
          value: project.architecture.infrastructure,
          icon: <Cloud className="size-4" />,
        },
      ].filter((layer) => Boolean(layer.value))
    : [];

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <AuroraBackground />
      <CursorGlow />
      <ProjectHeader onAsk={askAboutProject} projectTitle={project.title} />

      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-24 pt-28 lg:px-8">
        {/* Hero */}
        <motion.section
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute -right-4 -top-20 select-none font-display text-[11rem] font-bold leading-none text-primary/[0.055] sm:text-[15rem]"
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="relative flex flex-wrap items-center gap-3">
            <span className="kicker-rule" />
            <p className="font-mono text-[10px] uppercase tracking-[.24em] text-gold/80">
              Case file · {project.category} · {project.year}
            </p>
            <span className="case-stamp rounded px-2 py-0.5 font-mono text-[9px]">
              GB-{String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <h1 className="relative mt-6 font-display text-5xl font-bold leading-[1.03] tracking-tight sm:text-6xl lg:text-7xl">
            {project.title}
          </h1>
          <span
            aria-hidden
            className="mt-4 block h-1 w-24 rounded-full bg-gradient-to-r from-primary via-primary-bright to-purple"
          />
          <p className="relative mt-5 max-w-3xl font-editorial text-2xl leading-snug text-foreground/85 sm:text-3xl">
            {project.description}
          </p>
          <p className="relative mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">
            {project.detail}
          </p>
          <div className="relative mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-primary/30 bg-primary/5 px-3 py-1 font-mono text-[10px] text-primary-bright/90"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Quick facts */}
          <div className="relative mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label} className="glass-panel rounded-xl p-4">
                <div className="flex items-center gap-2 text-primary-bright/80">
                  {fact.icon}
                  <span className="font-mono text-[9px] uppercase tracking-[.2em] text-muted-foreground/60">
                    {fact.label}
                  </span>
                </div>
                <p className="mt-2 font-display text-[13px] font-bold leading-5 text-foreground/90">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Evidence preview */}
        <motion.div {...reveal} className="glass-panel relative mt-10 overflow-hidden rounded-2xl">
          <ShineOverlay />
          <div className="relative flex h-8 items-center gap-1.5 border-b border-border/50 bg-background/70 px-3">
            <span className="size-1.5 rounded-full bg-rose-400/70 shadow-[0_0_4px_rgb(251,113,133)]" />
            <span className="size-1.5 rounded-full bg-gold/70 shadow-[0_0_4px_var(--gold)]" />
            <span className="size-1.5 rounded-full bg-emerald-400/70 shadow-[0_0_4px_rgb(52,211,153)]" />
            <span className="ml-2 truncate font-mono text-[9px] uppercase tracking-wider text-muted-foreground/60">
              case://{project.id}
            </span>
            <span className="ml-auto hidden font-mono text-[9px] uppercase tracking-wider text-muted-foreground/40 sm:block">
              evidence 01/01
            </span>
          </div>
          <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-background via-muted/20 to-background rounded-lg border border-border/50">
            <img
              src={project.image}
              alt={`Aperçu du projet ${project.title}`}
              loading="lazy"
              width="1024"
              height="640"
              className="size-full object-contain transition-transform duration-700 hover:scale-[1.03]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent"
            />
            <span className="case-stamp absolute bottom-4 left-4 -rotate-6 rounded bg-background/80 px-2.5 py-1 font-mono text-[10px] shadow-md backdrop-blur-sm">
              verified
            </span>
            <span className="absolute bottom-4 right-4 font-mono text-[9px] uppercase tracking-[.18em] text-foreground/60">
              fig. {String(index + 1).padStart(2, "0")}
            </span>
          </div>
        </motion.div>

        <div className="mt-16 grid gap-12 lg:grid-cols-[230px_minmax(0,1fr)]">
          {/* Dossier index */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-5">
              <div className="glass-panel rounded-xl p-5">
                <p className="font-mono text-[9px] uppercase tracking-[.22em] text-gold/80">
                  Dossier index
                </p>
                <ol className="relative mt-4 space-y-0.5 border-l border-border/50 pl-3">
                  {sections.map((section) => {
                    const active = activeSection === section.id;
                    return (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className={`relative flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[11px] transition-all ${
                            active
                              ? "bg-primary/10 text-foreground"
                              : "text-muted-foreground hover:bg-accent/40 hover:text-foreground"
                          }`}
                        >
                          <span
                            aria-hidden
                            className={`absolute -left-[15px] h-4 w-0.5 rounded-full transition-all ${
                              active
                                ? "bg-primary-bright shadow-[0_0_8px_var(--primary-bright)]"
                                : "bg-transparent"
                            }`}
                          />
                          <span
                            className={`font-mono text-[9px] ${active ? "text-primary-bright" : "text-muted-foreground/50"}`}
                          >
                            {section.number}
                          </span>
                          <span className="flex-1">{section.label}</span>
                          {active && <span className="size-1.5 rounded-full bg-primary-bright" />}
                        </a>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className="glass-panel rounded-xl p-5">
                <p className="font-mono text-[9px] uppercase tracking-[.22em] text-gold/80">
                  Stack
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-primary/20 bg-primary/5 px-1.5 py-0.5 font-mono text-[9px] text-primary-bright/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {project.status && (
                  <div className="mt-4 border-t border-border/40 pt-4">
                    <p className="font-mono text-[9px] uppercase tracking-[.22em] text-muted-foreground/50">
                      Status
                    </p>
                    <span className="case-stamp mt-2 inline-block rounded px-2 py-1 font-mono text-[9px] leading-4">
                      {project.status}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </aside>

          {/* Case study content */}
          <div className="space-y-6">
            <CaseBlock
              id="concept"
              number="01"
              title="The concept"
              icon={<BookOpen className="size-4" />}
              stamp="Overview"
            >
              <p>{project.detail}</p>
            </CaseBlock>

            {project.challenge && (
              <CaseBlock
                id="challenge"
                number="02"
                title="The challenge"
                icon={<AlertCircle className="size-4" />}
                tone="rose"
                stamp="Problem"
              >
                <p>{project.challenge}</p>
              </CaseBlock>
            )}

            {project.contribution && (
              <CaseBlock
                id="contribution"
                number="03"
                title="My contribution"
                icon={<Code2 className="size-4" />}
                stamp="Hands on"
              >
                <p>{project.contribution}</p>
              </CaseBlock>
            )}

            {project.solution && (
              <CaseBlock
                id="solution"
                number="04"
                title="The solution · problems solved"
                icon={<Lightbulb className="size-4" />}
                tone="emerald"
                stamp="Resolved"
              >
                <p>{project.solution}</p>
                <div className="mt-5 rounded-xl border border-emerald-500/25 bg-gradient-to-br from-emerald-500/10 to-transparent p-5">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="size-4 text-emerald-400" />
                    <p className="font-mono text-[10px] uppercase tracking-[.18em] text-emerald-400/90">
                      Problems solved
                    </p>
                  </div>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 rounded-lg border border-emerald-500/15 bg-background/30 px-3 py-2 text-[13px] leading-6 text-foreground/85"
                      >
                        <Check className="mt-1 size-3.5 shrink-0 text-emerald-400" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CaseBlock>
            )}

            {project.workflow && project.workflow.length > 0 && (
              <CaseBlock
                id="workflow"
                number="05"
                title="Technical workflow"
                icon={<Layers className="size-4" />}
                tone="purple"
                stamp={`${project.workflow.length} steps`}
              >
                <ol className="relative space-y-3">
                  <span
                    aria-hidden
                    className="absolute bottom-6 left-[19px] top-6 w-px bg-gradient-to-b from-primary/60 via-purple/50 to-transparent"
                  />
                  {project.workflow.map((step, stepIndex) => (
                    <li
                      key={step.title}
                      className="group/step relative flex gap-4 rounded-xl border border-border/50 bg-background/30 p-4 transition-all hover:border-primary/40 hover:bg-primary/5"
                    >
                      <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border border-primary/40 bg-gradient-to-br from-primary/25 to-accent font-mono text-[11px] font-bold text-primary-bright shadow-[0_0_18px_color-mix(in_oklab,var(--primary)_25%,transparent)]">
                        {String(stepIndex + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 pt-0.5">
                        <p className="font-display text-sm font-bold text-foreground/90">
                          {step.title}
                        </p>
                        <p className="mt-1 text-[13px] leading-7 text-muted-foreground/80">
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </CaseBlock>
            )}

            {project.learnings && project.learnings.length > 0 && (
              <CaseBlock
                id="learnings"
                number="06"
                title="What I learned"
                icon={<BookOpen className="size-4" />}
                tone="cyan"
                stamp="Takeaways"
              >
                <ul className="grid gap-3 sm:grid-cols-2">
                  {project.learnings.map((learning, learningIndex) => (
                    <li
                      key={learningIndex}
                      className="flex items-start gap-3 rounded-lg border border-cyan/15 bg-cyan/5 px-3 py-2.5 text-[13px] leading-6 text-foreground/85"
                    >
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan shadow-[0_0_6px_var(--cyan)]" />
                      <span>{learning}</span>
                    </li>
                  ))}
                </ul>
              </CaseBlock>
            )}

            <CaseBlock
              id="outcomes"
              number="07"
              title="Outcomes & status"
              icon={<Check className="size-4" />}
              tone="emerald"
              stamp="Result"
            >
              {project.outcome && (
                <div className="rounded-xl border border-emerald-500/25 bg-gradient-to-br from-emerald-500/10 to-transparent p-5">
                  <div className="flex items-center gap-2">
                    <Trophy className="size-4 text-emerald-400" />
                    <p className="font-mono text-[10px] uppercase tracking-[.18em] text-emerald-400/90">
                      Final outcome
                    </p>
                  </div>
                  <p className="mt-3 text-[15px] leading-8 text-foreground/90">{project.outcome}</p>
                </div>
              )}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {project.highlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="rounded-full border border-gold/30 bg-gold/5 px-2.5 py-1 text-[10px] text-gold/90"
                  >
                    ✦ {highlight}
                  </span>
                ))}
                {project.status && (
                  <span className="case-stamp rounded px-2 py-1 font-mono text-[9px]">
                    {project.status}
                  </span>
                )}
              </div>
            </CaseBlock>

            {project.architecture && architectureLayers.length > 0 && (
              <CaseBlock
                id="architecture"
                number="08"
                title="Technical architecture"
                icon={<Database className="size-4" />}
                tone="purple"
                stamp="System"
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  {architectureLayers.map((layer) => (
                    <div
                      key={layer.label}
                      className="glass-panel relative overflow-hidden rounded-xl p-4"
                    >
                      <span
                        aria-hidden
                        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple/70 to-transparent"
                      />
                      <div className="flex items-center gap-2 text-purple">
                        {layer.icon}
                        <p className="font-mono text-[9px] uppercase tracking-[.18em] text-muted-foreground/60">
                          {layer.label}
                        </p>
                      </div>
                      <p className="mt-3 text-[13px] leading-6 text-foreground/90">{layer.value}</p>
                    </div>
                  ))}
                </div>
              </CaseBlock>
            )}

            {/* Actions + next case */}
            <div className="space-y-8 pt-4">
              <div className="glass-panel flex flex-wrap gap-3 rounded-2xl p-5">
                <Button asChild>
                  <a
                    href={hasRealLink(project.demo) ? project.demo : "#concept"}
                    target={hasRealLink(project.demo) ? "_blank" : undefined}
                    rel="noreferrer"
                  >
                    <Play className="size-4" />
                    {hasRealLink(project.demo) ? "Live demo" : "Aperçu du projet"}
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a
                    href={hasRealLink(project.github) ? project.github : profile.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Github className="size-4" /> GitHub
                  </a>
                </Button>
                <Button variant="outline" onClick={askAboutProject}>
                  <Sparkles className="size-4" /> Ask Nova
                </Button>
              </div>

              {next && (
                <Link
                  to="/projects/$id"
                  params={{ id: next.id }}
                  className="group relative block overflow-hidden rounded-2xl border border-border/60 transition-all hover:border-primary-bright hover:shadow-glow"
                >
                  <img
                    src={next.image}
                    alt=""
                    aria-hidden
                    loading="lazy"
                    className="absolute inset-0 size-full object-cover opacity-25 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-2 -top-10 select-none font-display text-[8rem] font-bold leading-none text-foreground/[0.05]"
                  >
                    {String(nextIndex + 1).padStart(2, "0")}
                  </span>
                  <div className="relative flex items-center justify-between gap-4 p-6 sm:p-8">
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[.22em] text-primary-bright/80">
                        Next case file · {String(nextIndex + 1).padStart(2, "0")} /{" "}
                        {String(projects.length).padStart(2, "0")}
                      </p>
                      <p className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                        {next.title}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground/70">{next.description}</p>
                    </div>
                    <span className="grid size-12 shrink-0 place-items-center rounded-full border border-primary/50 bg-primary/10 text-primary-bright transition-all group-hover:border-primary-bright group-hover:bg-primary/20">
                      <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/40 pt-6 text-[10px] uppercase tracking-[.15em] text-muted-foreground/40">
                <span>{profile.caseNumber} · Case study</span>
                <Link
                  to="/"
                  hash="projects"
                  className="inline-flex items-center gap-1.5 hover:text-foreground"
                >
                  <ArrowLeft className="size-3" /> Tous les projets
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AIAssistant
        open={assistantOpen}
        onOpenChange={setAssistantOpen}
        initialPrompt={assistantPrompt}
        onPromptConsumed={() => setAssistantPrompt(null)}
      />
    </main>
  );
}
