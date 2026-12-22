import { Stethoscope } from "lucide-react";
import type { Guide } from "./types";

export const MEDICAL: Guide = {
  slug: "medical-practice-owner-questions",
  industry: "Medical Practice",
  icon: Stethoscope,
  title: "Five Questions to Ask a Medical Practice Owner",
  card: "Practice *Owner.*",
  description:
    "What to ask a medical practice owner before you suggest a fix: how they're paid, new patient calls, unbooked visits, missed visits and past tools.",
  intro:
    "A practice can have a full phone line and still be short of money. Visits get booked and missed, plans stop halfway, and the patient's share goes out as a bill weeks after they left.",
  heardFrom: "clinic and therapy practice owners",
  questions: [
    {
      ask: "How are you paid: insurance, cash, membership, or a mix?",
      body: [
        "An insurance practice waits on claims. A membership practice, often called direct primary care, collects a monthly fee, [$98.64 on average](dpc) in a survey of 465 physicians.",
        "Then ask how many clinicians they have and how full each one is. More patients only help if there are open times.",
      ],
      figure: {
        kind: "pair",
        items: [
          { name: "Insurance", value: "Per Visit", line: "Paid after a claim, minus what's denied" },
          { name: "Membership", value: "$98.64", line: "Average monthly fee, direct primary care" },
        ],
        caption: "A mix is common. Ask which part they want to grow.",
      },
      strong: "Knows the split, and how full each clinician is.",
      deeper: "“Pretty busy.”",
      look: "Open times over the next two weeks, by clinician.",
    },
    {
      ask: "When someone new calls, what happens, step by step?",
      body: [
        "Then ask: “Of ten people who inquire, how many end up being seen?”",
        "One trainer said front desks learn from whoever sat there before, and stop calling people back after a few refusals. The steps are often in nobody's notes.",
      ],
      figure: {
        kind: "list",
        title: "Follow One New Patient",
        rows: ["Who answers at lunch?", "Who checks the insurance?", "Who calls back if nobody booked?"],
        caption: "Call the main line at noon before you meet.",
      },
      strong: "One script and one log, whoever picks up.",
      deeper: "It depends who answers.",
      look: "Inquiries from the last month with no visit. A call-back list is a fixed step and needs no AI.",
    },
    {
      ask: "Do patients leave the first visit with the rest of the plan booked?",
      body: [
        "This matters most in therapy, where the care is a series. In a study of 444,995 physical therapy patients, the middle one had [12 visits](visits). If only the next visit is on the calendar, the other ten can quietly disappear.",
      ],
      figure: {
        kind: "share",
        value: "12",
        label: "visits for the median physical therapy patient",
        on: 12,
        total: 20,
        caption: "Ask how many of those are booked on day one.",
      },
      strong: "Yes, with dates the patient takes home.",
      deeper: "One visit at a time.",
      look: "Patients in the middle of a plan with no next visit. The clinician decides who still needs care, and the list only finds them.",
    },
    {
      ask: "Last week, how many booked visits actually happened?",
      body: [
        "Pay and rent stay the same when a patient doesn't come. Across 16 trials, reminder messages brought missed visits down from [21% to 15%](remind). Ask what they already send before you suggest another one.",
      ],
      figure: {
        kind: "share",
        value: "15%",
        label: "of visits missed with a reminder, against 21% without",
        on: 3,
        total: 20,
        caption: "Pooled results from 16 trials.",
      },
      strong: "A figure from a report, 85% or better.",
      deeper: "“We don't have many no-shows.”",
      look: "How a patient moves a visit. If they have to call during work hours, some just won't come.",
    },
    {
      ask: "What have you tried to fix this, and what is your team still doing by hand?",
      body: [
        "The owners we heard were tired of long reports with no help to act on them, one more monthly subscription, and big income promises. Ask this before you describe anything you build.",
      ],
      figure: { kind: "agree", number: "Visits completed per week", seenIn: "Their own practice software" },
      strong: "Knows what worked, and can name the tasks left.",
      deeper: "A report nobody acted on.",
      look: "One number the owner can check without you. Agree on it, then report that number.",
    },
  ],
  fix: [
    "You should now know whether the gap is new patients, plans that stop, visits that don't happen, or money that arrives late.",
    "Ask about payment at the visit too. In 2024, practices collected [72% of copays](mgma) on the day, but only about 27% of other balances. Anything that touches patient records has to meet privacy law, so agree on that first.",
  ],
  sources: [
    { key: "dpc", href: "https://www.elationhealth.com/resources/blogs/the-state-of-dpc-what-a-new-report-reveals-about-its-growth-and-sustainability", name: "The State of DPC, Elation Health", note: "Direct Primary Care Alliance survey of 465 physicians, published July 2026." },
    { key: "visits", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8162651", name: "Physical Therapy Visits, PubMed Central", note: "444,995 patients. Median 12 visits, average 14." },
    { key: "remind", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5093388/", name: "Appointment Reminders Review, BMJ Open", note: "Missed visits with and without reminders; 16 trials." },
    { key: "mgma", href: "https://www.mgma.com/mgma-stat/days-in-a/r-holds-steady-for-most-practices-but-payer-pressure-persists-in-2026", name: "Days in A/R, MGMA", note: "Share of copays and other balances collected at the visit, 2024." },
  ],
};
