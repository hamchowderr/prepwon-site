import { Scissors } from "lucide-react";
import type { Guide } from "./types";

export const SALON: Guide = {
  slug: "salon-owner-questions",
  industry: "Salon and Spa",
  icon: Scissors,
  title: "Five Questions to Ask a Salon Owner",
  card: "Salon *Owner.*",
  description:
    "What to ask a salon owner before you suggest a fix: employees or chair renters, who answers, unfilled times, first visits that don't repeat and past tools.",
  intro:
    "A booking tool is an easy thing to offer a salon, and most already have one. The gap may be new clients who come once, an empty chair next to a full one, or a stylist who leaves and takes the clients along.",
  heardFrom: "salon and spa owners",
  questions: [
    {
      ask: "How is your team set up: employees, chair renters, or a mix?",
      body: [
        "This tells you whose clients and whose money you're talking about. With employees, the salon keeps the sale and pays the team. With renters, the salon earns rent, at a median of around [$200 to $250 a week](rent), and the clients usually belong to the renter.",
      ],
      figure: {
        kind: "pair",
        items: [
          { name: "Employees", value: "The Sale", line: "The salon's clients, and the salon's payroll" },
          { name: "Chair Renters", value: "$200-$250", line: "Median weekly rent, and the renter's own clients" },
        ],
        caption: "Ask who holds the contact list before you suggest any message.",
      },
      strong: "A clear answer, with one written arrangement.",
      deeper: "“Contractors”, but the owner sets the hours and prices. Note it, and leave the legal side to their adviser.",
      look: "How many chairs there are, and how many are busy on a normal Tuesday.",
    },
    {
      ask: "When everyone has their hands full, who picks up the phone?",
      body: [
        "Then ask how they choose a stylist for a new client who has nobody in mind. A poor match can end things after one visit.",
        "In Boulevard's data, clients who booked their first visit online came back [78% of the time](return), against 39% of walk-ins. That doesn't prove online booking is the cause.",
      ],
      figure: {
        kind: "share",
        value: "78%",
        label: "of clients who first booked online came back",
        on: 78,
        total: 100,
        caption: "Walk-ins came back 39% of the time. Salons that use Boulevard.",
      },
      strong: "A named person, and a daily check of missed calls.",
      deeper: "“We call back when we can”, or “whoever is free” gets the new client.",
      look: "Missed calls on the busiest day. A text back with a booking link is a fixed step and needs no AI.",
    },
    {
      ask: "Who has open times this week, and who has a waiting list?",
      body: [
        "A full column next to an empty one is common. The people waiting for the busy stylist have already said yes to the salon. Somebody just has to offer them another name, or a cancelled slot.",
      ],
      figure: {
        kind: "list",
        title: "Where a Yes Gets Stuck",
        rows: ["Waiting for one busy stylist", "Asked for a price and stopped", "Cancelled and never rebooked"],
        caption: "Online booking pages often show who is full and who is open.",
      },
      strong: "Knows booked hours for each person, and works a waiting list.",
      deeper: "“We're always busy”, with gaps on the calendar.",
      look: "Late cancellations from last month, and whether anyone was offered the slot.",
    },
    {
      ask: "Out of ten new clients, how many do you see again?",
      body: [
        "The step from the first visit to the second is the weak one. At the average salon in Boulevard's data, [45%](return) came back. At the top tenth it was 70%.",
        "Ask what happens at checkout, and what a regular hears after three months away.",
      ],
      figure: {
        kind: "share",
        value: "45%",
        label: "of first-time clients return at the average salon",
        on: 9,
        total: 20,
        caption: "Filled: 9 of 20 came back. Top salons: 14 of 20.",
      },
      strong: "A figure from the booking system, for each stylist.",
      deeper: "They have never looked.",
      look: "First visits from two months ago with nothing booked since. Count kept visits, because a first rebooking is often cancelled.",
    },
    {
      ask: "Which booking or marketing tools have you tried, and what do you still use?",
      body: [
        "Salon owners told of surprise bills, and of equipment pitched with sums that suited the person pitching. Show your own math plainly, and ask this before you describe anything you build.",
      ],
      figure: { kind: "agree", number: "New clients seen a second time", seenIn: "Their own booking system" },
      strong: "Knows what each tool does and what it costs.",
      deeper: "Pays for features nobody has turned on.",
      look: "One number the owner can check without you. Agree on it, then report that number.",
    },
  ],
  fix: [
    "You should now know whether the salon is short of new clients, second visits, or people to do the work. Many booking systems already send reminders, so check what is switched off before you build anything.",
    "Ask one more thing: if the busiest person left tomorrow, what would happen to their clients? The answer tells you whether the salon has its own client list.",
  ],
  sources: [
    { key: "return", href: "https://www.salontoday.com/1088748/boulevard-report-reveals-top-performing-salons-retain-56-more-first-time-visitor", name: "Boulevard Retention Report, Salon Today", note: "First, second and third visits at salons that use Boulevard." },
    { key: "rent", href: "https://www.vagaro.com/learn/salon-booth-rental-pricing-cost-guide", name: "Booth Rental Cost Guide, Vagaro", note: "Median weekly rent for a standard station." },
  ],
};
