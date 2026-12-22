import { TrafficCone } from "lucide-react";
import type { Guide } from "./types";

export const ROADSIDE: Guide = {
  slug: "towing-company-owner-questions",
  industry: "Roadside Assistance",
  icon: TrafficCone,
  title: "Five Questions to Ask a Towing Company Owner",
  card: "Towing *Owner.*",
  description:
    "What to ask a towing company owner before you suggest a fix: motor clubs or private calls, night calls, lost calls, repeat accounts and past tools.",
  intro:
    "More calls is the usual offer to a towing company. Many already have plenty of calls at a price that barely covers the truck. Find out which calls they want before you help them get more.",
  heardFrom: "towing company owners",
  questions: [
    {
      ask: "How does your work split between motor clubs, police, accounts and people who just call you?",
      body: [
        "The same tow pays very different amounts. In a 2022 report from Springfield, Missouri, one operator said a direct customer paid [about $100](club), and a motor club offered $48.",
        "Ask what this company gets for each, and what an hour of truck time costs.",
      ],
      figure: {
        kind: "pair",
        items: [
          { name: "A Direct Call", value: "$100", line: "What one Missouri operator charged, 2022" },
          { name: "A Motor Club Call", value: "$48", line: "What a club offered the same operator" },
        ],
        caption: "One operator in one town. Ask for this company's own two figures.",
      },
      strong: "A split by share of sales, and a cost per hour.",
      deeper: "Only a total, or mostly one club.",
      look: "Last week's calls by who paid, with the price of each.",
    },
    {
      ask: "Who picks up at two in the morning, and what happens when two calls come at once?",
      body: [
        "Someone on the side of the road calls the next company if nobody answers. This is one trade where the phone may well be the gap, so check it before you assume it.",
        "Ask how many trucks have a driver tonight. A call answered with no truck to send is still a lost call.",
      ],
      figure: {
        kind: "list",
        title: "Three Things to Check",
        rows: ["Who has the phone overnight?", "Where does the second call go?", "How many trucks have drivers?"],
        caption: "We found no published figure for missed towing calls.",
      },
      strong: "A named person and a backup.",
      deeper: "“It goes to my cell.”",
      look: "Missed calls by hour, from the phone company's own records.",
    },
    {
      ask: "When someone calls for a price, how many say yes? Do you write down the ones who don't?",
      body: [
        "A caller who hears a price and hangs up leaves no trace. Without a reason next to each one, the owner can't tell a high price from a long wait.",
        "Unpaid work belongs here too. Ask what share of police tows are never picked up or paid for.",
      ],
      figure: {
        kind: "list",
        title: "Why a Call Was Lost",
        rows: ["The price", "The wait", "No answer when we called back"],
        caption: "A one-tap reason on each lost call is enough to begin.",
      },
      strong: "A logged reason for each lost call.",
      deeper: "No record.",
      look: "One week of price calls, written down. That costs nothing and tells you which fix to suggest.",
    },
    {
      ask: "Which shops or fleets send you the most, and who has gone quiet?",
      body: [
        "Drivers who break down rarely call twice. Repair shops and fleets do. One host put a good shop at 30 to 40 tows a month, and a shop that stops calling usually doesn't say why.",
      ],
      figure: {
        kind: "list",
        title: "Accounts Worth a Call",
        rows: ["Sent fewer tows than last month", "Sent none in 30 days", "Asked once and never signed up"],
        caption: "We found no solid published figure for account losses.",
      },
      strong: "A list, with recent tow counts.",
      deeper: "They find out months later.",
      look: "Tows by account for the last three months. A weekly list of who went quiet is a fixed step and needs no AI.",
    },
    {
      ask: "Which dispatch or phone tools have you tried? What still gets written on paper?",
      body: [
        "Towing owners remember people who took their time and broke a promise. Ask this before you describe anything you build, and find out what dispatch software has to stay.",
      ],
      figure: { kind: "agree", number: "Direct calls run per week", seenIn: "Their own dispatch log" },
      strong: "One dispatch system, and little typed twice.",
      deeper: "Tickets, invoices and notices are all retyped.",
      look: "One number the owner can check without you. Agree on it, then report that number.",
    },
  ],
  fix: [
    "You should now know whether the company needs more calls, better-paid calls, or to get paid for the ones it runs.",
    "Heavy recoveries are worth one more question. Thin paperwork gives an insurer room to cut the bill, and in Oklahoma the state senate once heard that nearly [four in ten](police) police tows were never paid.",
  ],
  sources: [
    { key: "club", href: "https://www.ky3.com/2022/12/07/aaa-customers-ozarks-say-wait-times-are-long-towing-companies-say-theyre-not-being-paid-fairly/?outputType=amp", name: "Towing Companies and AAA, KY3", note: "What operators near Springfield, Missouri said they were paid; December 2022." },
    { key: "police", href: "https://oksenate.gov/press-releases/interim-study-examine-states-wrecker-services", name: "Wrecker Services Study, Oklahoma Senate", note: "Share of tows never paid; 2009, one state." },
  ],
};
