import type { Lever } from "@/components/home/industries";

/**
 * Every starter playbook a new prepwon account gets: the fixes an agency can sell and the
 * industries it can sell to. Copied from the app's shared library
 * (hamchowderr/prepwon, packages/domain/src/library.ts, SERVICE_TEMPLATES and
 * PLAYBOOK_TEMPLATES, commit 1aeb4f7). Update both together. No prices: each agency sets its own.
 */

export type Fix = { name: string; lever: Lever; does: string };

export const FIXES: Fix[] = [
  { name: "Speed to Lead", lever: "conversion", does: "Replies to every new enquiry within minutes and books the next step." },
  { name: "Missed-Call Text Back", lever: "leads", does: "Texts anyone whose call was missed, with a link to book." },
  { name: "Voice Agent", lever: "leads", does: "Answers calls after hours and when lines are busy, and books the appointment." },
  { name: "Online Booking", lever: "conversion", does: "Lets a visitor pick a time without waiting for a call back." },
  { name: "Quote Follow-Up", lever: "conversion", does: "Follows up every open quote until it gets a yes or a no." },
  { name: "Past-Customer Reactivation", lever: "transactions", does: "Brings past customers and old leads back with a reason to buy again." },
  { name: "Rebooking Reminders", lever: "transactions", does: "Reminds customers when their next visit or service is due." },
  { name: "Review Requests", lever: "leads", does: "Asks every happy customer for a review at the right moment." },
  { name: "Tiered Options", lever: "average sale", does: "Shows good, better and best choices with every price." },
  { name: "CRM and Reporting", lever: "margin", does: "Puts every lead and sale in one place with a weekly report." },
  { name: "Admin Automation", lever: "margin", does: "Removes typing the same data into several tools." },
  { name: "Custom AI Agent", lever: "margin", does: "Takes over one repeated task the team does by hand today." },
];

/** Industries with a starter playbook: the usual numbers for that kind of business. */
export const INDUSTRY_PLAYBOOKS: string[] = [
  "Roofing",
  "HVAC",
  "Plumbing",
  "Pest Control",
  "Med Spa",
  "Dental Practice",
  "Physical Therapy",
  "Personal Injury Law",
  "Mortgage Broker",
  "Real Estate Agent",
  "Medical Clinic",
  "Gym",
  "Restaurant",
  "Property Management",
  "Moving Company",
  "Car Detailing",
  "Trucking",
  "Cleaning Service",
  "Roadside Assistance",
  "Salon",
  "General Contractor",
  "Law Firm",
  "Online Service Business",
];

/** The five numbers in formula order, with the fixes for each. */
export const LEVER_ORDER: { lever: Lever; label: string }[] = [
  { lever: "leads", label: "Leads" },
  { lever: "conversion", label: "Conversion" },
  { lever: "transactions", label: "Transactions" },
  { lever: "average sale", label: "Average Sale" },
  { lever: "margin", label: "Margin" },
];

export function fixesFor(lever: Lever): Fix[] {
  return FIXES.filter((f) => f.lever === lever);
}
