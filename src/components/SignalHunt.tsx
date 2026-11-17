import { Radio } from "lucide-react";
import { signals } from "@/data/portfolio";

export function SignalToken({
  id,
  found,
  onCollect,
  className = "",
}: {
  id: string;
  found: boolean;
  onCollect: (id: string) => void;
  className?: string;
}) {
  const signal = signals.find((item) => item.id === id);
  return (
    <button
      type="button"
      onClick={() => onCollect(id)}
      aria-label={
        found
          ? `Signal ${id} already collected`
          : `Collect hidden signal in ${signal?.section ?? id}`
      }
      title={found ? "Signal collected" : "Hidden signal · click me"}
      className={`group relative z-20 grid size-9 place-items-center rounded-full transition-transform hover:scale-110 ${found ? "opacity-45" : ""} ${className}`}
    >
      {!found && (
        <span className="absolute inset-0 animate-ping rounded-full border border-gold/50" />
      )}
      <span
        className={`relative grid size-8 place-items-center rounded-full border bg-background/85 backdrop-blur-md ${
          found
            ? "border-border text-muted-foreground"
            : "border-gold/70 text-gold shadow-[0_0_20px_color-mix(in_oklab,var(--gold)_45%,transparent)]"
        }`}
      >
        <Radio className="size-3.5" />
      </span>
    </button>
  );
}

export function SignalProgress({
  count,
  total,
  onClick,
}: {
  count: number;
  total: number;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title="Hidden signals collected"
      className="flex items-center gap-2 rounded-full border border-gold/40 bg-gold/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-gold transition-colors hover:border-gold hover:bg-gold/10"
    >
      <Radio className="size-3.5" />
      <span>
        Signals {count}/{total}
      </span>
      <span className="h-1 w-10 overflow-hidden rounded-full bg-gold/20">
        <span
          className="block h-full rounded-full bg-gold transition-all duration-500"
          style={{ width: `${(count / total) * 100}%` }}
        />
      </span>
    </button>
  );
}
