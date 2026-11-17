import { describe, expect, it } from "vitest";
import { profile } from "@/data/portfolio";
import { buildMailto } from "./mailto";

describe("buildMailto", () => {
  it("targets Ghada's public email", () => {
    expect(buildMailto("Jane", "jane@company.com", "Hello")).toContain(`mailto:${profile.email}?`);
  });

  it("encodes the name in the subject and the message in the body", () => {
    const link = buildMailto("Jane Doe", "jane@company.com", "I have a project.");
    expect(decodeURIComponent(link)).toContain("Portfolio inquiry — Jane Doe");
    expect(decodeURIComponent(link)).toContain("I have a project.");
    expect(decodeURIComponent(link)).toContain("jane@company.com");
  });

  it("uses a default subject when the name is empty", () => {
    expect(decodeURIComponent(buildMailto("  ", "", "Hi"))).toContain("Hello Ghada");
  });
});
