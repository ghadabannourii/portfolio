import { ArrowDown } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

const softReveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-70px" },
  transition: { duration: 0.6 },
};

/** Cinematic animated backdrop: aurora blobs, grain and subtle scanlines. */
export function AuroraBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="aurora aurora-one" />
      <div className="aurora aurora-two" />
      <div className="aurora aurora-three" />
      <div className="aurora aurora-four" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,color-mix(in_oklab,var(--foreground)_13%,transparent)_1px,transparent_1px)] bg-[size:44px_44px] opacity-[0.14]" />
      <div className="noise-overlay" />
      <div className="scanlines" />
      <div className="absolute inset-x-0 top-16 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
    </div>
  );
}

/** Infinite tech ticker with faded edges. */
export function Marquee({ items }: { items: string[] }) {
  const loop = [...items, ...items];
  return (
    <div
      aria-hidden
      className="relative overflow-hidden border-y border-border/60 bg-accent/20 py-3.5"
    >
      <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap">
        {loop.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-8 text-[10px] font-bold uppercase tracking-[.24em] text-muted-foreground/70"
          >
            {item}
            <span className="size-1.5 rotate-45 bg-primary-bright/70" />
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
    </div>
  );
}

/** Editorial band between sections — clean horizontal rule with label. */
export function ChapterDivider({
  title,
  note,
  stamp,
  number,
}: {
  title: string;
  note?: string;
  stamp?: string;
  /** @deprecated number is no longer rendered; kept for backward compat */
  number?: string;
}) {
  return (
    <div aria-hidden className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5 }}
        className="relative flex items-center gap-4 overflow-hidden py-6"
      >
        {/* Left line */}
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-border-strong/70" />

        {/* Centre pill */}
        <span className="flex shrink-0 items-center gap-2.5 rounded-full border border-gold/25 bg-background/80 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[.18em] text-gold backdrop-blur-sm">
          <span className="size-1.5 animate-pulse rounded-full bg-gold/80" />
          {title}
          {note && (
            <span className="hidden font-normal normal-case tracking-normal text-muted-foreground/70 sm:inline">
              · {note}
            </span>
          )}
        </span>

        {/* Right line */}
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-border-strong/70" />

        {/* Stamp */}
        {stamp && (
          <span className="chapter-stamp hidden font-mono text-[9px] font-bold uppercase tracking-[.3em] text-gold/70 md:block">
            {stamp}
          </span>
        )}
      </motion.div>
    </div>
  );
}

/** Word-by-word blur/slide reveal for editorial headings. */
export function RevealText({ text, className = "" }: { text: string; className?: string }) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  return (
    <motion.span
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
    >
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          className="inline-block"
          variants={
            reduce
              ? { hidden: {}, show: {} }
              : {
                  hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
                  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.5 } },
                }
          }
        >
          {word}
          {index < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </motion.span>
  );
}

/** Buttons that gently follow the pointer. */
export function Magnetic({
  children,
  strength = 0.22,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });
  const reduce = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      style={{ x: springX, y: springY }}
      onMouseMove={(event) => {
        if (reduce) return;
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        x.set((event.clientX - rect.left - rect.width / 2) * strength);
        y.set((event.clientY - rect.top - rect.height / 2) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/** Soft cursor halo — only on precise pointers, disabled for reduced motion. */
export function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const springX = useSpring(x, { stiffness: 160, damping: 24, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 160, damping: 24, mass: 0.35 });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    const move = (event: PointerEvent) => {
      x.set(event.clientX - 144);
      y.set(event.clientY - 144);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, x, y]);

  if (!enabled) return null;
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[1] size-72 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--primary)_20%,transparent),transparent_65%)] blur-xl"
      style={{ x: springX, y: springY }}
    />
  );
}

/** Terminal-style character reveal. */
export function Typewriter({ text, className = "" }: { text: string; className?: string }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(reduce ? text : "");

  useEffect(() => {
    if (reduce) return;
    let index = 0;
    const id = window.setInterval(() => {
      index += 2;
      setShown(text.slice(0, index));
      if (index >= text.length) window.clearInterval(id);
    }, 16);
    return () => window.clearInterval(id);
  }, [text, reduce]);

  return (
    <span className={className}>
      {shown}
      <span className="animate-pulse text-primary-bright">▍</span>
    </span>
  );
}

/** Count-up statistic triggered when it enters the viewport. */
export function Counter({
  to,
  label,
  suffix = "",
}: {
  to: number;
  label: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (reduce) {
      setValue(to);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / 1100, 1);
          setValue(Math.round(to * (1 - Math.pow(1 - progress, 3))));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [to, reduce]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-2xl font-bold text-foreground">
        <span className="text-gradient">{String(value).padStart(2, "0")}</span>
        {suffix}
      </div>
      <div className="mt-1 text-[9px] font-bold uppercase tracking-[.15em] text-muted-foreground">
        {label}
      </div>
    </div>
  );
}

/** Radial light that follows the pointer inside a card. */
export function ShineOverlay() {
  return (
    <span
      aria-hidden
      className="card-shine pointer-events-none absolute inset-0 z-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
    />
  );
}

/** Rotating dashed ring around the hero portrait. */
export function OrbitRing({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute rounded-full border border-dashed border-primary/25 ${className}`}
    >
      <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-primary-bright shadow-neon" />
    </div>
  );
}

/** Compact in-flow link to the next chapter — never overlaps the portrait. */
export function ScrollCue({ className = "" }: { className?: string }) {
  return (
    <a
      href="#about"
      className={`group inline-flex w-fit items-center gap-2 rounded-full border border-border/70 bg-background/50 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.2em] text-muted-foreground backdrop-blur-sm transition-colors hover:border-primary hover:text-primary-bright ${className}`}
    >
      Follow the clues
      <span className="grid size-5 place-items-center rounded-full border border-primary/40">
        <ArrowDown className="size-3 text-primary-bright transition-transform group-hover:translate-y-0.5" />
      </span>
    </a>
  );
}
