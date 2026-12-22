import { PackageOpen } from "lucide-react";
import type { Guide } from "./types";

export const MOVING: Guide = {
  slug: "moving-company-owner-questions",
  industry: "Moving Company",
  icon: PackageOpen,
  title: "Five Questions to Ask a Moving Company Owner",
  card: "*Mover.*",
  description:
    "What to ask a moving company owner before you suggest a fix: local or long-distance, missed calls, open estimates, referrals and past tools.",
  intro:
    "Movers miss calls, so a phone fix is easy to offer. The bigger gap may be the estimates nobody follows up, or a winter that eats what the summer earned.",
  heardFrom: "moving company owners",
  questions: [
    {
      ask: "What share of your work is local, and what share is long-distance?",
      body: [
        "Local moves average [$1,489](cost) and long-distance moves $3,129 in one consumer survey. They are sold differently too. A mover may carry its own long loads, or pass them to a van line and keep a share.",
      ],
      figure: {
        kind: "pair",
        items: [
          { name: "A Local Move", value: "$1,489", line: "Average, under 50 miles" },
          { name: "A Long-Distance Move", value: "$3,129", line: "Average, and often shared with a van line" },
        ],
        caption: "Ask what the company keeps, not only what the customer pays.",
      },
      strong: "Gives a split by sales, and explains who carries the long loads.",
      deeper: "“A bit of everything.”",
      look: "How many trucks go out on a normal day in July, and in January.",
    },
    {
      ask: "Who picks up when the office is on another call, or after five?",
      body: [
        "People call several movers and often book one that answers. One office worker heard from customers that other movers never pick up.",
        "Ask whether every call gets written down. If it doesn't, nobody knows how many were lost.",
      ],
      figure: {
        kind: "list",
        title: "Test It Before the Call",
        rows: ["Call at lunch", "Call after five", "Ask for a quote online"],
        caption: "Note who answers, and what arrives afterwards.",
      },
      strong: "A named person or service, and a log of every call.",
      deeper: "Voicemail, or the owner in the truck.",
      look: "Missed calls from the phone company's own records. A text back is a fixed step and needs no AI.",
    },
    {
      ask: "You send an estimate and hear nothing. What happens next?",
      body: [
        "In a 2026 survey of 484 moving companies, the average close rate was [39%](sales). So about six in ten people who ask don't book. Ask who calls them, and whether anyone asked when to call back.",
      ],
      figure: {
        kind: "share",
        value: "39%",
        label: "of leads became booked moves, on average",
        on: 39,
        total: 100,
        caption: "484 moving companies in the US and Canada, 2026.",
      },
      strong: "Set calls and texts, tied to the move date.",
      deeper: "“They call if they want it”, or each rep does it their own way.",
      look: "Open estimates with a move date still ahead. Every one of them has a deadline.",
    },
    {
      ask: "When did you last contact people you moved a year ago?",
      body: [
        "Few people move every year. In 2017, [21.7% of renters](census) moved and 5.5% of owners did. The nearer goal is a referral, or a renter whose lease is ending.",
      ],
      figure: {
        kind: "share",
        value: "22%",
        label: "of renters moved in a year, against 5.5% of owners",
        on: 22,
        total: 100,
        caption: "US Census Bureau, 2017.",
      },
      strong: "Regular emails and a referral reward.",
      deeper: "Never, or the list is in old invoices.",
      look: "Apartment customers from the last year, listed by move date.",
    },
    {
      ask: "What have you tried to get more jobs, and how long did you give it?",
      body: [
        "One owner left an agency that promised results in six months, because the trucks needed work that month. Ask this before you describe anything you build, and say how soon the first result should show.",
      ],
      figure: { kind: "agree", number: "Moves booked per week", seenIn: "Their own dispatch calendar" },
      strong: "Knows what each source cost and how many moves it brought.",
      deeper: "Marketing they pay for and can't check.",
      look: "One number the owner can check without you. Agree on it, then report that number.",
    },
  ],
  fix: [
    "You should now know whether the gap is calls, estimates, or the months with no work. Suggest one fix for that gap.",
    "Mind the season. [45% of moves](season) happen from May to August, so a result in June proves little on its own. Compare it with the same month last year.",
  ],
  sources: [
    { key: "cost", href: "https://www.thisoldhouse.com/moving/moving-costs", name: "Moving Costs, This Old House", note: "Average local and long-distance move, from its own survey." },
    { key: "sales", href: "https://www.smartmoving.com/blog/2026-moving-company-sales-benchmarks", name: "2026 Moving Company Sales Benchmarks, SmartMoving", note: "484 moving companies in the US and Canada." },
    { key: "census", href: "https://www.census.gov/library/stories/2017/12/lower-moving-rate.html", name: "Mover Rate, US Census Bureau", note: "Renters and owners who moved, 2017." },
    { key: "season", href: "https://www.hireahelper.com/advice/when-is-peak-moving-season/", name: "Peak Moving Season, HireAHelper", note: "Share of moves by month, from the company's own bookings." },
  ],
};
