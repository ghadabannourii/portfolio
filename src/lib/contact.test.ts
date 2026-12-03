import { describe, expect, it } from "vitest";

import { contactSchema, firstContactError } from "./contact";

describe("contactSchema", () => {
  const valid = {
    name: "Jane Doe",
    email: "jane@company.com",
    message: "I would like to discuss a 2027 PFE opportunity with Ghada.",
    company: "",
  };

  it("accepts a valid recruiter message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("trims whitespace before validating", () => {
    const result = contactSchema.parse({ ...valid, name: "  Jane  ", email: " jane@company.com " });
    expect(result.name).toBe("Jane");
    expect(result.email).toBe("jane@company.com");
  });

  it("rejects an invalid email address", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects a too-short message", () => {
    expect(contactSchema.safeParse({ ...valid, message: "Hi" }).success).toBe(false);
  });

  it("accepts the hidden honeypot field so the server can silently ignore bots", () => {
    expect(contactSchema.safeParse({ ...valid, company: "spam" }).success).toBe(true);
  });

  it("returns the first validation message for the UI", () => {
    const result = contactSchema.safeParse({ ...valid, email: "nope@nope" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(firstContactError(result.error)).toContain("valid email");
    }
  });
});
