import { createServerFn } from "@tanstack/react-start";

import { contactSchema, type ContactResult } from "@/lib/contact";

/** 5 messages per IP per 10 minutes — enough for a human, annoying for a bot. */
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const rateHits = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (rateHits.get(key) ?? []).filter((hit) => now - hit < RATE_WINDOW_MS);
  recent.push(now);
  rateHits.set(key, recent);

  // Keep the in-memory map from growing forever on a long-lived isolate.
  if (rateHits.size > 500) {
    for (const [entryKey, hits] of rateHits) {
      if (hits.every((hit) => now - hit >= RATE_WINDOW_MS)) rateHits.delete(entryKey);
    }
  }

  return recent.length > RATE_MAX;
}

function escapeHtml(value: string): string {
  return value.replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char,
  );
}

function splitRecipients(raw: string | undefined): string[] {
  return (raw ?? "")
    .split(",")
    .map((value) => value.trim())
    .filter((value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value));
}

const DEFAULT_RECIPIENTS = ["ghadabannouri.221@gmail.com", "ghada.bannouri@esprit.tn"];

/**
 * Sends the contact-form message to Ghada's inboxes through Brevo.
 *
 * Brevo is used over plain HTTP so the handler works on every runtime this
 * project targets (Cloudflare Workers, Vercel/Node, local dev). SMTP libraries
 * such as nodemailer cannot open raw TCP sockets on Cloudflare Workers.
 */
export const submitContact = createServerFn({ method: "POST" })
  .validator((input: unknown) => contactSchema.parse(input))
  .handler(async ({ data }): Promise<ContactResult> => {
    // Honeypot filled: pretend success so bots do not learn anything.
    if (data.company) return { ok: true };

    let ip = "unknown";
    try {
      const { getRequestIP } = await import("@tanstack/react-start/server");
      ip = getRequestIP({ xForwardedFor: true }) ?? "unknown";
    } catch {
      // Local builds can run the handler without a request scope.
    }
    if (isRateLimited(ip)) {
      return {
        ok: false,
        code: "rate_limited",
        message: "Too many messages sent. Please try again in a few minutes.",
      };
    }

    const apiKey = process.env["BREVO_API_KEY"]?.trim();
    if (!apiKey) {
      return {
        ok: false,
        code: "not_configured",
        message:
          "The email service is not configured yet. Add BREVO_API_KEY (see .env.example) or use the mail-app fallback.",
      };
    }

    const configuredRecipients = splitRecipients(process.env["CONTACT_TO"]);
    const recipients = configuredRecipients.length > 0 ? configuredRecipients : DEFAULT_RECIPIENTS;
    const fromEmail = process.env["CONTACT_FROM_EMAIL"]?.trim() || "ghadabannouri.221@gmail.com";
    const fromName = process.env["CONTACT_FROM_NAME"]?.trim() || "Portfolio — Ghada Bannouri";

    const name = data.name;
    const email = data.email;
    const text = data.message;
    const subject = `Portfolio inquiry — ${name}`;
    const textContent = [
      "New message from your portfolio contact form.",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      "",
      text,
    ].join("\n");
    const htmlContent = `
      <div style="font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#1f1a24">
        <h2 style="margin:0 0 12px;font-size:18px">New portfolio message</h2>
        <p style="margin:0 0 6px"><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p style="margin:0 0 6px"><strong>Email:</strong> ${escapeHtml(email)}</p>
        <hr style="border:none;border-top:1px solid #e5e0ea;margin:16px 0" />
        <p style="white-space:pre-wrap;margin:0">${escapeHtml(text)}</p>
      </div>
    `.trim();

    try {
      const response = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          "api-key": apiKey,
        },
        body: JSON.stringify({
          sender: { name: fromName, email: fromEmail },
          to: recipients.map((recipient) => ({ email: recipient })),
          replyTo: { name, email },
          subject,
          textContent,
          htmlContent,
        }),
      });

      if (!response.ok) {
        const detail = await response.text().catch(() => "");
        console.error("Brevo rejected the contact email", response.status, detail);
        return {
          ok: false,
          code: "send_failed",
          message:
            "The message could not be sent right now. Please try again or email Ghada directly.",
        };
      }

      return { ok: true };
    } catch (error) {
      console.error("Contact email failed", error);
      return {
        ok: false,
        code: "send_failed",
        message:
          "The message could not be sent right now. Please try again or email Ghada directly.",
      };
    }
  });
