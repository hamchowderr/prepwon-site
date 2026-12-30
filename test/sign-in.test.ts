import { describe, expect, it } from "vitest";
import { BETA_QUESTIONS, normalizeEmail, normalizeWebsite, signInHref, validateStart } from "@/lib/sign-in";

describe("beta form choices", () => {
  it("lists automation and AI agencies as one kind of builder", () => {
    const builds = BETA_QUESTIONS.find((q) => q.name === "builds")!.choices.map((c) => c.label);
    expect(builds.filter((label) => /automation/i.test(label))).toEqual(["Automation & AI Agency"]);
  });

  it("offers six kinds of builder, Other last, and sends the new ones to the app", () => {
    const choices = BETA_QUESTIONS.find((q) => q.name === "builds")!.choices;
    expect(choices).toHaveLength(6);
    expect(choices.at(-1)!.label).toBe("Other");
    for (const builds of ["website-crm-agency", "other"]) {
      const params = new URL(signInHref({ email: "rep@acme.com", website: "acme.com", builds, calls: "1-5", crm: "none" })).searchParams;
      expect(params.get("builds")).toBe(builds);
    }
  });
});

describe("normalizeWebsite", () => {
  it("drops the scheme and trailing slashes and lower-cases the host", () => {
    expect(normalizeWebsite("  https://Acme.COM/ ")).toBe("acme.com");
    expect(normalizeWebsite("http://www.Acme.com//")).toBe("www.acme.com");
  });

  it("keeps the case of a path", () => {
    expect(normalizeWebsite("HTTPS://Acme.com/About/Us")).toBe("acme.com/About/Us");
  });

  it("returns an empty string for blank input", () => {
    expect(normalizeWebsite("   ")).toBe("");
  });
});

describe("normalizeEmail", () => {
  it("trims and lower-cases", () => {
    expect(normalizeEmail("  Rep@Acme.COM ")).toBe("rep@acme.com");
  });
});

describe("validateStart", () => {
  it("accepts a website and work email", () => {
    expect(validateStart({ website: "https://acme.com", email: "rep@acme.com" })).toEqual({});
  });

  it("asks for both fields when empty", () => {
    const errors = validateStart({ website: "", email: " " });
    expect(errors.website).toMatch(/Enter your company's website/);
    expect(errors.email).toMatch(/Enter your work email/);
  });

  it("rejects a website with no dot and an email with no domain", () => {
    const errors = validateStart({ website: "acme", email: "rep@acme" });
    expect(errors.website).toMatch(/doesn't look like a website/);
    expect(errors.email).toMatch(/doesn't look like an email/);
  });

  it("checks only the website when the form does not ask for an email", () => {
    expect(validateStart({ website: "acme.com", email: "" }, { email: false })).toEqual({});
    expect(validateStart({ website: "", email: "" }, { email: false })).toEqual({
      website: "Enter your company's website, like yourcompany.com.",
    });
  });
});

describe("signInHref", () => {
  it("builds the app's sign-in address with normalized, encoded email and website", () => {
    const href = signInHref({ email: " Rep+Calls@Acme.com ", website: "https://Acme.com/" });
    expect(href).toBe("https://app.prepwon.com/sign-in?email=rep%2Bcalls%40acme.com&website=acme.com&join=1");
    const params = new URL(href).searchParams;
    expect(params.get("email")).toBe("rep+calls@acme.com");
    expect(params.get("website")).toBe("acme.com");
    expect(params.get("join")).toBe("1");
  });

  it("passes on a friend's share code, and drops one that isn't a code", () => {
    const fields = { email: "rep@acme.com", website: "acme.com" };
    expect(new URL(signInHref(fields, " ABC23456 ")).searchParams.get("ref")).toBe("abc23456");
    expect(new URL(signInHref(fields, "x")).searchParams.has("ref")).toBe(false);
    expect(new URL(signInHref(fields, "<script>")).searchParams.has("ref")).toBe(false);
  });

  it("leaves the email out when none was given", () => {
    expect(signInHref({ email: " ", website: "https://Acme.com/" })).toBe("https://app.prepwon.com/sign-in?website=acme.com&join=1");
  });
});

describe("the beta questions", () => {
  const filled = { website: "acme.com", email: "rep@acme.com" };
  it("asks for each one on /start, and not on the home form", () => {
    expect(validateStart(filled, { email: true, questions: true })).toEqual({
      builds: "Pick one.",
      calls: "Pick one.",
      crm: "Pick one.",
    });
    expect(validateStart(filled, { email: true })).toEqual({});
    expect(validateStart({ ...filled, builds: "solo-builder", calls: "21+", crm: "made-up" }, { email: true, questions: true })).toEqual({
      crm: "Pick one.",
    });
  });

  it("sends listed answers to the app and leaves out the rest", () => {
    const params = new URL(signInHref({ ...filled, builds: "solo-builder", calls: "21+", crm: "made-up" })).searchParams;
    expect(params.get("builds")).toBe("solo-builder");
    expect(params.get("calls")).toBe("21+");
    expect(params.has("crm")).toBe(false);
  });
});
