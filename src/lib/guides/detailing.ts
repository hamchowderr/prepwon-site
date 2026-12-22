import { CarFront } from "lucide-react";
import type { Guide } from "./types";

export const DETAILING: Guide = {
  slug: "car-detailing-owner-questions",
  industry: "Car Detailing",
  icon: CarFront,
  title: "Five Questions to Ask a Car Detailing Owner",
  card: "Car *Detailer.*",
  description:
    "What to ask a car detailing owner before you suggest a fix: details or film, busy-day replies, prices given, past customers and past tools.",
  intro:
    "Ads are the usual offer to a detailer. The gap may be a lead nobody answered because the shop was full, a price that didn't fit the car, or hundreds of past customers who never hear a word.",
  heardFrom: "car detailing owners",
  questions: [
    {
      ask: "Are you mostly mobile or mostly a shop? What's the split between cleaning, coatings, film and tint?",
      body: [
        "An interior and exterior detail has a median price of [$176](detail) in Housecall Pro's customer data. A full-front paint protection film has a median advertised price of [$2,100](film). One average for both tells you nothing.",
      ],
      figure: {
        kind: "pair",
        items: [
          { name: "A Full Detail", value: "$176", line: "Median, interior and exterior" },
          { name: "Full-Front Film", value: "$2,100", line: "Median advertised price" },
        ],
        caption: "Ask what a typical job comes to for each kind of work.",
      },
      strong: "A clear split by sales, with a price for each.",
      deeper: "“A bit of everything”, and no idea which earns the most.",
      look: "Last month's jobs, sorted by kind of work, with the hours each one took.",
    },
    {
      ask: "When someone fills in the form on a busy day, who answers, and how fast?",
      body: [
        "Replies slip when the shop is full, and a slower month follows. One owner found more than twenty leads, ten days late, from an ad everyone thought was off.",
        "Ask how far out they are booked before you suggest more leads.",
      ],
      figure: {
        kind: "list",
        title: "Test It Before the Call",
        rows: ["Send a message on a Friday", "Look for online booking", "Note the first open date"],
        caption: "We found no solid published reply time for detailers.",
      },
      strong: "A named person, with a time.",
      deeper: "“I get to them at night.”",
      look: "Every place a lead can land: form, Facebook, Google, texts. One list for all of them is a fixed step and needs no AI.",
    },
    {
      ask: "Out of ten people who ask for a price, how many book? What do you ask about the car first?",
      body: [
        "Pet hair, stains and condition change the hours. A price from make and model alone can lose money on the job, or lose the customer when it changes on the day.",
        "Ask for the rate by source. Owners told very different stories about Facebook, Google and referrals.",
      ],
      figure: {
        kind: "list",
        title: "Ask Before Giving a Price",
        rows: ["What condition is the inside in?", "Any pet hair or stains?", "Can you send a few photos?"],
        caption: "We found no published booking rate, so their own count matters most.",
      },
      strong: "Rates by source, and condition questions with photos.",
      deeper: "One guess for everything, or only make and model.",
      look: "Prices sent in the last month with no answer, starting with the coating and film jobs.",
    },
    {
      ask: "After a detail or a coating, what do people hear from you, and when? Is there a plan they can join?",
      body: [
        "Past customers may be the biggest thing the shop owns. One owner said 70% of customers were returning ones. Another booked a $1,700 tint from an old lead, three months later, after a holiday email.",
      ],
      figure: {
        kind: "list",
        title: "Reasons to Get in Touch",
        rows: ["A coating is due for a check", "A maintenance wash is due", "They bought another car"],
        caption: "Ask how many past customers they can actually reach.",
      },
      strong: "Set messages at set dates, and a plan with a member count.",
      deeper: "“They call when they need us.”",
      look: "Customers with no visit in a year, and flexible ones who would take a cancelled slot.",
    },
    {
      ask: "Which agencies or ads have you tried, and what did you get back?",
      body: [
        "Several owners had been through two to five agencies. The complaints were spend with no bookings, and nobody to call when something broke after hours. Ask this before you describe anything you build.",
      ],
      figure: { kind: "agree", number: "Cars booked per week", seenIn: "Their own calendar" },
      strong: "Knows what each source cost and how many cars it brought.",
      deeper: "Money spent, and only a feeling about the result.",
      look: "One number the owner can check without you. Agree on it, then report that number.",
    },
  ],
  fix: [
    "You should now know whether the gap is slow replies, prices that don't fit, or customers who never hear back. A shop booked a month out has a different problem from one with next week open.",
    "Ask about dealer work before you price anything. It fills the bays, and some owners found it left very little after paying for the labor.",
  ],
  sources: [
    { key: "detail", href: "https://www.housecallpro.com/resources/how-much-to-charge-for-car-detailing/", name: "Car Detailing Prices, Housecall Pro", note: "Prices entered by companies that use Housecall Pro." },
    { key: "film", href: "https://www.thepricer.org/how-much-does-paint-protection-film-ppf-cost/", name: "Paint Protection Film Cost, ThePricer", note: "343 advertised prices from 128 detailers, 2026." },
  ],
};
