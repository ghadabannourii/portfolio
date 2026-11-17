import { profile } from "@/data/portfolio";

/** Build the mailto link used by the contact form (no backend required). */
export function buildMailto(name: string, email: string, text: string): string {
  const subject = encodeURIComponent(`Portfolio inquiry — ${name.trim() || "Hello Ghada"}`);
  const body = encodeURIComponent(`${text.trim()}\n\n— ${name.trim()}\n${email.trim()}`);
  return `mailto:${profile.email}?subject=${subject}&body=${body}`;
}
