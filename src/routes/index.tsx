import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  ArrowRight, Award, BookOpen, Bot, BrainCircuit, BriefcaseBusiness, Code2,
  Database, Download, ExternalLink, Github, GraduationCap, Heart, Linkedin,
  Mail, Menu, Music2, Pause, Play, Rocket, Send, Sparkles, Volume2, X,
} from "lucide-react";
import {
  SiDjango, SiDotnet, SiFastapi, SiLaravel, SiMongodb, SiMysql, SiNestjs,
  SiPostgresql, SiPython, SiReact, SiSpringboot,
} from "react-icons/si";
import { Button } from "@/components/ui/button";
import portraitAsset from "@/assets/ghada-portrait.webp.asset.json";
import smartStudy from "@/assets/project-smartstudy.webp";
import medical from "@/assets/project-medical.webp";
import commerce from "@/assets/project-commerce.webp";
import agent from "@/assets/project-agent.webp";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Ghada Bannouri | Software Engineering Portfolio" },
    { name: "description", content: "Portfolio de Ghada Bannouri : projets web, IA, cloud et fintech, compétences techniques et certificats." },
    { property: "og:title", content: "Ghada Bannouri | Software Engineering Portfolio" },
    { property: "og:description", content: "Building intelligent, scalable and modern web applications." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ]}), component: Portfolio,
});

const navItems = ["Home", "About", "Skills", "Projects", "Certificates", "Demo", "Contact"];
const skillIcons: Record<string, React.ReactNode> = {
  "Spring Boot": <SiSpringboot />, NestJS: <SiNestjs />, "React JS": <SiReact />, Django: <SiDjango />,
  Laravel: <SiLaravel />, MongoDB: <SiMongodb />, MySQL: <SiMysql />, PostgreSQL: <SiPostgresql />,
  Python: <SiPython />, ".NET": <SiDotnet />, FastAPI: <SiFastapi />, OpenAI: <Sparkles />,
  LLM: <BrainCircuit />, RAG: <Database />, "Tool Calling": <Bot />,
};
const skills = Object.keys(skillIcons);
const projects = [
  { title: "SmartStudy AI", category: "AI/ML", desc: "AI-powered learning platform with personalized study plans and RAG document Q&A.", tags: ["Next.js", "Spring Boot", "PostgreSQL"], image: smartStudy, demo: "{{demo_link_1}}", github: "{{github_link_1}}" },
  { title: "Medical Image Classifier", category: "AI/ML", desc: "Deep-learning CNN that identifies patterns of disease in medical imagery.", tags: ["Python", "TensorFlow", "Flask"], image: medical, demo: "{{demo_link_2}}", github: "{{github_link_2}}" },
  { title: "E-commerce Platform", category: "Full Stack", desc: "Modern storefront with integrated payments and real-time inventory management.", tags: ["Spring Boot", "React", "MySQL"], image: commerce, demo: "{{demo_link_3}}", github: "{{github_link_3}}" },
  { title: "AI Agent Assistant", category: "AI/ML", desc: "Multi-agent LLM system using RAG and tool calling for intelligent automation.", tags: ["LangChain", "OpenAI", "NestJS"], image: agent, demo: "{{demo_link_4}}", github: "{{github_link_4}}" },
];
const certificates = [
  { mark: "AI", title: "AI & Machine Learning", issuer: "Coursera", date: "2026", link: "{{certificate_link_1}}" },
  { mark: "AZ", title: "Microsoft Azure Fundamentals", issuer: "Microsoft", date: "2025", link: "{{certificate_link_2}}" },
  { mark: "AWS", title: "Cloud Practitioner", issuer: "Amazon Web Services", date: "2025", link: "{{certificate_link_3}}" },
  { mark: "WEB", title: "Full-Stack Web Development", issuer: "Udemy", date: "2024", link: "{{certificate_link_4}}" },
];

const reveal = { initial: { opacity: 0, y: 34 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-80px" }, transition: { duration: .65 } };

function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [videoOpen, setVideoOpen] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [volume, setVolume] = useState(45);
  const playerRef = useRef<HTMLIFrameElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const sections = navItems.map((n) => document.getElementById(n.toLowerCase())).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) setActive(entry.target.id);
    }), { rootMargin: "-25% 0px -65%" });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const playerCommand = (func: string, args: number[] = []) => playerRef.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args }), "*");
  const toggleMusic = () => {
    if (musicPlaying) playerCommand("pauseVideo"); else playerCommand("playVideo");
    setMusicPlaying((value) => !value);
  };
  const changeVolume = (next: number) => { setVolume(next); playerCommand("setVolume", [next]); };

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="animate-blob absolute -left-40 top-24 size-[34rem] rounded-full bg-secondary/20 blur-[120px]" />
        <div className="animate-blob absolute -right-32 top-[28rem] size-[32rem] rounded-full bg-primary/15 blur-[120px] [animation-delay:-8s]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,color-mix(in_oklab,var(--foreground)_12%,transparent)_1px,transparent_1px)] bg-[size:44px_44px] opacity-20" />
      </div>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/75 backdrop-blur-xl">
        <nav className="mx-auto grid h-16 max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 lg:px-8" aria-label="Primary navigation">
          <a href="#home" className="flex min-w-0 items-center gap-2 font-display text-base font-bold"><span className="grid size-9 shrink-0 place-items-center rounded-full border border-primary/60 bg-accent text-primary-bright"><Code2 className="size-5" /></span><span className="truncate">Ghada <span className="text-primary-bright">Bannouri</span></span></a>
          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} className={`relative px-3 py-5 text-xs font-semibold transition-colors ${active === item.toLowerCase() ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>{item}{active === item.toLowerCase() && <motion.span layoutId="nav-indicator" className="absolute inset-x-3 bottom-2 h-0.5 rounded-full bg-primary" />}</a>)}
            <Button asChild size="sm" className="ml-3"><a href="/ghada-bannouri-cv.pdf" download><Download className="size-4" /> Download CV</a></Button>
          </div>
          <Button variant="icon" size="icon" className="lg:hidden" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu /></Button>
        </nav>
      </header>

      <AnimatePresence>{menuOpen && <motion.div className="fixed inset-0 z-[70] bg-background/75 backdrop-blur-sm lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMenuOpen(false)}><motion.nav className="glass-panel absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col p-6" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} onClick={(e) => e.stopPropagation()}><Button variant="icon" size="icon" className="ml-auto" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X /></Button><div className="mt-10 flex flex-col">{navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="border-b border-border py-4 font-display text-xl font-semibold">{item}</a>)}</div><Button asChild className="mt-auto"><a href="/ghada-bannouri-cv.pdf" download><Download className="size-4" /> Download CV</a></Button></motion.nav></motion.div>}</AnimatePresence>

      <section id="home" className="relative z-10 mx-auto grid min-h-[94vh] max-w-7xl items-center gap-8 px-5 pb-12 pt-28 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
        <div>
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="glass-panel mb-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-muted-foreground"><Rocket className="size-4 text-primary-bright" /> Hello, I&apos;m <span aria-hidden>👋</span></motion.div>
          <h1 className="font-display text-5xl font-bold leading-[.95] sm:text-7xl lg:text-[5.5rem]">Ghada <span className="text-gradient animate-shine">Bannouri</span></h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .4 }} className="text-gradient animate-shine mt-4 font-display text-2xl font-semibold sm:text-4xl">Software Engineering Student</motion.p>
          <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-sm font-medium uppercase tracking-[.12em] text-muted-foreground">
            {["Building intelligent", "Scalable", "Modern web applications"].map((word, i) => <motion.span key={word} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .65 + i * .15 }}>{i > 0 && <span className="mr-3 text-primary">•</span>}{word}</motion.span>)}
          </div>
          <div className="mt-7 grid max-w-2xl grid-cols-2 gap-2 sm:grid-cols-4">{["Web Development", "AI & Machine Learning", "LLM & RAG", "Tool Calling"].map((label, i) => <div key={label} className="glass-panel animate-float flex min-h-16 items-center gap-2 rounded-lg px-3 text-[11px] font-semibold" style={{ animationDelay: `${-i * .7}s` }}><span className="text-primary-bright">{i === 0 ? <Code2 /> : i === 1 ? <BrainCircuit /> : i === 2 ? <Database /> : <Bot />}</span>{label}</div>)}</div>
          <div className="mt-8 flex flex-wrap gap-3"><Button asChild size="lg"><a href="#projects"><Rocket className="size-4" /> View My Projects <ArrowRight className="size-4" /></a></Button><Button asChild size="lg" variant="outline"><a href="#contact"><Mail className="size-4" /> Contact Me</a></Button></div>
        </div>
        <motion.div initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8 }} className="relative mx-auto w-full max-w-[35rem] self-end">
          <div className="absolute inset-[12%] rounded-full bg-primary/35 blur-[80px]" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[35%_35%_10%_10%] border border-primary/50 bg-surface-strong shadow-neon"><img src={portraitAsset.url} alt="Ghada Bannouri, étudiante en génie logiciel" className="h-full w-full object-cover object-[63%_center]" width="805" height="705" /></div>
          <div className="font-hand absolute -left-3 top-10 rotate-[-8deg] text-3xl text-primary-bright sm:-left-12">Dream.<br/>Code.<br/>Build ♡</div>
          {[Code2, Heart, Sparkles].map((Icon, i) => <motion.div key={i} animate={reduceMotion ? {} : { y: [0, -12, 0] }} transition={{ duration: 3 + i, repeat: Infinity }} className={`glass-panel absolute grid size-11 place-items-center rounded-xl text-primary-bright ${i === 0 ? "right-0 top-12" : i === 1 ? "-right-3 top-32" : "left-2 top-1/3"}`}><Icon className="size-5" /></motion.div>)}
        </motion.div>
      </section>

      <Section id="skills" icon={<BrainCircuit />} title="My Skills" eyebrow="Technologies I work with">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">{skills.map((skill, i) => <motion.div key={skill} {...reveal} transition={{ delay: i * .035 }} whileHover={{ y: -5 }} className="glass-panel group flex min-h-24 flex-col items-center justify-center gap-3 rounded-lg p-3 text-center text-xs font-semibold hover:border-primary hover:shadow-neon"><span className="text-3xl text-primary-bright transition-transform group-hover:scale-110 group-hover:-rotate-6">{skillIcons[skill]}</span>{skill}</motion.div>)}</div>
        <p className="font-hand mt-8 text-right text-3xl text-primary-bright">Code. Innovate. Impact ♡</p>
      </Section>

      <Section id="projects" icon={<Code2 />} title="Top Projects" eyebrow="Selected work built with passion">
        <div className="mb-7 flex flex-wrap gap-2">{["All", "Web Apps", "AI/ML", "Full Stack"].map((item) => <Button key={item} size="sm" variant={filter === item ? "primary" : "outline"} onClick={() => setFilter(item)}>{item}</Button>)}</div>
        <motion.div layout className="grid gap-5 md:grid-cols-2">{projects.filter((project) => filter === "All" || (filter === "Web Apps" ? project.title.includes("commerce") : project.category === filter)).map((project) => <ProjectCard key={project.title} project={project} />)}</motion.div>
      </Section>

      <Section id="certificates" icon={<Award />} title="Certificates & Achievements" eyebrow="Continuous learning, continuous growth">
        <div className="-mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">{certificates.map((cert, i) => <motion.article key={cert.title} {...reveal} transition={{ delay: i * .08 }} whileHover={{ y: -6, scale: 1.01 }} className="glass-panel min-w-[78vw] snap-center rounded-lg p-5 hover:border-gold md:min-w-0"><div className="mb-8 flex items-start justify-between"><span className="grid size-14 place-items-center rounded-lg border border-gold/50 bg-gold/10 font-display text-sm font-bold text-gold">{cert.mark}</span><Award className="text-gold" /></div><h3 className="font-display text-lg font-bold">{cert.title}</h3><p className="mt-2 text-sm text-muted-foreground">{cert.issuer} · {cert.date}</p><Button asChild variant="outline" size="sm" className="mt-5"><a href="#contact" data-placeholder={cert.link}>View Certificate <ExternalLink className="size-3.5" /></a></Button></motion.article>)}</div>
      </Section>

      <Section id="demo" icon={<Play />} title="Watch My Demo" eyebrow="See my projects in action">
        <div className="glass-panel grid overflow-hidden rounded-lg md:grid-cols-[1.05fr_.95fr]">
          <button onClick={() => setVideoOpen(true)} className="group relative aspect-video overflow-hidden text-left" aria-label="Play portfolio demo"><img src={smartStudy} alt="Aperçu de la démonstration SmartStudy AI" loading="lazy" width="1024" height="640" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"/><span className="absolute inset-0 bg-background/25"/><span className="animate-pulse-ring absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-primary-foreground"><Play className="ml-1 fill-current" /></span><span className="absolute bottom-3 right-3 rounded-full bg-background/80 px-3 py-1 text-xs">03:45</span></button>
          <div className="flex flex-col justify-center p-6 md:p-10"><h3 className="font-display text-3xl font-bold">From idea to impact.</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">A short look at how I design intelligent applications, connect robust services and transform a concept into a polished experience.</p><div className="mt-6 flex flex-wrap gap-3"><Button onClick={() => setVideoOpen(true)}><Play className="size-4" /> Watch Demo</Button><Button asChild variant="outline"><a href="https://github.com/ghadabannourii" target="_blank" rel="noreferrer"><Github className="size-4" /> View on GitHub</a></Button></div><p className="font-hand mt-7 text-right text-3xl text-primary-bright">From idea to impact ♡</p></div>
        </div>
      </Section>

      <Section id="about" icon={<Heart />} title="About Me" eyebrow="Curious mind, builder at heart">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr]">
          <div><p className="max-w-3xl text-base leading-8 text-muted-foreground">I&apos;m Ghada, a fourth-year Software Engineering student currently interning at <strong className="text-foreground">Excellia Solutions</strong> in Cloud & Fintech. I build innovative web applications and intelligent systems, turning ambitious ideas into useful solutions with Spring Boot, NestJS, React, Django, Laravel and AI.</p><div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">{[[BrainCircuit,"Problem Solver"],[Rocket,"Fast Learner"],[Heart,"Team Player"],[Sparkles,"Dream Big"]].map(([Icon,label], i) => { const I = Icon as typeof BrainCircuit; return <motion.div key={String(label)} {...reveal} transition={{ delay: i*.08 }} className="glass-panel flex flex-col items-center gap-2 rounded-lg p-4 text-center text-xs font-semibold"><I className="text-primary-bright" />{String(label)}</motion.div>})}</div></div>
          <div className="relative space-y-7 border-l border-primary/40 pl-7 before:absolute before:-left-1 before:top-0 before:h-2 before:w-2 before:rounded-full before:bg-primary"><Timeline icon={<GraduationCap />} title="Education" primary="Computer Science Engineering" secondary="In progress · 2023—Present"/><Timeline icon={<BriefcaseBusiness />} title="Experience" primary="Cloud & Fintech Internship" secondary="Excellia Solutions · Present"/><Timeline icon={<BookOpen />} title="Personal Projects" primary="Web & AI products" secondary="Continuous learning & open source"/></div>
        </div>
      </Section>

      <section id="contact" className="relative z-10 mx-auto max-w-7xl px-5 pb-10 pt-10 lg:px-8"><motion.div {...reveal} className="glass-panel grid items-center gap-7 rounded-lg p-6 md:grid-cols-[1fr_auto_auto] md:p-9"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-primary-bright">Have a project in mind?</p><h2 className="mt-2 font-display text-3xl font-bold">Let&apos;s Work Together</h2><p className="mt-2 text-sm text-muted-foreground">A question, an opportunity or just hello — I&apos;d love to hear from you.</p></div><Button asChild size="lg"><a href="mailto:ghadabannouri.221@gmail.com"><Send className="size-4" /> Send Message</a></Button><div className="flex gap-2"><Social href="https://github.com/ghadabannourii" label="GitHub"><Github /></Social><Social href="https://www.linkedin.com" label="LinkedIn"><Linkedin /></Social><Social href="mailto:ghadabannouri.221@gmail.com" label="Email"><Mail /></Social></div></motion.div><div className="mt-7 flex flex-col justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row"><span>© 2026 Ghada Bannouri · Software Engineering Student</span><span>Code · Learn · Build · Grow ♡</span></div></section>

      <div className="group fixed bottom-5 right-5 z-[60] flex items-center gap-2"><div className="glass-panel pointer-events-none w-0 overflow-hidden rounded-full opacity-0 transition-all duration-300 group-hover:pointer-events-auto group-hover:w-28 group-hover:px-3 group-hover:opacity-100"><input aria-label="Music volume" type="range" min="0" max="100" value={volume} onChange={(e) => changeVolume(Number(e.target.value))} className="w-20 accent-primary" /></div><Button variant="icon" size="icon" onClick={toggleMusic} aria-label={musicPlaying ? "Pause background music" : "Play background music"} className="animate-pulse-ring size-14">{musicPlaying ? <><Music2 /><span className="flex h-4 items-end gap-0.5">{[0,1,2].map((bar) => <i key={bar} className="animate-equalize w-0.5 bg-primary-bright" style={{ animationDelay: `${bar*.15}s` }} />)}</span></> : <Play className="fill-current" />}</Button></div>
      <iframe ref={playerRef} title="Background music" aria-hidden className="pointer-events-none fixed -left-[9999px] size-px opacity-0" src="https://www.youtube.com/embed/xAR6N9N8e6U?enablejsapi=1&autoplay=0&loop=1&playlist=xAR6N9N8e6U&playsinline=1" allow="autoplay" />

      <AnimatePresence>{videoOpen && <motion.div className="fixed inset-0 z-[80] grid place-items-center bg-background/90 p-4 backdrop-blur-lg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setVideoOpen(false)}><motion.div initial={{ scale: .92 }} animate={{ scale: 1 }} exit={{ scale: .92 }} className="relative aspect-video w-full max-w-5xl overflow-hidden rounded-lg border border-border-strong bg-card shadow-neon" onClick={(e) => e.stopPropagation()}><Button variant="icon" size="icon" className="absolute right-3 top-3 z-10" onClick={() => setVideoOpen(false)} aria-label="Close video"><X /></Button><iframe className="h-full w-full" src="https://www.youtube.com/embed/xAR6N9N8e6U?autoplay=1" title="Portfolio demo" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen /></motion.div></motion.div>}</AnimatePresence>
    </main>
  );
}

function Section({ id, icon, title, eyebrow, children }: { id: string; icon: React.ReactNode; title: string; eyebrow: string; children: React.ReactNode }) {
  return <section id={id} className="relative z-10 scroll-mt-20 py-16 md:py-20"><div className="mx-auto max-w-7xl px-5 lg:px-8"><motion.div {...reveal} className="mb-8 flex items-start gap-4"><span className="grid size-11 shrink-0 place-items-center rounded-lg border border-primary/50 bg-accent text-primary-bright">{icon}</span><div><h2 className="font-display text-3xl font-bold sm:text-4xl">{title}</h2><p className="mt-1 text-sm text-muted-foreground">{eyebrow}</p></div></motion.div>{children}</div></section>;
}

function ProjectCard({ project }: { project: typeof projects[number] }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const move = (event: MouseEvent<HTMLElement>) => { const box = event.currentTarget.getBoundingClientRect(); setTilt({ x: ((event.clientY-box.top)/box.height-.5)*-4, y: ((event.clientX-box.left)/box.width-.5)*4 }); };
  return <motion.article layout {...reveal} onMouseMove={move} onMouseLeave={() => setTilt({x:0,y:0})} animate={{ rotateX: tilt.x, rotateY: tilt.y }} className="glass-panel group overflow-hidden rounded-lg [transform-style:preserve-3d] hover:border-primary hover:shadow-neon"><div className="relative aspect-[16/9] overflow-hidden"><img src={project.image} alt={`Aperçu du projet ${project.title}`} loading="lazy" width="1024" height="640" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"/><span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-[10px] font-bold text-primary-foreground">{project.category}</span><ExternalLink className="absolute right-4 top-4 opacity-0 transition-opacity group-hover:opacity-100" /></div><div className="p-5"><h3 className="font-display text-xl font-bold">{project.title}</h3><p className="mt-2 min-h-12 text-sm leading-6 text-muted-foreground">{project.desc}</p><div className="mt-4 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="rounded-full border border-border bg-accent/60 px-2.5 py-1 text-[10px] font-semibold">{tag}</span>)}</div><div className="mt-5 grid grid-cols-2 gap-2"><Button asChild size="sm"><a href="#demo" data-placeholder={project.demo}><Play className="size-3.5" /> Live Demo</a></Button><Button asChild variant="outline" size="sm"><a href="https://github.com/ghadabannourii" target="_blank" rel="noreferrer" data-placeholder={project.github}><Github className="size-3.5" /> View on GitHub</a></Button></div></div></motion.article>;
}

function Timeline({ icon, title, primary, secondary }: { icon: React.ReactNode; title: string; primary: string; secondary: string }) { return <motion.div {...reveal}><div className="flex items-center gap-2 text-primary-bright">{icon}<h3 className="font-display font-bold text-foreground">{title}</h3></div><p className="mt-2 text-sm font-semibold">{primary}</p><p className="mt-1 text-xs text-muted-foreground">{secondary}</p></motion.div>; }
function Social({ href, label, children }: { href: string; label: string; children: React.ReactNode }) { return <Button asChild variant="icon" size="icon"><a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={label} title={label}>{children}</a></Button>; }