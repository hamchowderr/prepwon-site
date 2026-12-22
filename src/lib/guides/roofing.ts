import { House } from "lucide-react";
import type { Guide } from "./types";

export const ROOFING: Guide = {
  slug: "roofing-owner-questions",
  industry: "Roofing",
  icon: House,
  title: "Five Questions to Ask a Roofing Owner",
  card: "Roofing *Owner.*",
  description:
    "What to ask a roofing owner before you suggest a fix: insurance or retail work, new leads, unsigned quotes, past customers and past tools.",
  intro:
    "More leads is the usual offer to a roofer. Leads may be the problem. So may calls nobody answers from a roof, quotes that go quiet, or insurance money that arrives months after the crew was paid.",
  heardFrom: "roofing owners",
  questions: [
    {
      ask: "Roughly how much of your work is insurance, and how much does the homeowner pay for?",
      body: [
        "This decides the rest of the call. Insurance work follows storms and waits on claims. Retail work waits on a homeowner's decision.",
        "Then ask about repairs. In 2025 insurance claims data, the average replacement was [$17,631](verisk) and the average repair was $4,699.",
      ],
      figure: {
        kind: "pair",
        items: [
          { name: "A Replacement", value: "$17,631", line: "Average in insurance claims, 2025" },
          { name: "A Repair", value: "$4,699", line: "Average in insurance claims, 2025" },
        ],
        caption: "Retail prices differ. Ask for this company's own two numbers.",
      },
      strong: "A clear split, and which kind of work earns more.",
      deeper: "“Whatever comes in.”",
      look: "The last ten jobs: who paid, what kind of work it was, and how long the money took.",
    },
    {
      ask: "When someone calls and you're on a roof, what happens?",
      body: [
        "Then ask: “Of the last ten people who reached out, how many got an appointment?”",
        "Owners often count leads and appointments as the same thing. At one coaching event, owners who called their own companies found broken forms and phones nobody answered.",
      ],
      figure: {
        kind: "list",
        title: "Check These Before the Call",
        rows: ["Does the website form work?", "Can a visitor pick a time?", "Do reviews mention no call back?"],
        caption: "We found no solid published answer rate for roofers.",
      },
      strong: "A named person answers, with a backup, and the ten are counted.",
      deeper: "“I call them back when I can.”",
      look: "The step between a lead and a booked inspection. A text back after a missed call is a fixed step and needs no AI.",
    },
    {
      ask: "What happens to the quotes that go quiet?",
      body: [
        "Most homeowners compare. In a 2024 survey, [about 67%](quotes) said they were most likely to gather three quotes before they chose a roofer. A quiet quote may only mean they are still waiting for the third.",
      ],
      figure: {
        kind: "share",
        value: "67%",
        label: "of homeowners would most likely gather three quotes",
        on: 67,
        total: 100,
        caption: "Ask who calls while the homeowner is still comparing.",
      },
      strong: "Set follow-ups with dates, and a signing rate for each rep.",
      deeper: "It's up to each rep, or they only know revenue.",
      look: "Unsigned quotes from the last year. One owner wrote to an old prospect a year later and signed the roof that week.",
    },
    {
      ask: "After the roof is on, when does the customer next hear from you?",
      body: [
        "Few people buy a second roof from the same company. The value of a past customer is repairs and the neighbors they tell. In a 2026 survey, [74% of homeowners](word) named word of mouth as a way they find a roofer.",
      ],
      figure: {
        kind: "share",
        value: "74%",
        label: "of homeowners find roofers by word of mouth",
        on: 74,
        total: 100,
        caption: "Ask how a happy customer gets asked for a referral.",
      },
      strong: "A set check-in, and a review or referral request with an owner's name on it.",
      deeper: "Only if there is a leak.",
      look: "Finished jobs with no review and no contact since. A roof check message on a set date is a simple place to begin.",
    },
    {
      ask: "What have you paid for to get more work, and which of it turned into signed jobs?",
      body: [
        "Roofers hear a lot of pitches. The complaints we heard were about lead counts padded with spam calls and software the crew never used. Ask this before you describe anything you build.",
      ],
      figure: { kind: "agree", number: "Inspections booked per week", seenIn: "Their own calendar" },
      strong: "Spending tied to signed jobs, source by source.",
      deeper: "“Google, I think”, or a lead count and nothing after it.",
      look: "One number the owner can check without you. Agree on it, then report that number.",
    },
  ],
  fix: [
    "You should now know whether the gap is before the appointment, after the quote, or after the roof is finished. Suggest one fix for that gap.",
    "Ask about cash too. On insurance work, extra payments can arrive months after the crew and the supplier are paid, so a busy roofer may still be short this month.",
  ],
  sources: [
    { key: "verisk", href: "https://s29.q4cdn.com/767340216/files/doc_news/Roofing-Reality-Check-Risk-Is-Rising-Even-in-Quiet-Storm-Years-2026.pdf", name: "Roofing Reality Check, Verisk", note: "Average replacement and repair cost in insurance claims, 2025." },
    { key: "quotes", href: "https://www.roofingcontractor.com/articles/99160-homeowner-survey", name: "Homeowner Survey, Roofing Contractor", note: "How many quotes homeowners gather; 2024." },
    { key: "word", href: "https://www.roofingcontractor.com/articles/101716-5-things-roofing-contractors-want-to-know-about-rcs-2026-homeowner-survey", name: "2026 Homeowner Survey, Roofing Contractor", note: "How homeowners find a roofer." },
  ],
};
