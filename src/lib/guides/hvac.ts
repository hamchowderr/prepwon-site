import { AirVent } from "lucide-react";
import type { Guide } from "./types";

export const HVAC: Guide = {
  slug: "hvac-owner-questions",
  industry: "HVAC",
  icon: AirVent,
  title: "Five Questions to Ask an HVAC Owner",
  card: "HVAC *Owner.*",
  description:
    "What to ask an HVAC owner before you suggest a fix: repairs and installs, calls, unsold quotes, slow months and past tools, with the answers to listen for.",
  intro:
    "An AI receptionist is an easy first thing to offer an HVAC owner. Missed calls may be the problem. So may unsold quotes, empty weeks in October, or a phone tool the owner already pays for and doesn't trust.",
  heardFrom: "HVAC owners",
  questions: [
    {
      ask: "Roughly how does your year split between repairs, maintenance and new systems?",
      body: [
        "An HVAC company sells two very different things. The average residential service ticket is [$390](survey). A new system costs thousands and is usually sold in the home, with a quote. Find out which side you're talking about before you use any number.",
      ],
      figure: {
        kind: "pair",
        items: [
          { name: "A Repair", value: "$390", line: "Average residential service ticket" },
          { name: "A New System", value: "Thousands", line: "Usually sold in the home, with a quote" },
        ],
        caption: "A gap in one says little about the other.",
      },
      strong: "A rough split by department.",
      deeper: "One total for everything. Ask for a normal repair ticket and a normal install price, and keep them apart for the rest of the call.",
      look: "Last month's invoices, sorted into repairs, maintenance and installs.",
    },
    {
      ask: "When someone calls, who picks up? What about at lunch, or after five?",
      body: [
        "Then ask: “Out of ten people who call needing work, how many get booked?”",
        "ServiceTitan looked at more than 3,000 trade businesses on its software in June 2022. HVAC companies booked [38% of calls](booking).",
      ],
      figure: {
        kind: "share",
        value: "38%",
        label: "of calls booked by HVAC companies",
        on: 38,
        total: 100,
        caption: "Shops in any trade with fewer than five technicians booked 24%.",
      },
      strong: "A named person covers each gap, and the booking rate is tracked.",
      deeper: "“It goes to voicemail”, or a guess that nearly everyone gets booked.",
      look: "Why calls don't get booked. An unanswered phone, a full schedule and a caller who only wanted a price need three different fixes. A text back after a missed call is a fixed step and needs no AI.",
    },
    {
      ask: "Of ten system quotes, how many turn into jobs? What happens to the rest?",
      body: [
        "The second half matters most. In a survey of more than 1,000 contractors, residential companies closed [45% on average](survey). At that rate, a company that quotes 20 systems a month sells 9. Ask what happened to the other 11.",
      ],
      figure: {
        kind: "share",
        value: "11",
        label: "of 20 quotes don't sell at a 45% close rate",
        on: 9,
        total: 20,
        caption: "Filled: 9 sold. Open: 11 to ask about.",
      },
      strong: "A known rate, and a set follow-up with someone's name on it.",
      deeper: "“They'll call if they want it.”",
      look: "A list of open quotes and a follow-up schedule. These people already asked for a price.",
    },
    {
      ask: "What do your slow months look like, and what do you do to fill them?",
      body: [
        "Trucks, rent and office pay continue when crews have no work. Idle crews in slow months came up more than any other problem in the talks we studied.",
        "Maintenance plans are a common answer: [72% of 100 contractors](plans) in one survey offered them. Offering a plan and booking the visits are separate jobs, so ask about both.",
      ],
      figure: {
        kind: "share",
        value: "72%",
        label: "of HVAC contractors surveyed offer a maintenance plan",
        on: 72,
        total: 100,
        caption: "Ask how many people are on the plan, and who books their visits.",
      },
      strong: "A plan made before the season, with a count of members.",
      deeper: "“We wait for the weather”, or visits that are overdue.",
      look: "Members due for a visit and past customers nobody has called, listed from the job history they already have.",
    },
    {
      ask: "Have you tried an agency or an AI phone tool? How did that go?",
      body: [
        "Ask this before you describe anything you build. One adviser told of a client who dropped full AI call answering after a couple of months, because the results weren't as good as the reports said. An owner with a story like that will hear your pitch through it.",
      ],
      figure: { kind: "agree", number: "Jobs booked per week", seenIn: "Their own schedule" },
      strong: "Clear lessons about what worked and what didn't.",
      deeper: "They still pay for something and aren't sure what it does.",
      look: "One number the owner can check without you. Agree on it, then report that number.",
    },
  ],
  fix: [
    "By now you have a good idea which sale has the gap, what the owner has tried, and which numbers they don't track. Suggest one fix for one gap, in the owner's own numbers.",
    "Be careful with price. Average net profit in the trade is about [6%](profit), so a fee that looks small to you may not look small to them.",
  ],
  sources: [
    { key: "survey", href: "https://www.achrnews.com/articles/165799-survey-reveals-strategies-to-boost-hvac-close-rates-by-double-digits", name: "ACCA and Farmington Consulting Group Survey, ACHR News", note: "Service ticket and close rate. More than 1,000 contractors; published February 2026." },
    { key: "booking", href: "https://www.servicetitan.com/blog/data-call-booking-rates", name: "Call Booking Rates, ServiceTitan", note: "June 2022 data from more than 3,000 trade businesses that use ServiceTitan." },
    { key: "plans", href: "https://www.achrnews.com/articles/153922-homeowners-contractors-mutually-support-maintenance-agreements", name: "Maintenance Agreement Survey, ACHR News", note: "100 HVAC contractors; published December 2023." },
    { key: "profit", href: "https://contractingbusiness.com/industry-news/news/55336587/hvac-study-reveals-key-drivers-of-contractor-profitability-and-growth", name: "HVAC Profitability Study, Contracting Business", note: "Average net profit; published December 2025." },
  ],
};
