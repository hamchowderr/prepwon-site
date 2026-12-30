import { expect, test, type Locator, type Page } from "@playwright/test";
import { ALL_GUIDES, frameOf, GUIDES, guideHref, SECTIONS, STARTER_GUIDES } from "../src/lib/guides";

const ROUTES = [
  { path: "/", heading: /Turn booked calls into\s+signed\s+clients\./i },
  { path: "/product", heading: /From a Booking to a\s+Better\s+Sales Call\./i },
  { path: "/who-its-for", heading: /Made for the people who build\./i },
  { path: "/integrations", heading: /Works with the tools you already use\./i },
  { path: "/integrations/hubspot", heading: "HubSpot Setup Guide" },
  { path: "/privacy", heading: "Privacy Policy" },
  { path: "/terms", heading: "Terms of Service" },
  { path: "/start", heading: /Join the Beta/i },
  { path: "/guides", heading: /Know What to Ask\s+First\./i },
  ...ALL_GUIDES.map((guide) => ({ path: guideHref(guide), heading: `${guide.title} ${frameOf(guide).end}` })),
];

const NAV = [
  { name: "Product", path: "/product" },
  { name: "Who It's For", path: "/who-its-for" },
  { name: "Integrations", path: "/integrations" },
];

const APP = "https://app.prepwon.com";
const base = () => test.info().project.use.baseURL!;

/** Answers for the app's sign-in page, so tests never open the real one. */
async function stubApp(page: Page): Promise<void> {
  await page.route(`${APP}/**`, (route) => route.fulfill({ contentType: "text/html", body: "<h1>Sign in</h1>" }));
}

/**
 * Opens a page with the sections below the fold shown, not waiting for a scroll
 * to bring them in, so checks on their text and layout can read them.
 */
async function openShown(page: Page, path: string): Promise<void> {
  await page.goto(base() + path);
  await page.addStyleTag({ content: ".invisible:not([aria-hidden]){visibility:visible!important}" });
}

/**
 * Waits until nothing in the block is moving. It looks again rather than waiting on each
 * animation's `finished`, which throws when a hover effect is cut short under the resting mouse.
 */
async function settled(block: Locator): Promise<void> {
  await expect
    .poll(() => block.evaluateAll((els) => els.flatMap((el) => el.getAnimations({ subtree: true })).filter((a) => a.playState === "running").length))
    .toBe(0);
}

/** Collects console errors and uncaught page errors while a test runs. */
function watchErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`${page.url()}: ${msg.text()}`);
  });
  page.on("pageerror", (err) => errors.push(`${page.url()}: ${err.message}`));
  return errors;
}

for (const route of ROUTES) {
  test(`${route.path} loads with no console errors`, async ({ page }) => {
    const errors = watchErrors(page);
    const response = await page.goto(base() + route.path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1").first()).toHaveText(route.heading);
    await expect(page.locator("header").first()).toBeVisible();
    await expect(page.locator("footer").first()).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForLoadState("load");
    expect(errors).toEqual([]);
  });
}

for (const route of ROUTES) {
  test(`${route.path} has a complete link preview`, async ({ page, request }) => {
    await page.goto(base() + route.path);
    const meta = (key: string) => page.locator(`meta[property="${key}"], meta[name="${key}"]`).getAttribute("content");
    expect(await meta("og:title")).toBe(await page.title());
    expect(await meta("og:description")).toBe(await meta("description"));
    expect(await meta("og:site_name")).toBe("prepwon");
    expect(await meta("og:image:alt")).toMatch(/^prepwon: /);
    expect(await meta("twitter:card")).toBe("summary_large_image");

    // Social sites fetch the picture from the live site, so its address must be a full one.
    const image = new URL((await meta("og:image"))!);
    expect(image.origin).toBe("https://prepwon.com");
    expect(image.pathname).toBe(`${route.path === "/" ? "" : route.path}/opengraph-image`);
    expect(await meta("twitter:image")).toBe(image.href);

    const res = await request.get(base() + image.pathname + image.search);
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toBe("image/png");
    const png = await res.body();
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
    // WhatsApp may leave out larger pictures.
    expect(png.length).toBeLessThan(300_000);
  });
}

test("search engines get a sitemap, a title that fits and one address per page", async ({ page, request }) => {
  const robots = await (await request.get(base() + "/robots.txt")).text();
  expect(robots).toContain("Sitemap: https://prepwon.com/sitemap.xml");
  expect(robots).not.toContain("Disallow: /");
  const sitemap = await (await request.get(base() + "/sitemap.xml")).text();
  const titles = new Set<string>();
  for (const { path } of ROUTES) {
    expect(sitemap).toContain(`<loc>https://prepwon.com${path === "/" ? "" : path}</loc>`);
    await page.goto(base() + path);
    const title = await page.title();
    expect(title.length, title).toBeLessThanOrEqual(60);
    titles.add(title);
    if (path !== "/start") {
      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      expect(canonical?.replace(/\/$/, "")).toBe(`https://prepwon.com${path === "/" ? "" : path}`);
    }
  }
  expect(titles.size).toBe(ROUTES.length);
});

test("the home page names the site for Google and holds every FAQ answer", async ({ page }) => {
  await page.goto(base() + "/");
  const data = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(data["@graph"][0]).toMatchObject({ "@type": "WebSite", name: "prepwon" });
  const answer = page.getByText("They see a notetaker named after you.");
  await expect(answer).toHaveCount(1);
  await expect(answer).toBeHidden();
  await page.getByRole("button", { name: "Does the Prospect See the AI?" }).click();
  await expect(answer).toBeVisible();
});

test("Vercel's own address forwards to prepwon.com", async ({ request }) => {
  const res = await request.get(base() + "/product", { headers: { host: "prepwon-site.vercel.app" }, maxRedirects: 0 });
  expect(res.status()).toBe(308);
  expect(res.headers().location).toBe("https://prepwon.com/product");
});

test("a shared beta link's preview does not point at the page without its code", async ({ page }) => {
  await page.goto(base() + "/start?ref=k7m2q9xa");
  await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
  await expect(page.locator('meta[property="og:url"], link[rel="canonical"]')).toHaveCount(0);
});

test("header menus open a panel that leads to each page", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto(base() + "/");
  for (const link of NAV) {
    const nav = page.locator("header nav").first();
    await nav.getByRole("button", { name: link.name, exact: true }).click();
    const overview = nav.getByRole("link", { name: new RegExp(`^See ${link.name === "Product" ? "How It Works" : link.name}`) });
    await expect(overview).toBeVisible();
    await overview.click();
    await expect(page).toHaveURL(base() + link.path);
    await expect(
      page.locator("header nav").first().getByRole("button", { name: link.name, exact: true }),
    ).toHaveAttribute("aria-current", "page");
  }
  await expect(page.locator("header").getByRole("link", { name: "Sign in" }).first()).toHaveAttribute(
    "href",
    `${APP}/sign-in`,
  );
  expect(errors).toEqual([]);
});

for (const width of [800, 1440]) {
  test(`header menus at ${width}px open sideways in rows, inside the window`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(base() + "/");
    const nav = page.locator("header nav").first();
    for (const [name, perRow] of [["Product", 4], ["Who It's For", 3], ["Integrations", 4]] as const) {
      await expect(async () => {
        await page.mouse.move(0, 0);
        await nav.getByRole("button", { name, exact: true }).hover();
        await expect(nav.locator("[data-entries]").last()).toBeVisible({ timeout: 1000 });
      }).toPass({ timeout: 10_000 });
      const panel = nav.locator("[data-entries]").last();
      await settled(nav);
      const tops = await panel.locator("[data-entry]").evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top)));
      // The first row holds a full row of entries side by side, not one stacked list.
      expect(tops.filter((t) => t === tops[0]).length).toBe(perRow);
      // Every row is full: each row's last entry ends at the panel's right edge, with no gaps.
      const edges = await panel.evaluate((el) => {
        const right = Math.round(el.getBoundingClientRect().right);
        const rows = new Map<number, number>();
        for (const e of el.querySelectorAll("[data-entry]")) {
          const r = e.getBoundingClientRect();
          rows.set(Math.round(r.top), Math.max(rows.get(Math.round(r.top)) ?? 0, Math.round(r.right)));
        }
        return [...rows.values()].map((r) => right - r);
      });
      for (const gap of edges) expect(Math.abs(gap)).toBeLessThanOrEqual(1);
      const box = (await nav.locator(".nav-viewport").boundingBox())!;
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
      expect(box.width).toBeGreaterThan(box.height);
    }
  });
}

test("every header menu entry points at a page or section that exists", async ({ page }) => {
  await page.goto(base() + "/");
  const nav = page.locator("header nav").first();
  const hrefs = new Set<string>();
  for (const link of NAV) {
    // A hover that lands before the page hydrates opens nothing: hover again until the menu shows.
    await expect(async () => {
      await page.mouse.move(0, 0);
      await nav.getByRole("button", { name: link.name, exact: true }).hover();
      await expect(nav.locator(`a[href="${link.path}"]`).last()).toBeVisible({ timeout: 1000 });
    }).toPass({ timeout: 10_000 });
    for (const h of await nav.locator("a[href]").evaluateAll((as) => as.map((a) => a.getAttribute("href")!)))
      hrefs.add(h);
  }
  expect(hrefs.size).toBe(12);
  for (const href of hrefs) {
    const [path, hash] = href.split("#");
    await page.goto(base() + (path || "/"));
    if (hash) await expect(page.locator(`#${hash}`)).toHaveCount(1);
  }
});

/** Answers the three beta questions on the /start form. */
async function answerQuestions(form: Locator): Promise<void> {
  await form.getByRole("group", { name: "What Do You Build?" }).getByText("Voice AI Agency").click();
  await form.getByRole("group", { name: "Sales Calls Booked a Month?" }).getByText("6–20").click();
  await form.getByRole("group", { name: "Which CRM?" }).getByText("HubSpot").click();
}

test("/start sends the website, email and beta answers to the app", async ({ page }) => {
  await stubApp(page);
  await page.goto(base() + "/start");
  const form = page.locator("main form").first();
  await form.getByRole("textbox", { name: /website/i }).fill("https://Acme.com/");
  await form.getByLabel(/email/i).fill("Rep@Acme.com");
  await answerQuestions(form);
  await form.getByRole("button", { name: "Join the Waitlist" }).click();
  await page.waitForURL(/\/sign-in\?/);
  const url = new URL(page.url());
  expect(url.origin + url.pathname).toBe(`${APP}/sign-in`);
  expect(url.searchParams.get("email")).toBe("rep@acme.com");
  expect(url.searchParams.get("website")).toBe("acme.com");
  expect(url.searchParams.get("join")).toBe("1");
  expect(url.searchParams.get("builds")).toBe("voice-ai-agency");
  expect(url.searchParams.get("calls")).toBe("6-20");
  expect(url.searchParams.get("crm")).toBe("hubspot");
});

test("/start will not send until each beta question is answered", async ({ page }) => {
  await page.goto(base() + "/start");
  const form = page.locator("main form").first();
  await form.getByRole("textbox", { name: /website/i }).fill("acme.com");
  await form.getByLabel(/email/i).fill("rep@acme.com");
  await form.getByRole("button", { name: "Join the Waitlist" }).click();
  await expect(form.getByText("Pick one.")).toHaveCount(3);
  await form.getByRole("group", { name: "Which CRM?" }).getByText("None").click();
  await expect(form.getByText("Pick one.")).toHaveCount(2);
  await expect(page).toHaveURL(base() + "/start");
});

for (const width of [390, 1280]) {
  test(`/start at ${width}px: the beta picks fill even rows and nothing scrolls sideways`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(base() + "/start");
    const rows = await page.locator("main form [data-picks]").evaluateAll((grids) =>
      grids.map((g) => {
        const right = Math.round(g.getBoundingClientRect().right);
        const ends = new Map<number, number>();
        for (const c of g.children) {
          const r = c.getBoundingClientRect();
          ends.set(Math.round(r.top), Math.max(ends.get(Math.round(r.top)) ?? 0, Math.round(r.right)));
        }
        return [...ends.values()].map((end) => right - end);
      }),
    );
    expect(rows).toHaveLength(3);
    for (const gaps of rows) for (const gap of gaps) expect(Math.abs(gap)).toBeLessThanOrEqual(1);
    // The "Free to start" checks stay inside the form card.
    const spill = await page.getByRole("list", { name: "Free to start" }).evaluate((ul) => {
      const card = ul.closest(".pn")!.getBoundingClientRect();
      return Math.max(...[...ul.children].map((li) => li.getBoundingClientRect().right - card.right));
    });
    expect(spill).toBeLessThanOrEqual(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}

test("/start passes a friend's share code on to the app", async ({ page }) => {
  await stubApp(page);
  await page.goto(base() + "/start?ref=abc23456");
  const form = page.locator("main form").first();
  await form.getByRole("textbox", { name: /website/i }).fill("acme.com");
  await form.getByLabel(/email/i).fill("rep@acme.com");
  await answerQuestions(form);
  await form.getByRole("button", { name: "Join the Waitlist" }).click();
  await page.waitForURL(/\/sign-in\?/);
  expect(new URL(page.url()).searchParams.get("ref")).toBe("abc23456");
});

test("/start shows a report, the beta deal and the beta questions", async ({ page }) => {
  await page.goto(base() + "/start");
  await expect(page.getByRole("article", { name: "Sample pre-call report" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "What You Get", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "What We Ask", exact: true })).toBeVisible();
  await expect(page.getByText(/each friend who joins moves you up 5 spots/)).toBeVisible();
  await page.getByRole("button", { name: "How Do I Move Up the Line?" }).click();
  await expect(page.getByText(/Each friend who joins with it moves you up 5 spots/)).toBeVisible();
});

for (const width of [360, 390, 1280]) {
  test(`/start at ${width}px: beta badge, one form box, check row, only tools that connect`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await openShown(page, "/start");
    await expect(page.getByTestId("beta-badge")).toBeVisible();
    await expect(page.locator(".pn .pn")).toHaveCount(0);
    const checks = page.getByRole("list", { name: "Free to start" });
    await expect(checks.getByRole("listitem")).toHaveCount(3);
    const box = (await checks.boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(width);
    const text = await page.locator("main").innerText();
    expect(text).not.toMatch(/FluentCRM/);
    const tools = page.getByRole("list", { name: "Works With" }).getByRole("listitem");
    await expect(tools.filter({ hasText: "Salesforce" })).toBeVisible();
    const tops = await tools.evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().top)));
    expect(tops.filter((top) => top === Math.max(...tops)).length).toBeGreaterThan(1);
    expect(text).not.toMatch(/sample/i);
    const h1 = page.getByRole("heading", { level: 1 });
    const lh = await h1.evaluate((el) => parseFloat(getComputedStyle(el).lineHeight));
    expect((await h1.boundingBox())!.height).toBeLessThan(lh * 1.5);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}

test("/start at 1280px: the form card and the report end level, and Works With has room below", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(base() + "/start");
  // Both columns rise in with a short entrance animation; measure after it ends.
  await page.locator("main .up").evaluateAll((els) =>
    Promise.all(els.flatMap((el) => el.getAnimations().map((a) => a.finished))),
  );
  const card = (await page.locator("main .pn").first().boundingBox())!;
  const frame = (await page.getByTestId("report-frame").boundingBox())!;
  expect(Math.abs(card.y + card.height - (frame.y + frame.height))).toBeLessThanOrEqual(2);
  expect(Math.abs(card.y - frame.y)).toBeGreaterThan(0);
  const logos = (await page.getByLabel("Works With").boundingBox())!;
  const next = (await page.locator("#after-you-join").boundingBox())!;
  expect(next.y - (logos.y + logos.height)).toBeGreaterThanOrEqual(64);
});

for (const width of [390, 1100, 1440, 1920]) {
  test(`/start at ${width}px: every industry's report fills its frame`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(base() + "/start");
    const frame = page.getByTestId("report-frame");
    const industries = await page.locator("input[id^='ind-']").evaluateAll((els) => els.map((el) => el.id.slice(4)));
    expect(industries.length).toBeGreaterThan(1);
    for (const industry of industries) {
      await page.locator(`main label[for='ind-${industry}']`).first().click();
      const report = frame.locator(`.x-${industry} article`);
      await expect(report).toBeVisible();
      // Both ends of the slow scroll: no bare frame under the report, and its last line clear of the fade.
      for (const end of [0, 1]) {
        const gaps = await report.evaluate((el, at) => {
          const scroll = el.parentElement!.getAnimations()[0]!;
          scroll.pause();
          scroll.currentTime = at * Number(scroll.effect!.getComputedTiming().duration) * 0.999;
          const box = el.getBoundingClientRect();
          const around = el.closest("[data-testid=report-frame]")!;
          const fade = around.lastElementChild!.getBoundingClientRect();
          const text = el.lastElementChild!.getBoundingClientRect();
          return { below: around.getBoundingClientRect().bottom - box.bottom, underFade: text.bottom - fade.top };
        }, end);
        expect(gaps.below, `${industry}, end ${end}`).toBeLessThanOrEqual(1);
        if (end === 1) expect(gaps.underFade, `${industry} text under the fade`).toBeLessThanOrEqual(1);
      }
    }
  });
}

test("/start: the industry picker switches the report and the join steps", async ({ page }) => {
  await page.goto(base() + "/start");
  await page.locator("main label[for='ind-hvac']").first().click();
  await expect(page.locator("main .x-hvac").first()).toBeVisible();
  await expect(page.locator("main .x-dental").first()).toBeHidden();
  await expect(page.getByRole("heading", { name: "We Open Your Spot" })).toBeVisible();
});

test("/start shows how to fix an invalid entry and stays put", async ({ page }) => {
  await page.goto(base() + "/start");
  const form = page.locator("main form").first();
  await form.getByRole("textbox", { name: /website/i }).fill("acme");
  await form.getByLabel(/email/i).fill("rep");
  await form.getByRole("button", { name: "Join the Waitlist" }).click();
  await expect(form.getByText(/doesn't look like a website/)).toBeVisible();
  await expect(page).toHaveURL(base() + "/start");
});

test("the home industry picker switches the sample business", async ({ page }) => {
  await page.goto(base() + "/");
  const hero = page.locator(".x-dental").first();
  await expect(hero).toBeVisible();
  await page.locator("label.pk-hvac").first().click();
  await expect(page.locator("#ind-hvac")).toBeChecked();
  await expect(page.locator(".x-hvac").first()).toBeVisible();
  await expect(hero).toBeHidden();
});

test("the home hero asks only for the website and sends it to the app", async ({ page }) => {
  await stubApp(page);
  await page.goto(base() + "/");
  const form = page.getByRole("form", { name: "Join the beta" }).first();
  await expect(form.getByLabel(/email/i)).toHaveCount(0);
  await form.getByRole("textbox", { name: /website/i }).fill("https://Acme.com/");
  await form.getByRole("button", { name: /Join the Beta/i }).click();
  await page.waitForURL(/\/sign-in\?/);
  const url = new URL(page.url());
  expect(url.searchParams.get("website")).toBe("acme.com");
  expect(url.origin + url.pathname).toBe(`${APP}/sign-in`);
  expect(url.searchParams.has("email")).toBe(false);
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("story pictures move with the scroll", async ({ page }) => {
    await page.goto(base() + "/");
    const picture = page.locator(".story .inl").first();
    await picture.scrollIntoViewIfNeeded();
    await expect(picture).toBeVisible();
    const timeline = await picture.evaluate((el) => getComputedStyle(el).animationName);
    expect(timeline).toBe("pic");
    const rail = await page.locator(".story .rail").evaluate((el) => getComputedStyle(el).animationName);
    expect(rail).toBe("grow");
  });
});

/** Grids with a short last row ("3 then 1"), at a given width. */
async function unevenGrids(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const out: string[] = [];
    for (const el of document.querySelectorAll<HTMLElement>("*")) {
      const style = getComputedStyle(el);
      const wrappingList = (el.tagName === "UL" || el.tagName === "OL") && style.display === "flex" && style.flexWrap === "wrap";
      if ((style.display !== "grid" && !wrappingList) || el.offsetParent === null) continue;
      const kids = [...el.children].filter(
        (k): k is HTMLElement => k instanceof HTMLElement && k.offsetParent !== null && k.offsetWidth > 0,
      );
      if (kids.length < 3) continue;
      const rows = new Map<number, DOMRect[]>();
      for (const k of kids) {
        const r = k.getBoundingClientRect();
        const top = Math.round(r.top);
        rows.set(top, [...(rows.get(top) ?? []), r]);
      }
      const ordered = [...rows.keys()].sort((a, b) => a - b).map((t) => rows.get(t)!);
      if (ordered.length < 2) continue;
      const first = ordered[0]!;
      const last = ordered[ordered.length - 1]!;
      const firstRight = Math.max(...first.map((r) => r.right));
      const lastRight = Math.max(...last.map((r) => r.right));
      const orphan = wrappingList ? last.length === 1 && first.length > 1 : firstRight - lastRight > 40;
      if (last.length < first.length && orphan) {
        out.push(`${ordered.map((r) => r.length).join("+")}: ${(el.innerText || "").replace(/\s+/g, " ").slice(0, 60)}`);
      }
    }
    return out;
  });
}

/** Small caps labels (`.ml`) that wrap onto a second line or spill out of their box. */
async function crampedLabels(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const out: string[] = [];
    for (const el of document.querySelectorAll<HTMLElement>(".ml")) {
      if (el.offsetParent === null || el.offsetWidth === 0 || getComputedStyle(el).visibility !== "visible") continue;
      const lines = el.getClientRects().length > 1 || el.getBoundingClientRect().height > parseFloat(getComputedStyle(el).fontSize) * 2.2;
      const box = el.parentElement!.getBoundingClientRect();
      const spill = el.getBoundingClientRect().right > box.right + 1;
      if (lines || spill) out.push((el.innerText || "").trim());
    }
    return out;
  });
}

test("each industry picker sits above the content it switches", async ({ page }) => {
  await page.goto(base() + "/");
  const below = await page.evaluate(() =>
    [...document.querySelectorAll("section")].flatMap((section) => {
      const picker = section.querySelector(".pk");
      const content = [...section.querySelectorAll<HTMLElement>(".x")].find((x) => x.offsetHeight > 0);
      if (!picker || !content) return [];
      return picker.getBoundingClientRect().top < content.getBoundingClientRect().top
        ? []
        : [(section.querySelector("h2")?.textContent ?? "").trim().slice(0, 40)];
    }),
  );
  expect(below).toEqual([]);
});

for (const width of [390, 768, 1280]) {
  test.describe(`grids at ${width}px`, () => {
    test.use({ viewport: { width, height: 900 } });
    for (const route of ROUTES) {
      test(`${route.path} has no short last rows`, async ({ page }) => {
        await openShown(page, route.path);
        expect(await unevenGrids(page)).toEqual([]);
      });
      test(`${route.path} labels fit on one line`, async ({ page }) => {
        await openShown(page, route.path);
        expect(await crampedLabels(page)).toEqual([]);
      });
    }
  });
}

test.describe("phone menu", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("covers the screen, keeps the header in place and lines everything up", async ({ page }) => {
    await page.goto(base() + "/");
    const open = page.getByRole("button", { name: "Open menu" });
    const openBox = (await open.boundingBox())!;
    await open.click();
    const menu = page.getByRole("dialog");
    await expect(menu).toBeVisible();
    await settled(menu);
    const box = (await menu.boundingBox())!;
    expect(box.x).toBe(0);
    expect(Math.round(box.width)).toBe(390);

    // The close button takes the menu button's place.
    const closeBox = (await menu.getByRole("button", { name: "Close menu" }).boundingBox())!;
    expect(Math.abs(closeBox.x - openBox.x)).toBeLessThanOrEqual(2);
    expect(Math.abs(closeBox.y - openBox.y)).toBeLessThanOrEqual(2);

    // Every row and both buttons start on the same left edge.
    const nav = menu.getByRole("navigation", { name: "Mobile" });
    const lefts = await nav.evaluate((el) =>
      [...el.querySelectorAll("li, a.b, a.btn")].map((n) => Math.round(n.getBoundingClientRect().left)),
    );
    expect(new Set(lefts.slice(0, -1)).size).toBe(1);
    for (const item of NAV) await expect(nav.getByRole("link", { name: new RegExp(item.name) })).toBeVisible();

    // Sign in and Join the Beta share one row of equal width.
    const signIn = (await nav.getByRole("link", { name: "Sign in" }).boundingBox())!;
    const start = (await nav.getByRole("link", { name: "Join the Beta" }).boundingBox())!;
    expect(Math.round(signIn.y)).toBe(Math.round(start.y));
    expect(Math.abs(signIn.width - start.width)).toBeLessThanOrEqual(1);

    await menu.getByRole("button", { name: "Close menu" }).click();
    await expect(menu).toBeHidden();
  });
});

for (const width of [360, 390, 1280]) {
  test(`hero checks sit on one line, centred, at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(base() + "/");
    const row = page.getByRole("list", { name: "Free to start" });
    const boxes = await row.evaluate((ul) =>
      [...ul.children].map((li) => {
        const r = li.getBoundingClientRect();
        return { top: Math.round(r.top), left: r.left, right: r.right };
      }),
    );
    expect(new Set(boxes.map((b) => b.top)).size).toBe(1);
    expect(Math.max(...boxes.map((b) => b.right))).toBeLessThanOrEqual(width - 16);
    const ul = (await row.boundingBox())!;
    const leftGap = Math.min(...boxes.map((b) => b.left)) - ul.x;
    const rightGap = ul.x + ul.width - Math.max(...boxes.map((b) => b.right));
    expect(Math.abs(leftGap - rightGap)).toBeLessThanOrEqual(2);
  });
}

test("every link on every page leads somewhere", async ({ page, request }) => {
  // Links are the same without motion, and drawing the lights on every page load slows this walk down.
  await page.emulateMedia({ reducedMotion: "reduce" });
  const broken: string[] = [];
  const seen = new Set<string>();
  for (const route of ROUTES) {
    await page.goto(base() + route.path);
    const links = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLAnchorElement>("a[href]")].map((a) => a.getAttribute("href")!),
    );
    for (const href of links) {
      if (href.startsWith("#")) {
        const id = href.slice(1);
        if (!id || !(await page.locator(`[id="${id}"]`).count())) broken.push(`${route.path} → ${href}`);
        continue;
      }
      if (/^(https?:|mailto:)/.test(href)) continue;
      const [path, hash] = href.split("#");
      if (!seen.has(path!)) {
        seen.add(path!);
        const res = await request.get(base() + path, { maxRedirects: 5 });
        if (res.status() >= 400) broken.push(`${route.path} → ${href} (${res.status()})`);
      }
      if (hash && !seen.has(href)) {
        seen.add(href);
        await page.goto(base() + path);
        if (!(await page.locator(`[id="${hash}"]`).count())) broken.push(`${route.path} → ${href} (no #${hash})`);
        await page.goto(base() + route.path);
      }
    }
  }
  expect(broken).toEqual([]);
});

test("the guides page opens every guide, in full rows", async ({ page }) => {
  await page.goto(base() + "/guides");
  for (const guide of GUIDES) {
    const card = page.getByRole("link", { name: `Read the ${guide.industry} Guide` });
    await expect(card).toHaveAttribute("href", guideHref(guide));
    await expect(card.locator("svg")).toBeVisible();
  }
  for (const guide of STARTER_GUIDES) await expect(page.locator("#new-builders").getByRole("link", { name: guide.title })).toHaveAttribute("href", guideHref(guide));
  await page.getByRole("link", { name: "Read the HVAC Guide" }).click();
  await expect(page).toHaveURL(base() + "/guides/hvac-owner-questions");
});

for (const guide of GUIDES) {
  test(`the ${guide.industry} guide has every section and links each number to its source`, async ({ page }) => {
    await page.goto(base() + guideHref(guide));
    const article = page.locator("article");
    await expect(article.getByRole("heading", { level: 2 })).toHaveText([
      ...SECTIONS.map((section, i) => `${i + 1}. ${section.topic}`),
      "Then Pick the Fix.",
      "Sources",
    ]);
    for (const label of ["A Strong Answer", "Dig Deeper If You Hear", "Where to Look First"])
      await expect(article.getByText(label, { exact: true })).toHaveCount(SECTIONS.length);
    await expect(article).not.toContainText("](");
    for (const source of guide.sources) expect(await article.locator(`a[href="${source.href}"]`).count()).toBeGreaterThan(1);
    await expect(page.getByRole("link", { name: /Join the Beta/ }).last()).toHaveAttribute("href", "/start");
  });
}

for (const guide of STARTER_GUIDES) {
  test(`the ${guide.name} guide opens on a phone with every step, source and case study`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(base() + "/guides");
    await page.locator("#new-builders").getByRole("link", { name: guide.title }).click();
    await expect(page).toHaveURL(base() + guideHref(guide));
    const article = page.locator("article");
    await expect(article.getByRole("heading", { level: 2 })).toHaveText([
      ...guide.topics.map((t, i) => `${i + 1}. ${t.topic}`),
      ...(guide.cases ? ["Published Case Studies."] : []),
      guide.fixTitle.join(" "),
      "Sources",
    ]);
    for (const label of ["A Good Sign", "Watch Out For", "Do This First"]) await expect(article.getByText(label, { exact: true })).toHaveCount(5);
    await expect(article).not.toContainText("](");
    for (const source of guide.sources) expect(await article.locator(`a[href="${source.href}"]`).count()).toBeGreaterThan(1);
    const cases = article.getByRole("list", { name: "Case Studies" }).getByRole("listitem");
    await expect(cases).toHaveCount(guide.cases?.length ?? 0);
    for (const [i, c] of (guide.cases ?? []).entries())
      await expect(cases.nth(i).getByRole("link", { name: `Published by ${c.publisher}` })).toHaveAttribute("href", c.href);
  });
}

for (const width of [360, 768, 1280]) {
  test(`guides at ${width}px never scroll sideways`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/guides", ...ALL_GUIDES.map(guideHref)]) {
      await page.goto(base() + path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(width);
    }
  });
}

test("/pricing redirects to the start page during the beta", async ({ page }) => {
  await page.goto(base() + "/pricing");
  expect(new URL(page.url()).pathname).toBe("/start");
});

for (const width of [360, 390, 1280]) {
  test(`footer wordmark shows in full and shines at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(base() + "/");
    const mark = page.locator("[data-wordmark]");
    await mark.scrollIntoViewIfNeeded();
    const box = (await mark.boundingBox())!;
    const footer = (await page.locator("footer").boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(width);
    expect(box.y + box.height).toBeLessThanOrEqual(footer.y + footer.height + 1);
    expect(await mark.evaluate((el) => getComputedStyle(el).animationName)).toBe("wm");
  });
}

/** Visible text whose colour is too close to the background behind it (contrast below 3:1). */
async function faintText(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    type Rgba = [number, number, number, number];
    const parse = (c: string): Rgba | null => {
      const m = c.match(/rgba?\(([^)]+)\)/);
      if (!m?.[1]) return null;
      const [r = "0", g = "0", b = "0", a = "1"] = m[1].split(/[ ,/]+/).filter(Boolean);
      return [Number(r), Number(g), Number(b), Number(a)];
    };
    const lum = ([r = 0, g = 0, b = 0]: number[]): number => {
      const f = (v: number) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    };
    const backdrop = (el: Element | null): Rgba | null => {
      for (let n = el; n; n = n.parentElement) {
        if (getComputedStyle(n).backgroundImage.includes("gradient")) return null;
        const bg = parse(getComputedStyle(n).backgroundColor);
        if (bg && bg[3] > 0.5) return bg;
      }
      return [14, 15, 28, 1];
    };
    const out: string[] = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let t = walker.nextNode(); t; t = walker.nextNode()) {
      const text = (t.textContent ?? "").trim();
      const el = t.parentElement;
      if (!text || !el || el.closest("[aria-hidden='true'], script, style, input")) continue;
      const style = getComputedStyle(el);
      if (style.visibility !== "visible" || el.getClientRects().length === 0) continue;
      if (el.closest("[style*='opacity: 0']")) continue;
      const fg = parse(style.color)!;
      const bg = backdrop(el);
      if (!bg) continue;
      const mix = [0, 1, 2].map((i) => (fg[i] ?? 0) * fg[3] + (bg[i] ?? 0) * (1 - fg[3]));
      const a = lum(mix);
      const b = lum(bg);
      if ((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) < 3) out.push(text.slice(0, 50));
    }
    return out;
  });
}

for (const width of [390, 1280]) {
  test.describe(`text contrast at ${width}px`, () => {
    test.use({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
    for (const path of ROUTES.map((r) => r.path)) {
      test(`${path} has no faint text`, async ({ page }) => {
        await openShown(page, path);
        expect(await faintText(page)).toEqual([]);
      });
    }
  });
}

test("footer links line up with their column headings", async ({ page }) => {
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(base() + "/");
    const indented = await page.evaluate(() =>
      [...document.querySelectorAll("[data-footer-col] a")]
        .filter((a) => parseFloat(getComputedStyle(a).paddingLeft) > 0)
        .map((a) => a.textContent),
    );
    expect(indented).toEqual([]);
  }
});

for (const width of [390, 1280]) {
  test(`switching industry keeps the page where it is at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(base() + "/");
    for (const id of ["hvac", "spa", "law"]) {
      const label = page.locator(`label[for="ind-${id}"]`).last();
      await label.scrollIntoViewIfNeeded();
      const before = (await label.boundingBox())!.y;
      await label.click();
      await expect(page.locator(`#ind-${id}`)).toBeChecked();
      await page.waitForTimeout(150);
      const after = (await label.boundingBox())!.y;
      expect(Math.abs(after - before)).toBeLessThan(5);
    }
  });
}

/** Headings, buttons, tabs, chips and labels whose words are not in Title Case. */
async function notTitleCase(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const small = new Set("a an the and but or nor for so yet as at by in of on to up via per vs".split(" "));
    const sel = "h1, h2, h3, h4, button, a.b, nav a, footer a, .chip, .pk, .ml, label, th, [role=tab]";
    const out = new Set<string>();
    for (const el of document.querySelectorAll<HTMLElement>(sel)) {
      if (el.closest("[aria-hidden='true']") || getComputedStyle(el).textTransform === "uppercase") continue;
      if (el.getClientRects().length === 0) continue;
      const text = el.innerText.replace(/\s+/g, " ").trim();
      if (!text || /@|:\/\//.test(text)) continue;
      const words = text.split(" ");
      const bad = words.some((w, i) => {
        const core = w.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, "");
        if (!core || /^[^A-Za-z]/.test(w.replace(/^["“(]/, ""))) return false;
        // The brand name is written in lowercase on purpose.
        if (core === "prepwon" || core === "prepwon's") return false;
        if (i > 0 && small.has(core.toLowerCase()) && !/[.:?!]$/.test(words[i - 1] ?? "")) return false;
        return core.split("-").some((part) => part.length > 0 && part[0] !== part[0]!.toUpperCase());
      });
      if (bad) out.add(text.slice(0, 60));
    }
    return [...out];
  });
}

for (const path of ROUTES.map((r) => r.path)) {
  test(`${path} headings, buttons and labels are in Title Case`, async ({ page }) => {
    await openShown(page, path);
    expect(await notTitleCase(page)).toEqual([]);
  });
}

for (const width of [360, 390]) {
  test.describe(`no sideways scrolling at ${width}px`, () => {
    test.use({ viewport: { width, height: 844 } });
    for (const path of ROUTES.map((r) => r.path)) {
      test(`${path} fits the screen`, async ({ page }) => {
        await openShown(page, path);
        const wide = await page.evaluate(() => {
          const out: string[] = [];
          if (document.documentElement.scrollWidth > window.innerWidth) out.push("page");
          for (const el of document.querySelectorAll<HTMLElement>("body *")) {
            const o = getComputedStyle(el).overflowX;
            if ((o === "auto" || o === "scroll") && el.scrollWidth > el.clientWidth + 1) {
              out.push(`${el.tagName.toLowerCase()}: ${(el.innerText || "").trim().slice(0, 40)}`);
            }
          }
          return out;
        });
        expect(wide).toEqual([]);
      });

      test(`${path} keeps text inside its cards`, async ({ page }) => {
        await openShown(page, path);
        const spilled = await page.evaluate(() => {
          const out: string[] = [];
          for (const el of document.querySelectorAll<HTMLElement>("body *")) {
            if (el.children.length || !(el.innerText || "").trim()) continue;
            const r = el.getBoundingClientRect();
            if (!r.width || !r.height) continue;
            let card = el.parentElement;
            while (card && !(parseFloat(getComputedStyle(card).borderRightWidth) > 0 && parseFloat(getComputedStyle(card).borderLeftWidth) > 0)) card = card.parentElement;
            if (!card || card === document.body) continue;
            const c = card.getBoundingClientRect();
            if (r.right > c.right + 1 || r.left < c.left - 1) out.push(el.innerText.trim().slice(0, 40));
          }
          return out;
        });
        expect(spilled).toEqual([]);
      });
    }
  });
}

test("home report section walks through five sources and lights the report row each fills", async ({ page }) => {
  await openShown(page, "/");
  const frames = page.locator(".x-dental [data-src-frame]");
  await expect(frames).toHaveCount(5);
  const all = await page.locator(".x-dental [data-src-frame] > div:first-child b").allInnerTexts();
  expect(all).toEqual(["Their Website", "Their Prices", "Their Reviews", "Dental Practice Industry Data", "Your Services"]);
  await expect(page.locator(".x-dental .src-hl")).toHaveCount(4 * 2 + 1);
});

test("Who It's For speaks only to automation and AI agencies", async ({ page }) => {
  await openShown(page, "/who-its-for");
  for (const id of ["agencies", "voice", "solo", "teams"]) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
  await expect(page.getByRole("heading", { name: /Not Every Gap Needs AI\./ })).toBeVisible();
  const tags = await page.locator("main").getByText(/^(Fixed Steps|AI Step)$/).allInnerTexts();
  expect(tags).toContain("Fixed Steps");
  expect(tags).toContain("AI Step");
  const text = (await page.locator("main").innerText()).toLowerCase();
  expect(text).not.toContain("ai agent agenc");
  for (const old of ["founder-led", "advisors", "chambers", "consultants", "small sales teams"]) {
    expect(text, `page still mentions ${old}`).not.toContain(old);
  }
  await openShown(page, "/");
  const home = (await page.locator("main").innerText()).toLowerCase();
  for (const old of ["founder-led", "advisors", "chambers"]) {
    expect(home, `home still mentions ${old}`).not.toContain(old);
  }
});

test("app addresses on this domain forward to the app", async ({ request }) => {
  for (const [from, to] of [
    ["/sign-in?website=acme.com", `${APP}/sign-in?website=acme.com`],
    ["/app", `${APP}/app`],
    ["/app/calls", `${APP}/app/calls`],
  ]) {
    const res = await request.get(base() + from, { maxRedirects: 0 });
    expect(res.status()).toBe(307);
    expect(res.headers().location).toBe(to);
  }
});

test("every playbook card types its price in", async ({ page }) => {
  await page.goto(base() + "/");
  const cards = page.locator("#playbooks").getByTestId("playbook-card").filter({ visible: true });
  const count = await cards.count();
  expect(count).toBeGreaterThan(1);
  for (let i = 0; i < count; i++) {
    const price = cards.nth(i).locator(".typ");
    await expect(price).toHaveText(/^\$[\d,]+ (\/ mo|once)$/);
    await expect(price).toHaveCSS("animation-name", "typ");
  }
});

test("the hero's co-pilot line shows the Zoom, Meet and Teams logos", async ({ page }) => {
  await page.goto(base() + "/");
  const line = page.getByRole("link", { name: /live co-pilot for/i });
  await expect(line).toHaveAccessibleName("New: live co-pilot for Zoom, Meet and Teams");
  const logos = line.locator("img");
  await expect(logos).toHaveCount(3);
  for (const img of await logos.all()) {
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});

test("on a phone the co-pilot line breaks only before the app names", async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(base() + "/");
  const line = page.getByRole("link", { name: /live co-pilot for/i });
  const tops = await line.locator("img").evaluateAll((imgs) => imgs.map((i) => Math.round(i.getBoundingClientRect().top)));
  expect(new Set(tops).size).toBe(1);
  await page.close();
});

test("the HubSpot setup guide is linked, shows its pictures and opens HubSpot's card in the app", async ({ page }) => {
  await openShown(page, "/integrations");
  await page.getByRole("link", { name: "HubSpot Setup Guide" }).click();
  await expect(page).toHaveURL(base() + "/integrations/hubspot");
  const pictures = page.locator("article img");
  await expect(pictures).toHaveCount(4);
  for (const picture of await pictures.all()) {
    await picture.scrollIntoViewIfNeeded();
    await expect.poll(() => picture.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
  await expect(page.locator("article").getByRole("link", { name: "prepwon", exact: true })).toHaveAttribute("href", `${APP}/app/connections?open=hubspot`);
});

test("every section named beside a policy or guide is on its page", async ({ page }) => {
  for (const path of ["/privacy", "/terms", "/integrations/hubspot"]) {
    await page.goto(base() + path);
    const hrefs = await page.getByRole("navigation", { name: "On This Page" }).getByRole("link").evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
    expect(hrefs.length).toBeGreaterThan(5);
    for (const href of hrefs) await expect(page.locator(`article ${href}`)).toHaveCount(1);
  }
});

for (const path of ["/", "/product"]) {
  for (const width of [390, 768, 1280]) {
    test(`${path} at ${width}px: the desktop app section fits and offers no download yet`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await openShown(page, path);
      const section = page.locator("#desktop-app");
      await expect(section.getByRole("heading", { name: /A Desktop App, Too\./ })).toBeVisible();
      await expect(section.getByText("Coming Soon", { exact: true })).toBeVisible();
      const systems = section.locator("[data-coming-soon] li");
      await expect(systems).toHaveText(["Windows", "Mac"]);
      for (const logo of await systems.locator("img").all()) {
        await logo.scrollIntoViewIfNeeded();
        await expect.poll(() => logo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
      }
      // No release can be downloaded, so nothing here may look like one.
      await expect(section.getByRole("link")).toHaveCount(0);
      const picture = (await section.locator("[data-desktop-picture]").boundingBox())!;
      const spill = await section.locator("[data-desktop-picture] *").evaluateAll((els) => Math.max(...els.map((el) => el.getBoundingClientRect().right)));
      expect(spill).toBeLessThanOrEqual(picture.x + picture.width);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    });
  }
}

test("the footer and the Product menu lead to the desktop app", async ({ page }) => {
  await page.goto(base() + "/integrations");
  await expect(page.locator("footer").getByRole("link", { name: "Desktop App" })).toHaveAttribute("href", "/product#desktop-app");
  const nav = page.locator("header nav").first();
  await nav.getByRole("button", { name: "Product", exact: true }).click();
  await nav.getByRole("link", { name: /^Desktop App/ }).click();
  await expect(page).toHaveURL(base() + "/product#desktop-app");
  await expect(page.locator("#desktop-app")).toBeInViewport();
});
