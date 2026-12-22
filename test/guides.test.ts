import { describe, expect, it } from "vitest";
import { GUIDE_HREFS } from "@/lib/guide-links";
import { GUIDES, guideHref, SECTIONS } from "@/lib/guides";
import { FOOTER_COLUMNS } from "@/lib/site";

const cited = (text: string) => [...text.matchAll(/\]\((\w+)\)/g)].map((m) => m[1]);

describe("guides", () => {
  it("are linked from the footer", () => {
    expect(FOOTER_COLUMNS.flatMap((c) => c.links).map((l) => l.href)).toContain("/guides");
  });

  it("cover 17 industries, each with its own page, title and description", () => {
    expect(GUIDES).toHaveLength(17);
    expect(GUIDE_HREFS).toEqual(GUIDES.map(guideHref));
    for (const key of ["slug", "industry", "icon", "title", "description"] as const) {
      expect(new Set(GUIDES.map((g) => g[key])).size, key).toBe(GUIDES.length);
    }
  });

  it("have five sections with their own anchors", () => {
    expect(new Set(SECTIONS.map((s) => s.id)).size).toBe(5);
  });
});

describe.each(GUIDES.map((g) => [g.industry, g] as const))("the %s guide", (_, guide) => {
  it("fills every section the same way", () => {
    expect(guide.questions).toHaveLength(SECTIONS.length);
    expect(guide.questions.map((q) => q.figure.kind)).toEqual([
      "pair",
      expect.stringMatching(/^(share|list)$/),
      expect.stringMatching(/^(share|list)$/),
      expect.stringMatching(/^(share|list)$/),
      "agree",
    ]);
    for (const q of guide.questions) {
      for (const text of [q.ask, ...q.body, q.strong, q.deeper, q.look]) expect(text.trim()).not.toBe("");
      expect(q.body.length).toBeGreaterThan(0);
    }
  });

  it("cites every source it lists, and lists every source it cites", () => {
    const used = [...guide.questions.flatMap((q) => q.body), ...guide.fix].flatMap(cited);
    expect([...new Set(used)].sort()).toEqual(guide.sources.map((s) => s.key).sort());
    for (const s of guide.sources) expect(s.href).toMatch(/^https:\/\//);
  });

  it("draws shares that match their number", () => {
    for (const { figure } of guide.questions) {
      if (figure.kind !== "share") continue;
      const percent = Number(/^(\d+)%$/.exec(figure.value)?.[1] ?? NaN);
      if (Number.isNaN(percent)) {
        // A count in words of its own, such as "1 in 5": the dots still have to fit the grid.
        expect(figure.on).toBeLessThanOrEqual(figure.total);
        continue;
      }
      expect(Math.abs((figure.on / figure.total) * 100 - percent)).toBeLessThanOrEqual(50 / figure.total);
    }
  });

  it("fits search results", () => {
    expect(`${guide.title} · prepwon`.length).toBeLessThanOrEqual(60);
    expect(guide.description.length).toBeLessThanOrEqual(160);
  });
});
