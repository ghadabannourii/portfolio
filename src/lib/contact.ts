import { z } from "zod";

/**
 * Shared contact-form contract.
 * Kept free of server-only imports so it can be unit-tested and reused by the UI.
 */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(80, "Your name is too long."),
  email: z
    .string()
    .trim()
    .min(5, "Please enter your email address.")
    .max(160, "Your email address is too long.")
    .email("Please enter a valid email address."),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters.")
    .max(5000, "Your message is too long (5,000 characters max)."),
  /** Honeypot field: real users never see or fill it. */
  company: z.string().max(200).optional().default(""),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactPayload = z.output<typeof contactSchema>;

export type ContactResult =
  | { ok: true }
  | {
      ok: false;
      code: "validation" | "not_configured" | "rate_limited" | "send_failed";
      message: string;
    };

/** Human-readable, safe description of the first validation error. */
export function firstContactError(error: z.ZodError): string {
  return error.issues[0]?.message ?? "Please check the form and try again.";
}
