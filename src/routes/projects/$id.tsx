import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useState, type ReactNode } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Check,
  Code2,
  Database,
  Github,
  Layers,
  Lightbulb,
  Play,
  Sparkles,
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

const toneClasses: Record<Tone, string> = {
  primary: "border-primary/40 bg-primary/10 text-primary-bright",
  rose: "border-rose-500/30 bg-rose-500/10 text-rose-400",
  emerald: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  cyan: "border-cyan/30 bg-cyan/10 text-cyan",
  purple: "border-purple/30 bg-purple/10 text-purple",
  gold: "border-gold/30 bg-gold/10 text-gold",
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
  children,
}: {
  id: string;
  number: string;
  title: string;
  icon: ReactNode;
  tone?: Tone;
  children: ReactNode;
}) {
  return (
    <motion.section id={id} {...reveal} className="scroll-mt-24 space-y-4">
      <div className="flex items-center gap-3">
        <span className="font-mono text-[11px] text-muted-foreground/50">{number}</span>
        <span
          className={`grid size-8 shrink-0 place-items-center rounded-lg border ${toneClasses[tone]}`}
        >
          {icon}
        </span>
        <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">{title}</h2>
        <span className="h-px flex-1 bg-gradient-to-r from-border/70 to-transparent" />
      </div>
      <div className="pl-11 text-[15px] leading-8 text-muted-foreground/90">{children}</div>
    </motion.section>
  );
}

function ProjectHeader({ onAsk }: { onAsk: () => void }) {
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
        <div className="flex items-center gap-2">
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

  if (!project) return <ProjectNotFound />;

  const index = projects.findIndex((item) => item.id === project.id);
  const next = projects[(index + 1) % projects.length];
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

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <AuroraBackground />
      <CursorGlow />
      <ProjectHeader onAsk={askAboutProject} />

      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-24 pt-28 lg:px-8">
        {/* Hero */}
        <section>
          <div className="flex flex-wrap items-center gap-3">
            <span className="kicker-rule" />
            <p className="font-mono text-[10px] uppercase tracking-[.24em] text-gold/80">
              Case file · {project.category} · {project.year}
            </p>
            <span className="case-stamp rounded px-2 py-0.5 font-mono text-[9px]">
              GB-{String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.03] tracking-tight sm:text-6xl lg:text-7xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-3xl font-editorial text-2xl leading-snug text-foreground/85 sm:text-3xl">
            {project.description}
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">{project.detail}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border/60 bg-accent/40 px-3 py-1 text-[10px] font-semibold"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>

        {/* Evidence preview */}
        <div className="glass-panel relative mt-10 overflow-hidden rounded-xl">
          <ShineOverlay />
          <div className="relative flex h-7 items-center gap-1.5 border-b border-border/50 bg-background/70 px-3">
            <span className="size-1.5 rounded-full bg-rose-400/70 shadow-[0_0_4px_rgb(251,113,133)]" />
            <span className="size-1.5 rounded-full bg-gold/70 shadow-[0_0_4px_var(--gold)]" />
            <span className="size-1.5 rounded-full bg-emerald-400/70 shadow-[0_0_4px_rgb(52,211,153)]" />
            <span className="ml-2 truncate font-mono text-[9px] uppercase tracking-wider text-muted-foreground/60">
              case://{project.id}
            </span>
          </div>
          <div className="relative aspect-[16/9] overflow-hidden bg-muted/30">
            <img
              src={project.image}
              alt={`Aperçu du projet ${project.title}`}
              loading="lazy"
              width="1024"
              height="640"
              className="size-full object-cover"
            />
            <span className="case-stamp absolute bottom-4 left-4 -rotate-6 rounded px-2.5 py-1 font-mono text-[10px] shadow-md">
              verified
            </span>
          </div>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)]">
          {/* Dossier index */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-5">
              <div className="glass-panel rounded-xl p-5">
                <p className="font-mono text-[9px] uppercase tracking-[.22em] text-gold/80">
                  Dossier index
                </p>
                <ol className="mt-4 space-y-3">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="group flex items-baseline gap-2.5 text-[11px] text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <span className="font-mono text-[9px] text-primary-bright/70">
                          {section.number}
                        </span>
                        <span>{section.label}</span>
                      </a>
                    </li>
                  ))}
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
                      className="rounded border border-border/50 bg-accent/40 px-1.5 py-0.5 font-mono text-[9px] text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {project.status && (
                  <span className="case-stamp mt-4 inline-block rounded px-2 py-1 font-mono text-[9px] leading-4">
                    {project.status}
                  </span>
                )}
              </div>
            </div>
          </aside>

          {/* Case study content */}
          <div className="space-y-12">
            <CaseBlock
              id="concept"
              number="01"
              title="The concept"
              icon={<BookOpen className="size-4" />}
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
              >
                <p>{project.solution}</p>
                <div className="mt-5 rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[.18em] text-emerald-400/80">
                    Problems solved
                  </p>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-[13px] leading-6 text-foreground/85"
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
              >
                <ol className="relative space-y-5 border-l border-border/60 pl-6">
                  {project.workflow.map((step, stepIndex) => (
                    <li key={step.title} className="relative">
                      <span className="absolute -left-[30px] top-0.5 grid size-5 place-items-center rounded-full border border-primary/40 bg-primary/10 font-mono text-[9px] text-primary-bright">
                        {String(stepIndex + 1).padStart(2, "0")}
                      </span>
                      <p className="font-display text-sm font-bold text-foreground/90">
                        {step.title}
                      </p>
                      <p className="mt-1 text-[13px] leading-7 text-muted-foreground/80">
                        {step.detail}
                      </p>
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
              >
                <ul className="space-y-3">
                  {project.learnings.map((learning, learningIndex) => (
                    <li key={learningIndex} className="flex items-start gap-3">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-cyan" />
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
            >
              {project.outcome && <p>{project.outcome}</p>}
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

            {project.architecture && (
              <CaseBlock
                id="architecture"
                number="08"
                title="Technical architecture"
                icon={<Database className="size-4" />}
                tone="purple"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    { label: "Frontend", value: project.architecture.frontend },
                    { label: "Backend", value: project.architecture.backend },
                    { label: "Database", value: project.architecture.database },
                    { label: "Infrastructure", value: project.architecture.infrastructure },
                  ]
                    .filter((item) => Boolean(item.value))
                    .map((item) => (
                      <div
                        key={item.label}
                        className="rounded-lg border border-border/50 bg-accent/25 p-4"
                      >
                        <p className="font-mono text-[9px] uppercase tracking-[.18em] text-muted-foreground/60">
                          {item.label}
                        </p>
                        <p className="mt-2 text-[13px] leading-6 text-foreground/90">
                          {item.value}
                        </p>
                      </div>
                    ))}
                </div>
              </CaseBlock>
            )}

            {/* Actions + next case */}
            <div className="space-y-8 border-t border-border/50 pt-8">
              <div className="flex flex-wrap gap-3">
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
                  className="glass-panel group flex items-center justify-between gap-4 rounded-xl p-6 transition-all hover:border-primary-bright hover:shadow-glow"
                >
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[.22em] text-muted-foreground/60">
                      Next case file ·{" "}
                      {String(((index + 1) % projects.length) + 1).padStart(2, "0")} /{" "}
                      {String(projects.length).padStart(2, "0")}
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold">{next.title}</p>
                  </div>
                  <ArrowUpRight className="size-6 shrink-0 text-primary-bright transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </Link>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 text-[10px] uppercase tracking-[.15em] text-muted-foreground/40">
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
