import { SIGN_IN_HREF } from "./site";

/**
 * The start forms send people to the app's sign-in page with what they typed
 * and join=1. prepwon is a closed beta: the app puts a new email on the
 * waitlist, and sends an approved one its sign-in code.
 */
export type StartFields = { email: string; website: string };

/** What a start form asks for: the home hero asks only for the website. */
export type StartAsk = { email: boolean };

/** Trim, drop the scheme and trailing slash, lower-case the host: "https://Acme.com/" -> "acme.com". */
export function normalizeWebsite(input: string): string {
  let site = input.trim();
  site = site.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "");
  site = site.replace(/\/+$/, "");
  const slash = site.indexOf("/");
  const host = slash === -1 ? site : site.slice(0, slash);
  const rest = slash === -1 ? "" : site.slice(slash);
  return host.toLowerCase() + rest;
}

export function normalizeEmail(input: string): string {
  return input.trim().toLowerCase();
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const HOST = /^[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i;

export type StartErrors = Partial<Record<keyof StartFields, string>>;

/** Messages say what is wrong and how to fix it. Empty object means valid. */
export function validateStart(
  fields: StartFields,
  ask: StartAsk = { email: true },
): StartErrors {
  const errors: StartErrors = {};
  const website = normalizeWebsite(fields.website);
  const email = normalizeEmail(fields.email);
  if (!website)
    errors.website = "Enter your company's website, like yourcompany.com.";
  else if (!HOST.test(website))
    errors.website = "That doesn't look like a website. Try yourcompany.com.";
  if (!ask.email) return errors;
  if (!email) errors.email = "Enter your work email so we can tell you when your spot opens.";
  else if (!EMAIL.test(email))
    errors.email = "That doesn't look like an email. Try you@yourcompany.com.";
  return errors;
}

/** A friend's share code from a waitlist link (?ref=), or "" when it isn't one. */
export function shareCode(input: string | null | undefined): string {
  const code = (input ?? "").trim().toLowerCase();
  return /^[a-z0-9]{6,16}$/.test(code) ? code : "";
}

/**
 * The app's /sign-in?email=..&website=..&join=1 with the values normalized and
 * URL-encoded; an empty email is left out. `ref` (a friend's share code from
 * this page's ?ref=) moves that friend up the waitlist when this email joins.
 */
export function signInHref(fields: StartFields, ref = ""): string {
  const email = normalizeEmail(fields.email);
  const params = new URLSearchParams(email ? { email } : {});
  params.set("website", normalizeWebsite(fields.website));
  params.set("join", "1");
  const code = shareCode(ref);
  if (code) params.set("ref", code);
  return `${SIGN_IN_HREF}?${params.toString()}`;
}
