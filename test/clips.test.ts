import { readdirSync, readFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const CLIPS = fileURLToPath(new URL("../public/clips/", import.meta.url));
const player = readFileSync(new URL("../src/components/site/app-clip.tsx", import.meta.url), "utf8");
const names = [...player.match(/type ClipName = (.*);/)![1]!.matchAll(/"([^"]+)"/g)].map((m) => m[1]!);
const files = names.flatMap((n) => ["wide", "phone"].flatMap((s) => ["webm", "mp4", "webp"].map((e) => `${n}-${s}.${e}`)));

describe("app recordings", () => {
  it("has every version of every clip, and no left-over file", () => {
    expect(readdirSync(CLIPS).sort()).toEqual([...files].sort());
  });

  it.each(files)("%s stays small enough for a phone connection", (file) => {
    expect(statSync(CLIPS + file).size).toBeLessThan(file.endsWith(".webp") ? 150_000 : 1_500_000);
  });
});
