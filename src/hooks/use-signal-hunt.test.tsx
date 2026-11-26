import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { signals } from "@/data/portfolio";
import { useSignalHunt } from "./use-signal-hunt";

describe("useSignalHunt", () => {
  it("collects a signal only once and persists it", () => {
    const { result } = renderHook(() => useSignalHunt());

    act(() => result.current.collect("about"));

    expect(result.current.count).toBe(1);
    expect(result.current.found).toContain("about");
    expect(sessionStorage.getItem("gb-signals-found")).toContain("about");

    act(() => result.current.collect("about"));
    expect(result.current.count).toBe(1);
  });

  it("restores valid signals from session storage", () => {
    sessionStorage.setItem("gb-signals-found", JSON.stringify(["skills", 42, null]));

    const { result } = renderHook(() => useSignalHunt());

    expect(result.current.found).toEqual(["skills"]);
    expect(result.current.total).toBe(signals.length);
  });

  it("ignores corrupted session storage", () => {
    sessionStorage.setItem("gb-signals-found", "{not json");

    const { result } = renderHook(() => useSignalHunt());

    expect(result.current.found).toEqual([]);
  });
});
