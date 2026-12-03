import { profile } from "@/data/portfolio";

/** Build the mailto link used as a fallback when the e-mail backend is unavailable. */
export function buildMailto(name: string, email: string, text: string): string {
  const subject = encodeURIComponent(`Portfolio inquiry — ${name.trim() || "Hello Ghada"}`);
  const body = encodeURIComponent(`${text.trim()}\n\n— ${name.trim()}\n${email.trim()}`);
  const recipients = `${profile.email},${profile.outlook}`;
  return `mailto:${recipients}?subject=${subject}&body=${body}`;
}
