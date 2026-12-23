import { expect, test, type Page } from "@playwright/test";
import { GUIDES, guideHref } from "../src/lib/guides";

const PAGES = ["/", "/product", "/who-its-for", "/integrations", "/start", "/guides", guideHref(GUIDES[0]!)];
const base = () => test.info().project.use.baseURL!;

/** Headings and cards that take up space but can't be seen. */
async function unseen(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const out: string[] = [];
    for (const el of document.querySelectorAll<HTMLElement>("main h2, main h3, main article, main li")) {
      if (el.closest("[aria-hidden='true'], .inl, .layer, .stk") || !el.getClientRects().length) continue;
      let shown = getComputedStyle(el).visibility === "visible";
      for (let n: HTMLElement | null = el; n && shown; n = n.parentElement) {
        // Only the scroll-in effect sets opacity in the style attribute.
        if (n.style.opacity && Number(n.style.opacity) < 1) shown = false;
      }
      if (!shown) out.push(el.innerText.replace(/\s+/g, " ").slice(0, 40) || el.tagName);
    }
    return out;
  });
}

/** Scrolls to the foot of the page a screen at a time, as a visitor would. */
async function readThrough(page: Page): Promise<void> {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.8) {
      scrollTo({ top: y, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 40));
    }
    scrollTo({ top: document.body.scrollHeight, behavior: "instant" });
  });
}

for (const path of PAGES) {
  test(`${path} brings content in on scroll and leaves nothing hidden`, async ({ page }) => {
    await page.goto(base() + path);
    await expect.poll(async () => (await unseen(page)).length).toBeGreaterThan(0);
    await readThrough(page);
    await expect.poll(() => unseen(page)).toEqual([]);
  });

  test(`${path} shows everything at once with reduced motion`, async ({ browser }) => {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    await page.goto(base() + path);
    expect(await unseen(page)).toEqual([]);
    for (const light of await page.locator("[data-light]").all()) await expect(light).toBeHidden();
    await page.close();
  });

  test(`${path} shows everything without JavaScript`, async ({ browser }) => {
    const page = await browser.newPage({ javaScriptEnabled: false });
    await page.goto(base() + path);
    await expect(page.locator("main h2").last()).toBeVisible();
    for (const hidden of await page.locator("main .invisible:not([aria-hidden])").all()) await expect(hidden).toHaveCSS("visibility", "visible");
    await page.close();
  });
}

test("headings waiting below the screen are there for screen readers", async ({ page }) => {
  await page.goto(base() + "/");
  await expect(page.getByRole("heading", { name: /Your Next Client Is/ })).toHaveCount(1);
});

test("only the picked industry's blocks are prepared, so the page loads without freezing", async ({ page }) => {
  await page.goto(base() + "/");
  const waiting = page.locator("main [data-waiting]");
  await expect.poll(() => waiting.evaluateAll((all) => all.filter((el) => el.getClientRects().length).length)).toBe(0);
  const before = await waiting.count();
  expect(before).toBeGreaterThan(0);
  await page.locator("label[for='ind-law']").first().click();
  await expect.poll(() => waiting.count()).toBeLessThan(before);
});

test("the hero light is on every page and never takes a click", async ({ page }) => {
  for (const path of PAGES) {
    await page.goto(base() + path);
    await expect(page.locator("[data-light='hero'] canvas")).toHaveCount(1);
    await expect(page.locator("[data-light='hero']")).toHaveCSS("pointer-events", "none");
  }
});

test("a shorter page after picking an industry still brings in the sections below", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base() + "/");
  await page.locator("label[for='ind-law']").first().click();
  await page.locator("#playbooks").getByRole("button", { name: "Margin" }).click();
  await readThrough(page);
  await expect.poll(() => unseen(page)).toEqual([]);
});

test("formula figures roll into place and read as plain numbers", async ({ page }) => {
  await page.goto(base() + "/");
  const section = page.locator("section", { has: page.getByRole("heading", { name: /Built on the Profit Formula/ }) });
  const conversion = section.locator(".x-dental .fx").nth(1);
  await conversion.scrollIntoViewIfNeeded();
  await expect(conversion.getByText("35%", { exact: true })).toHaveCount(1);
  const strip = conversion.locator("[data-numeral]").first();
  const start = await strip.evaluate((el) => el.style.transform);
  await expect.poll(() => strip.evaluate((el) => el.style.transform)).not.toBe(start);
});

test("the closing button leads to the beta page", async ({ page }) => {
  await page.goto(base() + "/");
  const link = page.locator("main").getByRole("link", { name: /^Join the Beta/ }).last();
  await expect(link).toHaveAttribute("href", "/start");
  await expect(link.locator("canvas")).toHaveCount(1);
  await link.click();
  await expect(page).toHaveURL(base() + "/start");
});

for (const path of ["/", "/guides/hvac-owner-questions"]) {
  test(`${path} closing small print reads against the moving light`, async ({ page }) => {
    await page.goto(base() + path);
    const line = page.getByText(/^(No Credit Card · No Password|Free during the beta\.)/).last();
    await line.scrollIntoViewIfNeeded();
    await expect(page.locator("[data-light='dawn'] canvas")).toHaveCount(1);
    await page.waitForTimeout(1500);
    const color = await line.evaluate((el) => getComputedStyle(el).color);
    // Photograph what is behind the words, then compare them with its brightest spot.
    await line.evaluate((el) => el.style.setProperty("color", "transparent", "important"));
    const behind = (await line.screenshot()).toString("base64");
    const contrast = await page.evaluate(
      async ([shot, text]) => {
        const lum = (r: number, g: number, b: number) => {
          const [x, y, z] = [r, g, b].map((v) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
          return 0.2126 * x + 0.7152 * y + 0.0722 * z;
        };
        const img = new Image();
        img.src = `data:image/png;base64,${shot}`;
        await img.decode();
        const ctx = Object.assign(document.createElement("canvas"), { width: img.width, height: img.height }).getContext("2d")!;
        ctx.drawImage(img, 0, 0);
        const px = ctx.getImageData(0, 0, img.width, img.height).data;
        let brightest = 0;
        for (let i = 0; i < px.length; i += 4) brightest = Math.max(brightest, lum(px[i], px[i + 1], px[i + 2]));
        const [r, g, b] = text.match(/[\d.]+/g)!.map(Number);
        return (lum(r, g, b) + 0.05) / (brightest + 0.05);
      },
      [behind, color],
    );
    expect(contrast).toBeGreaterThan(4.5);
  });
}
