import { describe, expect, it } from "vitest";
import { profile } from "@/data/portfolio";
import { answer, detectLang, quickPrompts } from "./engine";

describe("detectLang", () => {
  it("detects Arabic from its script", () => {
    expect(detectLang("من هي غادة؟")).toBe("ar");
  });

  it("detects French and English from keywords", () => {
    expect(detectLang("Qui est Ghada et quels sont ses projets ?")).toBe("fr");
    expect(detectLang("Who is Ghada and what are her projects?")).toBe("en");
  });

  it("falls back when there is no signal", () => {
    expect(detectLang("qwerty zxcv", "en")).toBe("en");
  });
});

describe("answer", () => {
  it("answers greetings without inventing sources", () => {
    const result = answer("bonjour", "fr");
    expect(result.intent).toBe("greeting");
    expect(result.text).toContain("Nova");
    expect(result.suggestions.length).toBeGreaterThan(0);
  });

  it("returns all real contact channels in French and English", () => {
    for (const lang of ["fr", "en"] as const) {
      const result = answer("how can I contact Ghada?", lang);
      expect(result.intent).toBe("contact");
      for (const value of [
        profile.email,
        profile.outlook,
        profile.phone,
        profile.linkedin,
        profile.github,
      ]) {
        expect(result.text).toContain(value);
      }
    }
  });

  it("gives a grounded answer for a specific project", () => {
    const result = answer("parle-moi de SmartStudy AI", "fr");
    expect(result.intent).toBe("project");
    expect(result.text).toContain("SmartStudy AI");
    expect(result.text).toContain("RAG");
    expect(result.text).toContain("Défi");
    expect(result.text).toContain("Contribution");
    expect(result.text).toContain("Résultat");
    expect(result.sources.length).toBeGreaterThan(0);
  });

  it("lists skills from the single source of truth", () => {
    const result = answer("quelles sont ses compétences ?", "fr");
    expect(result.intent).toBe("skills");
    expect(result.text).toContain("Spring Boot");
    expect(result.text).toContain("RAG");
  });

  it("uses a safe fallback for unknown questions", () => {
    const result = answer("qwerty zxcv", "fr");
    expect(result.intent).toBe("unknown");
    expect(result.text).toContain("pas cette information");
    expect(result.sources).toEqual([]);
    expect(result.suggestions).toEqual(quickPrompts.fr);
  });
});
