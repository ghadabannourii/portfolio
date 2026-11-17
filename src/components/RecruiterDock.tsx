import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { Check, Copy, Download, Linkedin, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Compact floating actions that appear once the recruiter starts scrolling. */
export function RecruiterDock({
  cv,
  email,
  linkedin,
  copied,
  suppressed = false,
  onCopyEmail,
  onAsk,
}: {
  cv: string;
  email: string;
  linkedin: string;
  copied: boolean;
  suppressed?: boolean;
  onCopyEmail: () => void;
  onAsk: () => void;
}) {
  const [visible, setVisible] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (value) => setVisible(value > 420));

  return (
    <AnimatePresence>
      {visible && !suppressed && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          className="fixed bottom-24 right-3 z-[60] sm:right-5"
        >
          <div className="glass-panel group flex items-center gap-1 rounded-full border border-primary/40 p-1.5 shadow-neon">
            <Button asChild size="sm" className="rounded-full">
              <a href={cv} download title="Télécharger le CV" aria-label="Télécharger le CV">
                <Download className="size-3.5" />
                <span className="hidden sm:inline">CV</span>
              </a>
            </Button>
            <Button
              variant="icon"
              size="icon"
              onClick={onCopyEmail}
              className="rounded-full"
              aria-label="Copier l'adresse e-mail"
              title={email}
            >
              {copied ? <Check className="size-4 text-emerald-400" /> : <Copy className="size-4" />}
            </Button>
            <Button
              asChild
              variant="icon"
              size="icon"
              className="hidden rounded-full sm:inline-flex"
            >
              <a
                href={linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <Linkedin className="size-4" />
              </a>
            </Button>
            <Button
              variant="icon"
              size="icon"
              onClick={onAsk}
              className="rounded-full"
              aria-label="Poser une question à Nova"
              title="Demander à Nova"
            >
              <Sparkles className="size-4" />
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
