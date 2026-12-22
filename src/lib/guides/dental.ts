import { Smile } from "lucide-react";
import type { Guide } from "./types";

export const DENTAL: Guide = {
  slug: "dental-owner-questions",
  industry: "Dental",
  icon: Smile,
  title: "Five Questions to Ask a Dental Practice Owner",
  card: "Dental *Owner.*",
  description:
    "What to ask a dental practice owner before you suggest a fix: insurance, new patient calls, unscheduled treatment, the next cleaning and past tools.",
  intro:
    "More new patients sounds like the obvious thing to offer a dentist. The gap may be somewhere else: patients who leave without the next cleaning booked, treatment nobody scheduled, or a surprise bill that became a one-star review.",
  heardFrom: "dental practice owners",
  questions: [
    {
      ask: "Are you in network with insurance plans, or mostly out of network?",
      body: [
        "This decides the fee, how many patients the practice has to see, and how much office work each visit brings. In network, the plan sets the fee. Out of network, the practice does, and the patient has more to pay.",
        "Follow with: “How many active patients do you have, and is that going up or down?”",
      ],
      figure: {
        kind: "pair",
        items: [
          { name: "In Network", value: "Plan's Fee", line: "More volume, more claims to check and chase" },
          { name: "Out of Network", value: "Own Fee", line: "More to explain before the patient says yes" },
        ],
        caption: "Many practices are a mix. Ask which plans still pay well.",
      },
      strong: "Names the plans and why they keep them, and knows the active patient count.",
      deeper: "Unsure which plans pay well, or only a count of new patients.",
      look: "Who checks coverage before the visit, and how long it takes for each patient.",
    },
    {
      ask: "When someone new calls, who picks up, and how many of those calls get booked?",
      body: [
        "Liine, which tracks calls and forms for practices, looked at nearly 50,000 new patient leads from 2023. [57.1% became appointments](liine).",
        "One trainer described practices that pay for marketing, then put the newest hire on the phones.",
      ],
      figure: {
        kind: "share",
        value: "57%",
        label: "of new patient inquiries became appointments",
        on: 57,
        total: 100,
        caption: "One company's customers, 2023. Ask for their own count.",
      },
      strong: "A tracked rate, and a trained person on the phone.",
      deeper: "“Whoever is free.”",
      look: "A week of new patient calls, with the reason each one didn't book. Coverage questions, no open times and missed calls need different fixes.",
    },
    {
      ask: "When you recommend a crown, who talks about the money? What happens if they don't book?",
      body: [
        "The dentist finds the work, then someone else has to explain the cost. Henry Schein One, which makes practice software, puts average case acceptance at [45%](checklist), and the top tenth of practices at 75%.",
      ],
      figure: {
        kind: "share",
        value: "45%",
        label: "average case acceptance",
        on: 9,
        total: 20,
        caption: "Filled: 9 of 20 said yes. Open: 11 to ask about.",
      },
      strong: "A named person, and a list of treatment that still needs a date.",
      deeper: "“They usually call us back.”",
      look: "Recommended treatment with no appointment. Their practice software usually has the list already.",
    },
    {
      ask: "Out of ten people who come for a cleaning, how many leave with the next one booked?",
      body: [
        "Cleanings are where new treatment is found, so a missed one costs twice. The same benchmark puts the average at [76%](checklist) and the top tenth at 92%.",
        "One owner had the number in the practice software for more than a year before watching it.",
      ],
      figure: {
        kind: "share",
        value: "76%",
        label: "of patients leave with the next visit booked",
        on: 76,
        total: 100,
        caption: "The top tenth of practices reach 92%.",
      },
      strong: "Nine or more, and someone sees the number every week.",
      deeper: "Seven or fewer, or nobody tracks it.",
      look: "Patients overdue for a cleaning with nothing booked. A reminder on a set date is a fixed step and needs no AI.",
    },
    {
      ask: "Which software do you use, and what have you added to it that didn't last?",
      body: [
        "Most practices run on one main system, and a fix that doesn't fit it creates more typing. One new owner said office AI felt a little too early to spend much on. Find out where this owner stands before you describe anything you build.",
      ],
      figure: { kind: "agree", number: "Patients leaving with a next visit", seenIn: "Their own practice software" },
      strong: "Names the system, what they tried, and what the team still does by hand.",
      deeper: "Many tools, none connected, and nobody sure who uses them.",
      look: "One number their software already reports. Agree on it, then report that number.",
    },
  ],
  fix: [
    "You should now know whether the gap is new patients, treatment that never got a date, or people who stopped coming. Each one points to a different fix.",
    "Leave room in the price. One accounting firm's dental clients spent [60% to 66%](pkf) of collections on overhead in the size bands it published, before the owners were paid.",
  ],
  sources: [
    { key: "liine", href: "https://www.liine.com/wp-content/uploads/dlm_uploads/2024/02/Dentistry-Marketing-Benchmark-Report-2024.pdf", name: "Dentistry Marketing Benchmark Report, Liine", note: "Nearly 50,000 new patient leads from practices that use Liine, 2023." },
    { key: "checklist", href: "https://henryscheinone.com/insights/blogs/dental-practice-performance-checklist-2026", name: "Dental Practice Performance Checklist, Henry Schein One", note: "Case acceptance and next visits booked, average and top tenth, 2026." },
    { key: "pkf", href: "https://www.pkfod.com/wp-content/uploads/2025/11/PKFOD-2025-Dental-Book-Final.pdf", name: "Dental Book 2025, PKF O'Connor Davies", note: "Overhead by practice size, from the firm's own dental clients." },
  ],
};
