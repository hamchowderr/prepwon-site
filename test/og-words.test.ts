import { expect, test } from "vitest";
import { ALL_GUIDES } from "@/lib/guides";
import { markWords } from "@/lib/og/words";

test("every word between asterisks is marked, and only those", () => {
  expect(markWords("*People You Know.*")).toEqual(["People", "You", "Know."].map((text) => ({ text, marked: true })));
  expect(markWords("to a *Better*")).toEqual([
    { text: "to", marked: false },
    { text: "a", marked: false },
    { text: "Better", marked: true },
  ]);
  expect(markWords("*Signed* Clients.")[1]).toEqual({ text: "Clients.", marked: false });
});

test("no guide's link picture shows an asterisk or a line too long for its column", () => {
  for (const { card } of ALL_GUIDES)
    for (const line of [card].flat()) {
      const text = markWords(line).map((w) => w.text).join(" ");
      expect(text).not.toContain("*");
      expect(text.length, text).toBeLessThanOrEqual(18);
    }
});
