import { UtensilsCrossed } from "lucide-react";
import type { Guide } from "./types";

export const RESTAURANT: Guide = {
  slug: "restaurant-owner-questions",
  industry: "Restaurant",
  icon: UtensilsCrossed,
  title: "Five Questions to Ask a Restaurant Owner",
  card: "Restaurant *Owner.*",
  description:
    "What to ask a restaurant owner before you suggest a fix: dine-in or events, new inquiries, open proposals, regulars and past tools.",
  intro:
    "A phone agent for reservations is an easy thing to offer a restaurant. The gap may be an event inquiry nobody answered, regulars who never hear from the place, or food costs the owner sees a month late.",
  heardFrom: "restaurant and catering owners",
  questions: [
    {
      ask: "How do your sales split between dine-in, takeout and delivery, and catering or events?",
      body: [
        "A meal is a small sale repeated many times. An event is a large one that needs a reply, a proposal and a deposit. Venues on Tripleseat's event software averaged [$3,000 an event](events) in 2024.",
      ],
      figure: {
        kind: "pair",
        items: [
          { name: "A Meal", value: "Small, Often", line: "Decided in minutes, repeated by regulars" },
          { name: "An Event", value: "$3,000", line: "Average at venues on Tripleseat, 2024" },
        ],
        caption: "If there are no events, ask about large orders.",
      },
      strong: "Knows the split within a few points.",
      deeper: "“No idea, it all goes in one register.”",
      look: "Last month's sales by channel, and what a normal order comes to in each.",
    },
    {
      ask: "When an event or catering inquiry comes in, who replies, and when?",
      body: [
        "Inquiries arrive in the middle of service, when nobody can sit down and answer. Ask how many came in last month and how many booked. Many owners know only the second number.",
      ],
      figure: {
        kind: "list",
        title: "Look at the Event Form",
        rows: ["Does it ask for a date?", "Does it ask for a guest count?", "Does it say when they'll reply?"],
        caption: "We found no solid published booking rate for events.",
      },
      strong: "A named person, the same day, and both numbers.",
      deeper: "“Whoever sees it.”",
      look: "The inquiry inbox for last month. An instant reply that asks for the date and guest count is a fixed step and needs no AI.",
    },
    {
      ask: "Who chases a proposal that goes quiet? Do you know the profit before you send it?",
      body: [
        "An event proposal competes with other venues, and the guest is comparing more than price. If nobody calls, the quiet ones go elsewhere.",
        "The second half matters as much. A discount given to win the date can remove the profit.",
      ],
      figure: {
        kind: "list",
        title: "Follow One Proposal",
        rows: ["Who sent it, and when?", "Who called after that?", "What was left after costs?"],
        caption: "Pick a real one from last month.",
      },
      strong: "A set follow-up, and a cost check before the price goes out.",
      deeper: "No follow-up, or they find out the profit after.",
      look: "Open proposals with a date still ahead, and company events from last year that may repeat.",
    },
    {
      ask: "How do regulars hear from you, and how many can you actually contact?",
      body: [
        "Many guests exist only inside a delivery app, where the restaurant can't reach them. One owner sends messages on the same days every week, with a family offer on Fridays, and says it builds a habit.",
        "Ask what unhappy guests complain about first. A reminder won't bring back someone who got cold food.",
      ],
      figure: {
        kind: "list",
        title: "Before Any Message Goes Out",
        rows: ["Is there a list they own?", "Did those people agree to hear from them?", "Is there a steady day for it?"],
        caption: "We found no solid published repeat rate for restaurants.",
      },
      strong: "A list they own, used on a steady day.",
      deeper: "Contacts sit only in a delivery app.",
      look: "Reviews from the last three months, sorted by complaint, with dine-in and delivery apart.",
    },
    {
      ask: "Which systems do you run now, and which one caused the most trouble going in?",
      body: [
        "A new register system can disrupt a whole week of service. Owners also complained that each tool brings its own report and none of them talk to each other. Ask this before you describe anything you build.",
      ],
      figure: { kind: "agree", number: "Events booked per month", seenIn: "Their own calendar" },
      strong: "Names the systems, and what has to stay.",
      deeper: "Three reports that disagree.",
      look: "One number the owner can check without you. Agree on it, then report that number.",
    },
  ],
  fix: [
    "You should now know whether the gap is events that got away, guests who don't return, or costs the owner sees too late.",
    "Be careful with price. The median full-service restaurant kept [2.8% of sales](profit) before tax in the National Restaurant Association's report, so a small monthly fee is a real decision.",
  ],
  sources: [
    { key: "events", href: "https://tripleseat.com/blog/a-look-back-at-2024-in-events-celebrating-tripleseat-customers-generating-billions-in-event-revenue/", name: "2024 in Events, Tripleseat", note: "Average event at venues that use Tripleseat." },
    { key: "profit", href: "https://restaurant.org/research-and-media/media/press-releases/new-resource-from-national-restaurant-association-provides-insights-into-operational-realities/", name: "Operations Report, National Restaurant Association", note: "Median income before tax, full and limited service." },
  ],
};
