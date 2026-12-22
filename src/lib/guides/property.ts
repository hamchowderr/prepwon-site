import { KeyRound } from "lucide-react";
import type { Guide } from "./types";

export const PROPERTY: Guide = {
  slug: "property-management-owner-questions",
  industry: "Property Management",
  icon: KeyRound,
  title: "Five Questions to Ask a Property Management Owner",
  card: "*Property Manager.*",
  description:
    "What to ask a property management owner before you suggest a fix: doors, landlord leads, undecided landlords, clients who leave and past tools.",
  intro:
    "Tenant calls and repair requests are easy to see, so they are easy to pitch. The client is the landlord. The gap may be a landlord lead nobody called back, or doors that leave as fast as new ones arrive.",
  heardFrom: "property management owners",
  questions: [
    {
      ask: "How many doors do you manage, and how many different landlords is that?",
      body: [
        "A firm with many landlords who own one house each has a lot of people to keep happy. A firm with a few large accounts has a lot to lose if one goes.",
        "Then ask whether the plan is to grow, or to earn more from the doors they have.",
      ],
      figure: {
        kind: "pair",
        items: [
          { name: "Many Small Landlords", value: "More Calls", line: "Updates and approvals for one house at a time" },
          { name: "A Few Large Accounts", value: "More Risk", line: "One goodbye takes many doors" },
        ],
        caption: "Say “landlord” for their client, so “owner” stays clear.",
      },
      strong: "Knows both numbers, and has a target.",
      deeper: "Knows doors only, or “anything, anywhere.”",
      look: "Doors and landlords by type of property, and what each door brings in per month with all fees.",
    },
    {
      ask: "What happens when a landlord fills in your form at seven at night?",
      body: [
        "A landlord with an empty house often contacts several firms. An older study of more than 3,000 management companies found an average reply time of [39 hours](reply).",
      ],
      figure: {
        kind: "list",
        title: "Test It Before the Call",
        rows: ["Send the landlord form after hours", "Look for a way to book a call", "Listen to the after-hours message"],
        caption: "39 hours was the average reply in one study, published by Buildium.",
      },
      strong: "A reply in minutes, from a named person.",
      deeper: "“Someone gets to it in the morning.”",
      look: "The path a landlord takes, separate from the one tenants take. A landlord lead shouldn't wait behind repair calls.",
    },
    {
      ask: "What happens to a landlord who says “maybe in six months”?",
      body: [
        "Landlords decide slowly. One firm measured the 109 owners it signed in a year. The middle one took [43 days](days), the average was 19 weeks, and 40% would have been missed by looking only at leads from the last 60 days.",
      ],
      figure: {
        kind: "share",
        value: "40%",
        label: "of signed owners were leads older than 60 days",
        on: 40,
        total: 100,
        caption: "One firm, 109 signed owners.",
      },
      strong: "Regular contact on a schedule, for months.",
      deeper: "It stays in an inbox.",
      look: "Every landlord lead from the last year that never got a yes or a no. A contact schedule is a fixed step and needs no AI.",
    },
    {
      ask: "Last year, how many doors came on, and how many left?",
      body: [
        "Losses are a share of all doors, so they grow with the firm. The first benchmark study in the trade put the average at [25% a year](churn).",
        "Then ask why they left. Among rental owners surveyed in 2024, [42% of those who stopped](leave) using a manager named falling service.",
      ],
      figure: {
        kind: "share",
        value: "25%",
        label: "of doors lost in a year, on average",
        on: 5,
        total: 20,
        caption: "Under 15% is great, according to the adviser who shared the study.",
      },
      strong: "Both numbers, with reasons, and planned home sales counted apart.",
      deeper: "Only new doors, or “they all just sold.”",
      look: "The last repair, from the first call to the bill. Who told the tenant, and who told the landlord?",
    },
    {
      ask: "Which tools do you pay for now, and where does your team still type things twice?",
      body: [
        "One owner weighs three things with any new tool: another monthly bill, staff entering data twice, and whether it connects to what they have. Ask this before you describe anything you build.",
      ],
      figure: { kind: "agree", number: "Landlord calls booked per week", seenIn: "Their own calendar" },
      strong: "A known list, and a clear view of what each tool does.",
      deeper: "“That's just the job.”",
      look: "One number the owner can check without you. Agree on it, then report that number.",
    },
  ],
  fix: [
    "You should now know whether the firm loses landlords before they sign or after. Those are two different fixes, and tenant calls may be neither.",
    "Leave room in the price. A 2022 study put average profit in the trade at [11%](profit), and top firms at 32%. Leave questions about fees to the firm and its lawyer.",
  ],
  sources: [
    { key: "reply", href: "https://www.buildium.com/blog/faster-online-lead-follow-up/", name: "Lead Follow-Up, Buildium", note: "LeadSimple study of more than 3,000 management companies. An older article." },
    { key: "days", href: "https://peter.beehiiv.com/p/peter-lohmann-s-newsletter-issue-166", name: "Peter Lohmann's Newsletter, Issue 166", note: "Days to sign 109 owners at one firm." },
    { key: "churn", href: "https://fourandhalf.com/customer-churn/", name: "Customer Churn, Fourandhalf", note: "Average doors lost in a year, from the trade's first benchmark study." },
    { key: "leave", href: "https://www.leadsimple.com/pm-trends-report", name: "Property Management Trends Report 2024, LeadSimple", note: "More than 750 US rental owners." },
    { key: "profit", href: "https://www.appfolio.com/blog/drive-profitability-6-key-metrics", name: "Profitability Metrics, AppFolio", note: "ProfitCoach benchmarking study: average and top firms." },
  ],
};
