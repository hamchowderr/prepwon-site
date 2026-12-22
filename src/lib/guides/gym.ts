import { Dumbbell } from "lucide-react";
import type { Guide } from "./types";

export const GYM: Guide = {
  slug: "gym-owner-questions",
  industry: "Gym",
  icon: Dumbbell,
  title: "Five Questions to Ask a Gym Owner",
  card: "Gym *Owner.*",
  description:
    "What to ask a gym owner before you suggest a fix: classes or coaching, new inquiries, people who didn't join, members who leave and past tools.",
  intro:
    "More leads is the usual offer to a gym. The gap may be the inquiry that came in while the owner was coaching, or members who stopped coming weeks before they cancelled.",
  heardFrom: "gym owners",
  questions: [
    {
      ask: "What do you mostly sell: big classes, small groups or one-on-one?",
      body: [
        "A big class needs many members at a lower price. Personal training needs few clients at a higher one, and they tend to stay longer.",
        "Then ask how many paying members they have today, and what the average one pays, all in.",
      ],
      figure: {
        kind: "pair",
        items: [
          { name: "Classes", value: "Many", line: "Members at a lower price, sharing a coach" },
          { name: "Personal Training", value: "Few", line: "Clients at a higher price, one coach each" },
        ],
        caption: "The average paid is revenue divided by members, not the list price.",
      },
      strong: "One clear main offer, and an exact member count.",
      deeper: "A long list, or “I'd have to check.”",
      look: "Revenue divided by members, then who is still on an old rate.",
    },
    {
      ask: "If I filled in your form at six while you were coaching, what would happen?",
      body: [
        "In a small gym the person who sells is often on the floor. Keepme, which sells software to gyms, sent test inquiries to 45 fitness brands and [57% got no reply](keepme). Those were larger brands, so ask what happens here.",
      ],
      figure: {
        kind: "share",
        value: "57%",
        label: "of test inquiries to fitness brands got no reply",
        on: 57,
        total: 100,
        caption: "Email, Facebook and Instagram, across 45 brands.",
      },
      strong: "A text at once, and a call that day.",
      deeper: "“I'd get to it tomorrow.”",
      look: "The first hour after an inquiry. An instant text with a link to book is a fixed step and needs no AI.",
    },
    {
      ask: "Of the last ten people who booked a visit, how many showed up, and how many joined?",
      body: [
        "This shows which step is weak: getting people in the door, or asking them to join. Several owners said they dislike the asking part more than anything else in the business.",
        "Then ask what happens to people who inquired and never joined.",
      ],
      figure: {
        kind: "list",
        title: "Count Each Step",
        rows: ["How many booked a visit?", "How many showed up?", "How many joined?"],
        caption: "Published rates disagree, so ask for the last ten names.",
      },
      strong: "All three numbers, and regular contact with the rest.",
      deeper: "A guess, or “nothing, really.”",
      look: "People who inquired in the last year and never joined. One coach contacts them every four to six weeks.",
    },
    {
      ask: "When someone stops coming, who notices, and what happens?",
      body: [
        "Visits fall before a member cancels. In Wodify's data on CrossFit gyms, a member who comes once in 30 days has a [20% chance](wodify) of cancelling the next month. The average gym in it lost 5.5% of members a month.",
      ],
      figure: {
        kind: "share",
        value: "1 in 5",
        label: "who come once in 30 days cancel the next month",
        on: 4,
        total: 20,
        caption: "CrossFit gyms that use Wodify, 2026.",
      },
      strong: "A named person calls within a week.",
      deeper: "“We see it when they cancel.”",
      look: "Members with no visit in seven days. Software can make the list, and a coach should make the call.",
    },
    {
      ask: "What marketing or software have you tried, and what did it change?",
      body: [
        "Gym owners get pitched constantly, often with a promise of hundreds of leads. The owners we heard trusted slow growth more than a lead count. Ask this before you describe anything you build.",
      ],
      figure: { kind: "agree", number: "Paying members at month end", seenIn: "Their own billing system" },
      strong: "Says what changed in members, not leads.",
      deeper: "“We got a lot of leads.”",
      look: "One number the owner can check without you. Agree on it, then report that number.",
    },
  ],
  fix: [
    "You should now know whether the gym loses people before they join or after. More leads won't fix the second one.",
    "Ask which months are tight for cash before you suggest a start date. January is usually busy, and the owner may have no time to set anything up.",
  ],
  sources: [
    { key: "keepme", href: "https://www.keepme.ai/case-studies/research-the-state-us-fitness-operator-lead-conversion", name: "Fitness Operator Lead Study, Keepme", note: "Test inquiries to 45 fitness brands. Keepme sells software to gyms." },
    { key: "wodify", href: "https://www.crossfit.com/wp-content/uploads/2026/07/29170359/Ben-The-3-Shift-CFOCC2026.pdf", name: "The 3% Shift, Wodify at CrossFit", note: "Members lost and visits, CrossFit gyms that use Wodify, 2026." },
  ],
};
