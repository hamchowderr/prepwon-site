import { expect, test } from "vitest";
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
