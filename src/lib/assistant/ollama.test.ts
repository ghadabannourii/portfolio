import { afterEach, describe, expect, it, vi } from "vitest";
import {
  askOllama,
  buildContext,
  buildSystemPrompt,
  listModels,
  normalizeUrl,
  parseModelNames,
  pickBestModel,
} from "./ollama";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("model selection", () => {
  it("prefers multilingual models over the local fallback", () => {
    expect(pickBestModel(["llama3.2:latest", "qwen2.5:3b"])).toBe("qwen2.5:3b");
  });

  it("matches a model family when the preferred tag is absent", () => {
    expect(pickBestModel(["llama3.2:1b", "mistral:7b"])).toBe("llama3.2:1b");
  });

  it("falls back to the first installed model or null", () => {
    expect(pickBestModel(["phi3:mini"])).toBe("phi3:mini");
    expect(pickBestModel([])).toBeNull();
  });
});

describe("ollama helpers", () => {
  it("normalizes the daemon URL", () => {
    expect(normalizeUrl(" http://localhost:11434/ ")).toBe("http://localhost:11434");
  });

  it("parses only valid model names", () => {
    expect(
      parseModelNames({ models: [{ name: "llama3.2:latest" }, { name: "" }, null, {}] }),
    ).toEqual(["llama3.2:latest"]);
  });

  it("reads the installed models from the tags endpoint", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(
        new Response(JSON.stringify({ models: [{ name: "llama3.2:latest" }] }), { status: 200 }),
      );
    vi.stubGlobal("fetch", fetchMock);

    await expect(listModels("http://localhost:11434")).resolves.toEqual(["llama3.2:latest"]);
    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:11434/api/tags",
      expect.objectContaining({ signal: expect.anything() }),
    );
  });

  it("sends the system prompt and the question as chat messages", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(
        new Response(JSON.stringify({ message: { content: "Réponse locale" } }), { status: 200 }),
      );
    vi.stubGlobal("fetch", fetchMock);

    await expect(
      askOllama({
        baseUrl: "http://localhost:11434",
        model: "llama3.2:latest",
        question: "Qui est Ghada ?",
        lang: "fr",
        context: "CONTEXTE",
      }),
    ).resolves.toBe("Réponse locale");

    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    const payload = JSON.parse(String(init.body)) as {
      messages: Array<{ role: string; content: string }>;
    };
    expect(payload.messages[0]?.role).toBe("system");
    expect(payload.messages[0]?.content).toContain("French");
    expect(payload.messages[1]).toEqual({ role: "user", content: "Qui est Ghada ?" });
  });
});

describe("grounding", () => {
  it("builds context from the shared RAG index", () => {
    const result = buildContext("parle-moi de SkinBeauty", "fr");
    expect(result.text).toContain("SkinBeauty");
    expect(result.sources.length).toBeGreaterThan(0);
  });

  it("uses the profile when no document matches", () => {
    const result = buildContext("qwerty zxcv", "fr");
    expect(result.sources).toEqual(["Profile"]);
    expect(result.text).toContain("@");
  });

  it("keeps the answer in the requested language and forbids invention", () => {
    const prompt = buildSystemPrompt("ar", "CONTEXT");
    expect(prompt).toContain("Arabic");
    expect(prompt).toContain("CONTEXT");
    expect(prompt).toContain("Do not invent facts");
    expect(prompt).toContain("translate every fragment that is not in Arabic into Arabic");
    expect(prompt).toContain("لا تتوفر هذه المعلومة");
    expect(prompt).toContain("Modern Standard Arabic");
  });

  it("instructs French answers to translate technical jargon too", () => {
    const prompt = buildSystemPrompt("fr", "CONTEXT");
    expect(prompt).toContain("In French, translate technical jargon as well");
    expect(prompt).toContain("assistant conversationnel");
    expect(prompt).toContain("passerelle API");
    expect(prompt).toContain("appel d'outils");
    expect(prompt).toContain("Technologies : [noms des technologies]");
    // The rule must stay out of the English and Arabic prompts.
    expect(buildSystemPrompt("en", "CONTEXT")).not.toContain("translate technical jargon");
    expect(buildSystemPrompt("ar", "CONTEXT")).not.toContain("translate technical jargon");
  });

  it("always carries the safety refusal in the requested language", () => {
    for (const lang of ["fr", "en", "ar"] as const) {
      expect(buildSystemPrompt(lang, "CONTEXT")).toContain("SAFETY");
    }
  });
});
