import { describe, expect, it } from "vitest";
import { GUIDES } from "@/lib/guides";
import { FOOTER_COLUMNS, PAGES } from "@/lib/site";

describe("guides", () => {
  it("are linked from the footer", () => {
    expect(FOOTER_COLUMNS.flatMap((c) => c.links).map((l) => l.href)).toContain("/guides");
  });

  it.each(GUIDES.map((g) => [g.href, g] as const))("%s is a listed page with unique anchors and https sources", (href, guide) => {
    expect(PAGES).toContain(href);
    expect(guide.questions).toHaveLength(5);
    expect(new Set(guide.questions.map((q) => q.id)).size).toBe(guide.questions.length);
    for (const s of guide.sources) expect(s.href).toMatch(/^https:\/\//);
    expect(guide.description.length).toBeLessThanOrEqual(160);
  });
});
