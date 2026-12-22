import { Wrench } from "lucide-react";
import type { Guide } from "./types";

export const TRADES: Guide = {
  slug: "contractor-owner-questions",
  industry: "Trades and Contractors",
  icon: Wrench,
  title: "Five Questions to Ask a Contractor",
  card: "*Contractor.*",
  description:
    "What to ask a plumber, pest control owner or remodeler before you suggest a fix: small jobs or projects, calls, open estimates, repeat work and past tools.",
  intro:
    "A plumber, a pest control company and a remodeler all get called contractors, and each has a different gap. A phone fix may suit the first, and miss the profit the third one loses between the quote and the finished job.",
  heardFrom: "plumbing, pest control and remodeling owners",
  questions: [
    {
      ask: "What's a typical job worth, and what's a big one?",
      body: [
        "One average hides two businesses. A repair is urgent and decided on the phone. A project takes weeks to sell. Homeowners spent a median of [$500 on plumbing fixtures](census) and $8,000 on a kitchen remodel in the Census Bureau's 2023 figures, which include work they did themselves.",
      ],
      figure: {
        kind: "pair",
        items: [
          { name: "Plumbing Fixtures", value: "$500", line: "Median homeowner spend" },
          { name: "A Kitchen Remodel", value: "$8,000", line: "Median homeowner spend" },
        ],
        caption: "Both include do-it-yourself work, so a contractor's own prices run higher.",
      },
      strong: "Splits small jobs from projects.",
      deeper: "One round guess for everything.",
      look: "The last ten jobs, with the price quoted and what was left at the end.",
    },
    {
      ask: "When someone calls and you're all on jobs, what happens?",
      body: [
        "In ServiceTitan's June 2022 data, plumbing companies booked [43% of calls](booking). Shops in any trade with fewer than five technicians booked 24%.",
        "Ask what the owner's week looks like too. In a small shop the same person schedules, quotes and does the work.",
      ],
      figure: {
        kind: "share",
        value: "43%",
        label: "of calls booked by plumbing companies",
        on: 43,
        total: 100,
        caption: "Shops in any trade with fewer than five technicians booked 24%.",
      },
      strong: "Someone answers and books.",
      deeper: "“I call back tonight.”",
      look: "Calls by hour for one week. A text back after a missed call is a fixed step and needs no AI.",
    },
    {
      ask: "After you give a price and they don't say yes, what happens next?",
      body: [
        "Owners in all three trades described this gap. One homeowner got a $12,000 quote on carbon paper, and nobody ever called again.",
        "Then ask how many quotes turn into jobs. “Nearly all” may mean the prices are low.",
      ],
      figure: {
        kind: "list",
        title: "Follow One Estimate",
        rows: ["Who wrote it, and when?", "Did anyone call after?", "Does anyone know why it stalled?"],
        caption: "We found no solid published close rate for these trades.",
      },
      strong: "A set follow-up with dates, and a rate by source.",
      deeper: "“They'll call if they want it.”",
      look: "Estimates from the last 90 days with no answer, largest first.",
    },
    {
      ask: "How do past customers, or people who send you work, hear from you?",
      body: [
        "It depends on the trade. Pest control lives on plans: recurring work was [74% of income](pest) in a 2025 study of 246 firms, so ask how many customers left in the last year. A remodeler's repeat work comes through designers and realtors.",
      ],
      figure: {
        kind: "share",
        value: "74%",
        label: "of pest control income is recurring",
        on: 74,
        total: 100,
        caption: "246 firms, 2025. Plumbers and remodelers should expect far less.",
      },
      strong: "A dated list, and a reason to call.",
      deeper: "“They know where we are.”",
      look: "Past customers with no contact in a year, and the five people who refer the most.",
    },
    {
      ask: "Which lead sites, agencies or tools have you paid for, and what did you get back?",
      body: [
        "One owner paid for a campaign that brought more than a hundred forms, nearly all from people the team couldn't speak with. Ask this before you describe anything you build.",
      ],
      figure: { kind: "agree", number: "Jobs booked per week", seenIn: "Their own schedule" },
      strong: "Knows the cost of a booked job, by source.",
      deeper: "“Mostly Google, I think.”",
      look: "One number the owner can check without you. Agree on it, then report that number.",
    },
  ],
  fix: [
    "You should now know whether the gap is calls, estimates, or customers who never hear back. Suggest one fix for that gap.",
    "For a remodeler, ask one more: how did the profit on the last job compare with the quote? Remodelers kept [6.3% net](nahb) on average in 2024. Extras done free can take all of it, and a signed change before the work starts is a fixed step.",
  ],
  sources: [
    { key: "census", href: "https://www.census.gov/content/dam/Census/library/visualizations/2024/demo/2023%20Home%20Improvements%20Infographic.pdf", name: "2023 Home Improvements, US Census Bureau", note: "Median homeowner spending by project, including do-it-yourself work." },
    { key: "booking", href: "https://www.servicetitan.com/blog/data-call-booking-rates", name: "Call Booking Rates, ServiceTitan", note: "June 2022 data from more than 3,000 trade businesses that use ServiceTitan." },
    { key: "pest", href: "https://www.npmapestworld.org/your-business/latest-news/npma-and-pco-bookkeepers-release-comprehensive-2025-pest-control-industry-cost-study/", name: "2025 Cost Study, National Pest Management Association", note: "246 pest control firms." },
    { key: "nahb", href: "https://eyeonhousing.org/2026/04/remodelers-saw-profit-margin-gains-in-2024/", name: "Remodeler Margins, National Association of Home Builders", note: "Average gross and net profit, 2024." },
  ],
};
