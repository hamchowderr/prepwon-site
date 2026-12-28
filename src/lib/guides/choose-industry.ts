import { Signpost } from "lucide-react";
import type { StarterGuide } from "./types";

export const CHOOSE_INDUSTRY: StarterGuide = {
  slug: "choose-an-industry",
  name: "Your Industry",
  icon: Signpost,
  title: "How to Choose an Industry",
  end: "as a New Builder.",
  card: ["How to Choose", "an Industry", "*as a New Builder.*"],
  description:
    "How a new automation or AI agency picks an industry: who you can reach, what one customer is worth, gaps you can see from outside, and how many there are.",
  intro:
    "An industry gives you one set of questions, one kind of software to learn and results the next owner understands. It doesn't have to be the perfect one. It has to be one where you can get conversations.",
  after: "These five checks work on any industry. Try them on two or three before you choose. Each number links to where it was published.",
  topics: [
    { id: "who-you-can-reach", topic: "Who You Can Reach" },
    { id: "what-a-customer-is-worth", topic: "What a Customer Is Worth" },
    { id: "gaps-you-can-see", topic: "Gaps You Can See" },
    { id: "how-many-there-are", topic: "How Many There Are" },
    { id: "what-you-can-repeat", topic: "What You Can Repeat" },
  ],
  questions: [
    {
      ask: "Start with owners you can already reach.",
      body: [
        "Go through the people you know and note which industry each one works in, or could introduce you to. An industry where you can talk to three owners this week beats a better one where you know nobody.",
        "Your own past jobs count. If you've worked a front desk or ridden in a service truck, you already know what a normal day looks like and what the staff complain about.",
      ],
      figure: {
        kind: "pair",
        items: [
          { name: "You've Worked In It", value: "A Head Start", line: "You know the day, the words and a few people" },
          { name: "You've Read About It", value: "Homework", line: "Talk to owners before you build anything" },
        ],
        caption: "Either can work. One gets you to a call sooner.",
      },
      strong: "Three names you could call about it this week.",
      deeper: "Picking it because other builders say it pays well.",
      look: "Old jobs, family businesses, and the companies your friends work for.",
    },
    {
      ask: "Check what one more customer is worth to them.",
      body: [
        "The same fix is worth more to some owners than others. The average roof replacement in 2025 insurance claims was [$17,631](roof). The average local move was [$1,489](move) in one consumer survey.",
        "One extra roof brings in about as much as twelve local moves. Low prices can still work when customers come back often, so ask how many times a year they buy.",
      ],
      figure: {
        kind: "pair",
        items: [
          { name: "A Roof Replacement", value: "$17,631", line: "Average in insurance claims, 2025" },
          { name: "A Local Move", value: "$1,489", line: "Average, under 50 miles" },
        ],
        caption: "What the customer pays, before the owner's costs.",
      },
      strong: "One or two extra customers a month would cover your fee.",
      deeper: "Your fix has to win dozens of customers before it pays for itself.",
      look: "A normal sale, and how often the same customer buys again.",
    },
    {
      ask: "Look for a gap you can see from outside.",
      body: [
        "Some problems show before you ever talk to the owner. In 2019 the software company Clio had researchers email 1,000 law firms as if they needed help, and [60% never answered](clio). Keepme sent test inquiries to 45 fitness brands and [57% got no reply](gym).",
        "A gap you can check from outside gives you a reason to call, and the owner can check it too.",
      ],
      figure: {
        kind: "share",
        value: "60%",
        label: "of 1,000 law firms never answered an email asking for help",
        on: 60,
        total: 100,
        caption: "Ask what happens at this firm. An average isn't their number.",
      },
      strong: "You can name the gap, and most of the ten businesses you checked have it.",
      deeper: "You need the owner's private numbers before you can tell if there's a problem.",
      look: "Ten businesses in one town. Call after closing time and note who answers.",
    },
    {
      ask: "Count how many there are near you.",
      body: [
        "Search a map for names, then check the count. The Census Bureau's [County Business Patterns](cbp) lists how many places of business with paid employees there are, by industry and by number of staff. It leaves out owners who work alone.",
        "The size matters as much as the count. An owner with no staff may have nobody to run what you build. A very large company may have its own team for it.",
      ],
      figure: {
        kind: "list",
        title: "Count the Ones That",
        rows: ["Have staff to answer and book", "Are close enough to meet", "Already pay for software or ads"],
        caption: "If the list is short, add a nearby city or a related trade.",
      },
      strong: "A list of a hundred or more you could contact by name.",
      deeper: "Twenty businesses in total. You'd run out in a month.",
      look: "Your own county first, then the ones around it.",
    },
    {
      ask: "Choose one where the second client is easier.",
      body: [
        "The first build in an industry takes the longest. The second can reuse the questions you ask, the words owners use, the connections to their software, and a result from someone like them.",
        "So look at what the businesses share. If most of them run on the same two or three tools, what you learn on one carries to the next.",
      ],
      figure: {
        kind: "list",
        title: "What You Use Again",
        rows: ["The questions, in the owner's words", "The connections to their software", "A result the next owner understands"],
        caption: "None of these carry over when every client is in a new industry.",
      },
      strong: "Two owners describe the same problem in nearly the same words.",
      deeper: "Every owner you talk to runs on something different.",
      look: "The booking or job software named on their websites and in their job ads.",
    },
  ],
  fixTitle: ["Then Pick", "One."],
  fix: [
    "Give each industry a yes or a no on all five and take the one with the most. On a tie, take the one where you know more owners. Stay with it for your next ten conversations, then decide again with what you heard.",
    "Check what's left to pay you with. Average net profit is about [6%](hvac) in HVAC and was [11%](property) in property management, so your fee has to come out of money the fix brings in.",
  ],
  sources: [
    { key: "roof", href: "https://s29.q4cdn.com/767340216/files/doc_news/Roofing-Reality-Check-Risk-Is-Rising-Even-in-Quiet-Storm-Years-2026.pdf", name: "Roofing Reality Check, Verisk", note: "Average residential roof replacement in 2025 insurance claims." },
    { key: "move", href: "https://www.thisoldhouse.com/moving/moving-costs", name: "Moving Costs, This Old House", note: "Average local move in a consumer survey." },
    { key: "clio", href: "https://abovethelaw.com/2019/11/clios-latest-legal-trends-report-reveals-a-troubling-truth-about-lawyers/", name: "Clio Legal Trends Report, Above the Law", note: "Test emails to 1,000 law firms; published November 2019." },
    { key: "gym", href: "https://www.keepme.ai/case-studies/research-the-state-us-fitness-operator-lead-conversion", name: "Fitness Operator Lead Study, Keepme", note: "Test inquiries to 45 US fitness brands. Keepme sells software to gyms." },
    { key: "cbp", href: "https://www.census.gov/programs-surveys/cbp.html", name: "County Business Patterns, US Census Bureau", note: "Free yearly counts of businesses with paid employees; the latest cover 2023." },
    { key: "hvac", href: "https://contractingbusiness.com/industry-news/news/55336587/hvac-study-reveals-key-drivers-of-contractor-profitability-and-growth", name: "HVAC Profitability Study, Contracting Business", note: "Average net profit; published December 2025." },
    { key: "property", href: "https://www.appfolio.com/blog/drive-profitability-6-key-metrics", name: "Profitability Metrics, AppFolio", note: "Average profit in property management, from a 2022 study." },
  ],
};
