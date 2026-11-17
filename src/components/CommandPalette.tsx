import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Bot, Download, Mail, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { profile } from "@/data/portfolio";

type Command = { id: string; label: string; hint: string; icon: ReactNode; action: () => void };

export function CommandPalette({
  open,
  onOpenChange,
  onAskAssistant,
  sections,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAskAssistant: () => void;
  sections: { id: string; label: string }[];
}) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo<Command[]>(
    () => [
      ...sections.map((section) => ({
        id: section.id,
        label: section.label,
        hint: `Jump to #${section.id}`,
        icon: <ArrowRight className="size-4" />,
        action: () => document.getElementById(section.id)?.scrollIntoView({ behavior: "smooth" }),
      })),
      {
        id: "ask-nova",
        label: "Ask Nova · AI assistant",
        hint: "RAG · voice · 3 languages",
        icon: <Bot className="size-4" />,
        action: onAskAssistant,
      },
      {
        id: "cv",
        label: "Download CV",
        hint: "PDF",
        icon: <Download className="size-4" />,
        action: () => {
          window.open(profile.cv, "_blank", "noreferrer");
        },
      },
      {
        id: "email",
        label: "Send an email",
        hint: profile.email,
        icon: <Mail className="size-4" />,
        action: () => {
          window.location.href = `mailto:${profile.email}`;
        },
      },
    ],
    [onAskAssistant, sections],
  );

  const results = useMemo(
    () =>
      commands.filter((command) =>
        `${command.label} ${command.hint}`.toLowerCase().includes(query.toLowerCase()),
      ),
    [commands, query],
  );

  useEffect(() => {
    if (!open) {
      setQuery("");
      setSelected(0);
      return;
    }
    const timer = setTimeout(() => inputRef.current?.focus(), 60);
    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => setSelected(0), [query]);

  const run = (command: Command) => {
    onOpenChange(false);
    command.action();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center bg-background/80 px-4 pt-[12vh] backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onOpenChange(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="glass-panel w-full max-w-lg overflow-hidden rounded-2xl border-primary/40 shadow-neon"
          >
            <div className="flex items-center gap-3 border-b border-border px-4">
              <Search className="size-4 text-primary-bright" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown") {
                    event.preventDefault();
                    setSelected((value) => Math.min(value + 1, results.length - 1));
                  } else if (event.key === "ArrowUp") {
                    event.preventDefault();
                    setSelected((value) => Math.max(value - 1, 0));
                  } else if (event.key === "Enter" && results[selected]) {
                    run(results[selected]!);
                  } else if (event.key === "Escape") {
                    onOpenChange(false);
                  }
                }}
                placeholder="Search sections, actions…"
                aria-label="Search commands"
                className="h-14 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
              <button
                onClick={() => onOpenChange(false)}
                aria-label="Close command palette"
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="max-h-[50vh] overflow-y-auto p-2">
              {results.length === 0 && (
                <p className="px-3 py-6 text-center text-xs text-muted-foreground">
                  No result for “{query}”
                </p>
              )}
              {results.map((command, index) => (
                <button
                  key={command.id}
                  onMouseEnter={() => setSelected(index)}
                  onClick={() => run(command)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${index === selected ? "bg-primary/15 text-foreground" : "text-muted-foreground hover:bg-accent"}`}
                >
                  <span className={index === selected ? "text-primary-bright" : ""}>
                    {command.icon}
                  </span>
                  <span className="flex-1 font-semibold">{command.label}</span>
                  <span className="text-[10px] text-muted-foreground">{command.hint}</span>
                </button>
              ))}
            </div>
            <div className="border-t border-border px-4 py-2 text-[10px] text-muted-foreground">
              ↑ ↓ navigate · ↵ select · esc close
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
