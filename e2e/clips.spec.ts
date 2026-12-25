import { expect, test, type Page } from "@playwright/test";

const base = () => test.info().project.use.baseURL!;
const CLIPS = [
  { path: "/", name: "report" },
  { path: "/", name: "live-call" },
  { path: "/product", name: "report" },
  { path: "/product", name: "practice-call" },
  { path: "/product", name: "follow-up" },
];

const clip = (page: Page, name: string) => page.locator(`[data-clip='${name}']`);
const paused = (page: Page, name: string) => clip(page, name).locator("video").evaluate((v: HTMLVideoElement) => v.paused);
const time = (page: Page, name: string) => clip(page, name).locator("video").evaluate((v: HTMLVideoElement) => v.currentTime);
const toTop = (page: Page) => page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));

for (const { path, name } of CLIPS) {
  for (const [size, width] of [["wide", 1280], ["phone", 390]] as const) {
    test(`${path} plays the ${name} recording made for ${size} screens once it is seen`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      const asked: string[] = [];
      page.on("request", (r) => /\/clips\/.*\.(webm|mp4)$/.test(r.url()) && asked.push(new URL(r.url()).pathname));
      await page.goto(base() + path);
      expect(asked).toEqual([]);
      await clip(page, name).scrollIntoViewIfNeeded();
      await expect.poll(() => time(page, name)).toBeGreaterThan(0.2);
      expect(asked.filter((a) => a.includes(name)).every((a) => a.startsWith(`/clips/${name}-${size}.`))).toBe(true);
      const video = clip(page, name).locator("video");
      expect(await video.evaluate((v: HTMLVideoElement) => [v.muted, v.loop, v.playsInline])).toEqual([true, true, true]);
      // The recording has its frame's shape, so nothing of the app is cut off.
      const off = await video.evaluate((v: HTMLVideoElement) => Math.abs(v.videoWidth / v.videoHeight - v.clientWidth / v.clientHeight));
      expect(off).toBeLessThan(0.02);
    });
  }
}

test("the button still says Pause, and pauses, once the recording has scrolled out of view", async ({ page }) => {
  await page.goto(base() + "/");
  await clip(page, "report").scrollIntoViewIfNeeded();
  await expect.poll(() => time(page, "report")).toBeGreaterThan(0.2);
  await clip(page, "report").getByRole("button").evaluate((b) => scrollTo({ top: b.getBoundingClientRect().top + scrollY - 120, behavior: "instant" }));
  await expect.poll(() => paused(page, "report")).toBe(true);
  await expect(clip(page, "report").getByRole("button")).toHaveAccessibleName("Pause The Recording");
  await clip(page, "report").getByRole("button").click();
  await clip(page, "report").scrollIntoViewIfNeeded();
  await page.evaluate(() => scrollBy({ top: -400, behavior: "instant" }));
  await page.waitForTimeout(500);
  expect(await paused(page, "report")).toBe(true);
});

test("a paused recording stays paused after scrolling away and back", async ({ page }) => {
  await page.goto(base() + "/");
  await clip(page, "report").scrollIntoViewIfNeeded();
  await expect.poll(() => time(page, "report")).toBeGreaterThan(0.2);
  await clip(page, "report").getByRole("button", { name: "Pause The Recording" }).click();
  await expect(clip(page, "report").getByRole("button", { name: "Play The Recording" })).toBeVisible();
  await toTop(page);
  await clip(page, "report").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  expect(await paused(page, "report")).toBe(true);
  await clip(page, "report").getByRole("button", { name: "Play The Recording" }).click();
  await expect.poll(() => paused(page, "report")).toBe(false);
});

test("tapping the recording itself pauses it", async ({ page }) => {
  await page.goto(base() + "/");
  await clip(page, "report").scrollIntoViewIfNeeded();
  await expect.poll(() => time(page, "report")).toBeGreaterThan(0.2);
  await clip(page, "report").locator("video").click();
  await expect.poll(() => paused(page, "report")).toBe(true);
});

test("a recording stops when it is off the screen", async ({ page }) => {
  await page.goto(base() + "/");
  await clip(page, "report").scrollIntoViewIfNeeded();
  await expect.poll(() => paused(page, "report")).toBe(false);
  await toTop(page);
  await expect.poll(() => paused(page, "report")).toBe(true);
});

test("with reduced motion the still shows until Play is pressed", async ({ browser }) => {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  await page.goto(base() + "/product");
  const box = clip(page, "follow-up");
  await box.scrollIntoViewIfNeeded();
  await expect.poll(() => box.locator("img").evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
  await page.waitForTimeout(500);
  expect(await paused(page, "follow-up")).toBe(true);
  await expect(box.locator("video")).toHaveCSS("opacity", "0");
  await box.getByRole("button", { name: "Play The Recording" }).click();
  await expect.poll(() => time(page, "follow-up")).toBeGreaterThan(0.2);
  await page.close();
});

test("resizing past the phone width swaps to the other recording", async ({ page }) => {
  await page.goto(base() + "/");
  await clip(page, "report").scrollIntoViewIfNeeded();
  await expect.poll(() => time(page, "report")).toBeGreaterThan(0.2);
  await page.setViewportSize({ width: 390, height: 844 });
  await clip(page, "report").scrollIntoViewIfNeeded();
  const src = () => clip(page, "report").locator("video").evaluate((v: HTMLVideoElement) => new URL(v.currentSrc).pathname);
  await expect.poll(src).toMatch(/report-phone/);
  await expect.poll(() => paused(page, "report")).toBe(false);
});
