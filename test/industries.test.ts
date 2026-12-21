import { describe, expect, it } from "vitest";
import { DEFAULT_INDUSTRY, INDUSTRIES, filterPlaybooks } from "@/components/home/industries";

/** The word the brand never uses for a user or rep, assembled so this file does not contain it. */
const BANNED = new RegExp(["sel", "ler"].join(""), "i");

describe("INDUSTRIES", () => {
  it("has the four picker industries, default first", () => {
    expect(INDUSTRIES.map((i) => i.id)).toEqual(["dental", "hvac", "law", "spa"]);
    expect(INDUSTRIES[0]?.id).toBe(DEFAULT_INDUSTRY);
  });

  it.each(INDUSTRIES.map((i) => [i.id, i] as const))("%s has a complete story", (_id, industry) => {
    expect(industry.story).toHaveLength(7);
    expect(industry.call.metrics).toHaveLength(5);
    expect(industry.call.metrics.filter((m) => m.weak)).toHaveLength(1);
    expect(industry.domain).toMatch(/\.example$/);
    expect(industry.playbooks.length).toBeGreaterThan(0);
  });

  it.each(INDUSTRIES.map((i) => [i.id, i] as const))("%s gives every playbook a sample price", (_id, industry) => {
    for (const p of industry.playbooks) expect(p.price, p.name).toMatch(/^\$[\d,]+ (\/ mo|once)$/);
  });

  it("never uses the banned word for a user", () => {
    expect(JSON.stringify(INDUSTRIES)).not.toMatch(BANNED);
  });
});

describe("filterPlaybooks", () => {
  const playbooks = INDUSTRIES[0]!.playbooks;

  it("returns every playbook with no lever", () => {
    expect(filterPlaybooks(playbooks)).toEqual(playbooks);
  });

  it("returns only playbooks that fix the lever", () => {
    const conversion = filterPlaybooks(playbooks, "conversion");
    expect(conversion.length).toBeGreaterThan(0);
    expect(conversion.every((p) => p.lever === "conversion")).toBe(true);
    expect(conversion.length).toBe(playbooks.filter((p) => p.lever === "conversion").length);
  });

  it("returns nothing for a lever no playbook fixes", () => {
    const none = INDUSTRIES[0]!.playbooks.filter((p) => p.lever !== "margin");
    expect(filterPlaybooks(none, "margin")).toEqual([]);
  });
});

describe("starter library", () => {
  it("lists the app's 12 services and 23 industries, each once", async () => {
    const { FIXES, INDUSTRY_PLAYBOOKS } = await import("@/lib/library");
    expect(FIXES).toHaveLength(12);
    expect(new Set(FIXES.map((f) => f.name)).size).toBe(12);
    expect(INDUSTRY_PLAYBOOKS).toHaveLength(23);
    expect(new Set(INDUSTRY_PLAYBOOKS).size).toBe(23);
  });

  it("puts every service under one of the five numbers", async () => {
    const { FIXES, LEVER_ORDER, fixesFor } = await import("@/lib/library");
    for (const { lever } of LEVER_ORDER) expect(fixesFor(lever).length, lever).toBeGreaterThan(0);
    expect(LEVER_ORDER.flatMap(({ lever }) => fixesFor(lever))).toHaveLength(FIXES.length);
  });
});
