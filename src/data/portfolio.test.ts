import { describe, expect, it } from "vitest";
import { certificates, hasRealLink, profile, projects, signals, skillGroups } from "./portfolio";

describe("profile contact details", () => {
  it("exposes every public contact channel", () => {
    expect(profile.email).toBe("ghadabannouri.221@gmail.com");
    expect(profile.outlook).toBe("ghada.bannouri@esprit.tn");
    expect(profile.phone).toBe("+216 92 000 071");
    expect(profile.phoneHref).toBe("tel:+21692000071");
    expect(profile.linkedin).toBe("https://www.linkedin.com/in/ghada-bannouri-9082392b4/");
    expect(profile.github).toBe("https://github.com/ghadabannourii");
  });

  it("uses real https links rather than placeholders", () => {
    expect(hasRealLink(profile.linkedin)).toBe(true);
    expect(hasRealLink(profile.github)).toBe(true);
  });
});

describe("portfolio data integrity", () => {
  it("has unique project ids", () => {
    const ids = projects.map((project) => project.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("contains the seven projects of the portfolio with their stack", () => {
    expect(projects.map((project) => project.id)).toEqual([
      "banking-platform",
      "skinbeauty",
      "smartsite",
      "techhub",
      "aquasecure",
      "solarx",
      "hackflow",
    ]);
    for (const project of projects) {
      expect(project.stack.length).toBeGreaterThan(0);
      expect(project.image).toBeTruthy();
      expect(project.highlights.length).toBeGreaterThan(0);
    }
  });

  it("has unique certificate ids", () => {
    const ids = certificates.map((certificate) => certificate.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("lists the six certificates from the CV", () => {
    expect(certificates).toHaveLength(6);
    expect(certificates.map((certificate) => certificate.issuer)).toEqual([
      "Hedera",
      "Hedera",
      "Hedera",
      "AWS Academy",
      "Cisco",
      "Wall Street English",
    ]);
  });

  it("defines every project technology in the skills catalogue", () => {
    const known = new Set(skillGroups.flatMap((group) => group.items));
    const missing = projects.flatMap((project) =>
      project.stack
        .filter((technology) => !known.has(technology))
        .map((technology) => `${project.id}:${technology}`),
    );
    expect(missing).toEqual([]);
  });

  it("has one signal per hidden section", () => {
    expect(signals).toHaveLength(5);
    expect(new Set(signals.map((signal) => signal.id)).size).toBe(signals.length);
    for (const signal of signals) {
      expect(signal.fact).toContain(`Signal ${signals.indexOf(signal) + 1}/5`);
    }
  });

  it("keeps skill groups non-empty", () => {
    expect(skillGroups.length).toBeGreaterThan(0);
    for (const group of skillGroups) {
      expect(group.items.length).toBeGreaterThan(0);
    }
  });
});

describe("hasRealLink", () => {
  it("accepts an actual URL", () => {
    expect(hasRealLink("https://example.com/certificate")).toBe(true);
  });

  it("rejects placeholders and empty values", () => {
    expect(hasRealLink("{{certificate_link}}")).toBe(false);
    expect(hasRealLink("")).toBe(false);
    expect(hasRealLink(undefined)).toBe(false);
  });
});
