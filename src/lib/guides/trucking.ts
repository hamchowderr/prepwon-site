import { Truck } from "lucide-react";
import type { Guide } from "./types";

export const TRUCKING: Guide = {
  slug: "trucking-owner-questions",
  industry: "Trucking",
  icon: Truck,
  title: "Five Questions to Ask a Trucking Company Owner",
  card: "Trucking *Owner.*",
  description:
    "What to ask a trucking company owner before you suggest a fix: own authority or leased, where loads come from, rates that go quiet, lanes and past tools.",
  intro:
    "A small trucking company rarely needs a chatbot. The gap may be a shipper down the street nobody has called, a bill that never went out, or waiting time the driver recorded and nobody got paid for.",
  heardFrom: "small fleet owners and drivers",
  questions: [
    {
      ask: "Are you running under your own authority, or leased to a carrier?",
      body: [
        "This decides everything after it. A leased owner drives, and the carrier finds the freight and sends the settlement. An owner with their own authority finds loads, sends invoices and carries the insurance.",
        "Then ask how many trucks are moving this week, and how many are parked.",
      ],
      figure: {
        kind: "pair",
        items: [
          { name: "Own Authority", value: "Runs It All", line: "Finds loads, bills them, waits to be paid" },
          { name: "Leased to a Carrier", value: "Drives", line: "The carrier finds freight and settles up" },
        ],
        caption: "A leased owner has far fewer office gaps to fix.",
      },
      strong: "A clear answer, and every truck moving.",
      deeper: "Several trucks parked, and the reason is unclear.",
      look: "Why a truck is parked. No driver, no load and no repair money need three different fixes.",
    },
    {
      ask: "Where did last month's loads come from: brokers, load boards or direct customers?",
      body: [
        "Whoever brings the load controls the price. One owner hauled for a plant down the street, and got every load through a broker.",
        "Ask when they last contacted a shipper near the yard, and who answers if one calls back.",
      ],
      figure: {
        kind: "list",
        title: "Can a Shipper Find Them?",
        rows: ["Does the website list lanes?", "Does it list equipment?", "Is there a way to ask for a rate?"],
        caption: "Many small fleets have no page for shippers at all.",
      },
      strong: "A mix, with names and dates for direct contacts.",
      deeper: "All boards, or “they only use brokers.”",
      look: "Shippers within an hour of the yard that send the kind of freight they already haul.",
    },
    {
      ask: "When a shipper asks for a rate and doesn't book, what happens next?",
      body: [
        "Freight moves every week, so a no today can be a yes next month. One owner asks customers for next month's volumes. Another says early when no truck is free, so the customer doesn't stop asking.",
        "A good rate depends on knowing cost. The industry average was [$2.336 a mile](atri) in 2025.",
      ],
      figure: {
        kind: "list",
        title: "Before They Give a Rate",
        rows: ["What does a mile cost, all in?", "Will the truck come back empty?", "When will someone ask again?"],
        caption: "Average cost in 2025: $2.336 a mile, across all fleet sizes.",
      },
      strong: "A recent cost per mile with their own pay in it, and a date to ask again.",
      deeper: "Only the fuel cost, or no record of who asked.",
      look: "Rates given in the last 60 days that didn't book. A reminder to ask again is a fixed step and needs no AI.",
    },
    {
      ask: "Which lanes run every week, and how much would go if your biggest customer stopped?",
      body: [
        "Repeat business here means the same lane again and again. It can end over a nickel. One owner lost a steady account to a slightly lower price, and later won part of it back.",
      ],
      figure: {
        kind: "list",
        title: "Keep a Good Lane",
        rows: ["Who talks to them each week?", "Who warns them when a truck is late?", "Who could replace them?"],
        caption: "We found no published figure for how long shippers stay.",
      },
      strong: "A manageable share, with a backup.",
      deeper: "More than half from one customer or broker.",
      look: "Loads by customer for the last three months, and any lane that has slowed.",
    },
    {
      ask: "Who does billing, payroll and driver files, and what have you tried to make it easier?",
      body: [
        "One owner with 21 trucks does it all on paper and said bills get missed, at about $1,000 each. Small fleets have also heard plenty of easy-money promises. Ask this before you describe anything you build.",
      ],
      figure: { kind: "agree", number: "Loads billed the same day", seenIn: "Their own load list" },
      strong: "Named people, dates, and a clear view of each tool.",
      deeper: "It's all in one person's head.",
      look: "One number the owner can check without you. Agree on it, then report that number.",
    },
  ],
  fix: [
    "You should now know whether the gap is loads, price, or money already earned. Look at the last one first. Fleets were paid for [fewer than half](detention) of the waiting-time invoices they sent in one 2023 study.",
    "Leave room in the price. Truckload carriers' operating margins were [below 1%](atri) in 2025.",
  ],
  sources: [
    { key: "atri", href: "https://truckingresearch.org/2026/07/new-atri-report-details-accelerating-costs-and-low-profitability-despite-cuts/", name: "Operational Costs of Trucking 2026, ATRI", note: "Cost per mile and operating margins in 2025." },
    { key: "detention", href: "https://thetrucker.com/trucking-news/truck-driving-jobs-news/new-research-documents-substantial-financial-and-safety-impacts-from-truck-driver-detention", name: "Driver Detention Study, The Trucker", note: "ATRI research on waiting time and the invoices that get paid, 2023." },
  ],
};
