import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { toast } from "sonner";
import { signals } from "@/data/portfolio";

const STORAGE_KEY = "gb-signals-found";

export function useSignalHunt() {
  const [found, setFound] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setFound(parsed.filter((item): item is string => typeof item === "string"));
        }
      }
    } catch {
      // Ignore unavailable session storage (private browsing, SSR, etc.).
    }
  }, []);

  const collect = (id: string) => {
    if (found.includes(id)) return;
    const next = [...found, id];
    setFound(next);
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Non-critical: the hunt still works for this session in memory.
    }
    const fact = signals.find((signal) => signal.id === id)?.fact;
    if (fact) toast(fact, { icon: <Sparkles className="size-4 text-gold" /> });
    if (next.length === signals.length) {
      toast.success("Signal hunt complete · Nova has unlocked the full briefing 🤖");
    }
  };

  return { found, collect, count: found.length, total: signals.length };
}
