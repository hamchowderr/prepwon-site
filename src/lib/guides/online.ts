import { Laptop } from "lucide-react";
import type { Guide } from "./types";

export const ONLINE: Guide = {
  slug: "online-business-owner-questions",
  industry: "Online Business",
  icon: Laptop,
  title: "Five Questions to Ask an Online Business Owner",
  card: "Online *Business.*",
  description:
    "What to ask an online business owner before you suggest a fix: one-time or monthly sales, new inquiries, people not ready yet, repeat buyers and past tools.",
  intro:
    "“Online business” can mean an agency, a course or a store, and each one breaks in a different place. A lead tool won't help an agency that lives off one client, or a store whose customers buy once.",
  heardFrom: "agency, course and store owners",
  questions: [
    {
      ask: "When someone buys from you, what do they get, and is it once or every month?",
      body: [
        "This tells you which business you're in front of. An agency on monthly plans worries about keeping clients. A course or a store has to find the next buyer, or give the last one a reason to return.",
      ],
      figure: {
        kind: "pair",
        items: [
          { name: "Sold Once", value: "Find More", line: "Courses, projects and most stores" },
          { name: "Paid Monthly", value: "Keep Them", line: "Agencies, coaching plans and subscriptions" },
        ],
        caption: "For an agency, also ask what share comes from its biggest client.",
      },
      strong: "One clear main offer, with a price.",
      deeper: "“A bit of everything.”",
      look: "Last month's income by offer and by client. One client at a quarter or more is a risk to talk about.",
    },
    {
      ask: "What happens in the first hour after someone inquires?",
      body: [
        "Leads land in direct messages, an ads account, a spreadsheet and the owner's head. Selling often stops while the owner delivers the work, so new clients come in bursts.",
        "For a store, ask what happens to a question sent before someone buys.",
      ],
      figure: {
        kind: "list",
        title: "Test It Before the Call",
        rows: ["Send a direct message", "Fill in the contact form", "Look for a way to book a call"],
        caption: "“DM me” as the only next step is a sign worth asking about.",
      },
      strong: "A named person replies the same day.",
      deeper: "“I get to it when I can.”",
      look: "Every place a lead can land. One list for all of them is a fixed step and needs no AI.",
    },
    {
      ask: "Of ten people you speak to, how many buy? What happens to the ones who say “not yet”?",
      body: [
        "Many people sign up before they are ready. If the business runs webinars, about half never turn up: average attendance was [47.7%](webinar) across 33,786 sessions on one platform. Those people already raised a hand.",
      ],
      figure: {
        kind: "share",
        value: "48%",
        label: "of people who sign up for a webinar attend it",
        on: 48,
        total: 100,
        caption: "33,786 sessions on Livestorm. The open dots are people to follow up.",
      },
      strong: "A number from a list, and regular emails to the rest.",
      deeper: "“Most of them”, with no record.",
      look: "People who booked, signed up or asked in the last six months and never bought.",
    },
    {
      ask: "What can someone buy from you next, and how many do?",
      body: [
        "Across Shopify stores in one study, [25% of customers](repeat) on average came back for a second order. The product decides a lot of that, since few people need a second wallet.",
        "For a course or coaching, ask when the renewal talk happens. For an agency, ask how long clients stay.",
      ],
      figure: {
        kind: "share",
        value: "25%",
        label: "of store customers place a second order, on average",
        on: 5,
        total: 20,
        caption: "Shopify stores, 2024. Half of the stores were under 22.5%.",
      },
      strong: "Knows the share, and has a next offer.",
      deeper: "“They're done”, or only total sales.",
      look: "Buyers from the last year who have had no message since. For stores, check whether the most popular products are in stock.",
    },
    {
      ask: "What have you already automated or handed to an agency? Do you know how it works?",
      body: [
        "Online owners have often tried more tools than you have. Two fears came up in the talks: paying an agency for something they don't understand, and being locked in. Say early who will own the accounts and the notes.",
      ],
      figure: { kind: "agree", number: "New sales per week", seenIn: "Their own payment account" },
      strong: "Can explain what runs, and what they would hand off next.",
      deeper: "“Everything goes through me.”",
      look: "One number the owner can check without you. Agree on it, then report that number.",
    },
  ],
  fix: [
    "You should now know which of the three businesses this is, and whether it needs new buyers or more from the ones it has.",
    "Ask what they keep after all costs and their own pay. Professional service firms averaged [9.9%](margin) before interest, tax and depreciation in one 2025 benchmark, so a small agency may have less room than its sales suggest.",
  ],
  sources: [
    { key: "webinar", href: "https://livestorm.co/blog/boost-webinar-attendance-rate", name: "Webinar Attendance, Livestorm", note: "33,786 sessions on its platform; 2026 benchmark." },
    { key: "repeat", href: "https://www.littlestreamsoftware.com/articles/2024-data-study", name: "2024 Data Study, Little Stream Software", note: "Second orders across Shopify stores." },
    { key: "margin", href: "https://www.deltek.com/resources/articles/professional-services-benchmarks/", name: "Professional Services Benchmarks, Deltek", note: "SPI Research figures for 2025. Larger firms than most agencies." },
  ],
};
