import { SprayCan } from "lucide-react";
import type { Guide } from "./types";

export const CLEANING: Guide = {
  slug: "cleaning-owner-questions",
  industry: "Cleaning",
  icon: SprayCan,
  title: "Five Questions to Ask a Cleaning Company Owner",
  card: "Cleaning *Owner.*",
  description:
    "What to ask a cleaning company owner before you suggest a fix: homes or businesses, new inquiries, open quotes, lost clients and past tools.",
  intro:
    "The phone may not be the problem at a cleaning company. Many owners we studied had work they couldn't staff. Bringing in more calls when there is nobody to send only makes the wait longer.",
  heardFrom: "cleaning company owners",
  questions: [
    {
      ask: "Is your work mostly homes, mostly businesses, or both?",
      body: [
        "These are two businesses. A home pays for each visit and decides quickly. An office or clinic pays a monthly bill, asks for a bid, and often signs a contract.",
        "Then ask: “How much of last month was recurring, and how much was one-time?”",
      ],
      figure: {
        kind: "pair",
        items: [
          { name: "Homes", value: "Per Visit", line: "Quick to decide, and quick to leave" },
          { name: "Businesses", value: "Per Month", line: "A bid, a contract, and a longer wait to be paid" },
        ],
        caption: "Ask for the split by revenue, and keep the two apart.",
      },
      strong: "Knows the split by revenue, and what recurs.",
      deeper: "“Whatever comes in”, or only total sales.",
      look: "Last month's invoices, sorted into homes and businesses, then into recurring and one-time.",
    },
    {
      ask: "If ten good customers called today, who would answer, and could you clean for them next week?",
      body: [
        "The second half tells you whether customers or cleaners are the limit. MaidCentral, which makes software for cleaning companies, puts technician turnover among its customers at [around 130% a year](kpis).",
      ],
      figure: {
        kind: "list",
        title: "If the Answer Is No",
        rows: ["How many of the last ten hires stayed?", "Who screens the applicants?", "How soon does a new hire start?"],
        caption: "Turnover among one software company's customers: around 130% a year.",
      },
      strong: "Yes, with open slots and a named person on the phone.",
      deeper: "“I'd have to turn them away.”",
      look: "Hiring steps, if staff are the limit. Sorting applications and booking interviews are fixed steps and need no AI.",
    },
    {
      ask: "Of the last ten quotes, how many said yes? Who went back to the rest?",
      body: [
        "One commercial cleaning veteran said most bidders stop at the first no. A high yes rate deserves a question too: if eight in ten say yes, the price may be low.",
        "Ask who can give a price. In a small company it is often only the owner, when free.",
      ],
      figure: {
        kind: "list",
        title: "Follow One Quote",
        rows: ["Who gave the price, and how fast?", "When was the first follow-up?", "When will someone try again?"],
        caption: "We found no solid published close rate for cleaning.",
      },
      strong: "About half, with set dates to go back to the others.",
      deeper: "“They'll call if they want it.”",
      look: "Quotes from the last three months with no answer, and business bids that come up for renewal.",
    },
    {
      ask: "How many clients did you lose last month, and what did they say?",
      body: [
        "New customers can hide the ones who leave. MaidCentral's customers lost roughly [5% to 7.5% a month](kpis). At 5%, a company with 200 homes has to replace 10 every month before it grows.",
      ],
      figure: {
        kind: "share",
        value: "10",
        label: "of 200 homes to replace each month at 5% lost",
        on: 1,
        total: 20,
        caption: "Each dot is ten homes. The software company's range was 5% to 7.5%.",
      },
      strong: "A count, the monthly value, and the reasons.",
      deeper: "“Hardly any”, with no count.",
      look: "How the owner finds out that a clean went badly. A message the same day catches it before the cancellation does.",
    },
    {
      ask: "What have you set up to save time, and are you still using it?",
      body: [
        "One owner compared replacing the scheduling software to open heart surgery. Ask what is already running and what has to stay. Then ask what the owner still does by hand at night or on Sundays.",
      ],
      figure: { kind: "agree", number: "Recurring clients at month end", seenIn: "Their own schedule" },
      strong: "Names one or two tasks, and knows which tools stay.",
      deeper: "“Everything”, or a tool they pay for and don't open.",
      look: "One number the owner can check without you. Agree on it, then report that number.",
    },
  ],
  fix: [
    "You should now know whether the company is short of customers, cleaners or clients who stay. Only the first one is fixed by more calls.",
    "Leave room in the price. Cleaners' pay alone was around [41% to 42%](kpis) of revenue among MaidCentral's customers, before any other cost.",
  ],
  sources: [
    { key: "kpis", href: "https://maidcentral.com/2026/04/08/cleaning-business-kpis/", name: "Cleaning Business KPIs, MaidCentral", note: "Turnover, lost customers and payroll among companies that use MaidCentral; April 2026." },
  ],
};
