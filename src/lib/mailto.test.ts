import { describe, expect, it } from "vitest";
import { profile } from "@/data/portfolio";
import { buildMailto } from "./mailto";

describe("buildMailto", () => {
  it("targets both of Ghada's inboxes", () => {
    const link = buildMailto("Jane", "jane@company.com", "Hello");
    expect(link).toContain(profile.email);
    expect(link).toContain(profile.outlook);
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
