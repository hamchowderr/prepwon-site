import { Syringe } from "lucide-react";
import type { Guide } from "./types";

export const MED_SPA: Guide = {
  slug: "med-spa-owner-questions",
  industry: "Med Spa",
  icon: Syringe,
  title: "Five Questions to Ask a Med Spa Owner",
  card: "Med Spa *Owner.*",
  description:
    "What to ask a med spa owner before you suggest a fix: treatments, new inquiries, people who don't book, the next visit and past tools.",
  intro:
    "Ads for new patients are an easy thing to offer a med spa. The owner may already have thousands of past patients nobody has called, a front desk with no script, or a full book that makes little profit.",
  heardFrom: "med spa owners",
  questions: [
    {
      ask: "What brings in most of your money: injections, lasers, skin or weight loss?",
      body: [
        "The costs are different. Injections use up product with every visit. A laser payment is due each month whether or not anyone books it.",
        "Then ask for a normal visit. The median ticket among med spas on Zenoti's software was [$216](benchmark) in its 2026 report, and $484 for the top tenth.",
      ],
      figure: {
        kind: "pair",
        items: [
          { name: "Injections", value: "Per Visit", line: "Product and provider time every time" },
          { name: "Lasers and Devices", value: "Per Month", line: "The payment is due, booked or not" },
        ],
        caption: "Ask if any machine is sitting idle.",
      },
      strong: "Knows the split, and what is left after product and staff time.",
      deeper: "“Everything”, or total revenue only.",
      look: "Revenue by treatment for one month, next to how often each device was used.",
    },
    {
      ask: "When someone fills in a form, who calls them, and how soon?",
      body: [
        "Then ask how many times they try. One practice calls within minutes and tries five times over two weeks.",
        "Liine's 2023 data for aesthetics and cosmetic surgery shows [42.6% of inquiries](liine) became appointments.",
      ],
      figure: {
        kind: "share",
        value: "43%",
        label: "of aesthetics inquiries became appointments",
        on: 43,
        total: 100,
        caption: "Inquiries that came from marketing booked less often: 38%.",
      },
      strong: "A named person, within minutes, with a set number of tries.",
      deeper: "“They get a text”, or one try and then nothing.",
      look: "The last twenty inquiries, with the time of the first reply. Reminders to call again are a fixed step and need no AI.",
    },
    {
      ask: "Of the last twenty inquiries, how many came in and paid? What about the others?",
      body: [
        "Price is a common sticking point. An offer brings in a caller, and the full plan costs more than the offer. Ask whether the desk gives a likely price range before the visit, so nobody is surprised in the room.",
      ],
      figure: {
        kind: "list",
        title: "Ask About the Ones Who Didn't Book",
        rows: ["Did anyone give them a price range?", "Did anyone try them again?", "Are they still on a list?"],
        caption: "Published rates differ by source, so their own count is worth more.",
      },
      strong: "Checks the system and gives a real count.",
      deeper: "A round guess, or “the injector handles that.”",
      look: "People who asked in the last six months and never came in, with a reason next to each name.",
    },
    {
      ask: "Who books the next appointment, and where does it happen?",
      body: [
        "Several owners moved this from the front desk to the treatment room, because patients say yes more easily to the person who treated them.",
        "In data from 782 practices, toxin patients came back for an average of [1.85 treatments a year](toxin). Booking once isn't enough either: patients who booked a second visit cancelled it [37% of the time](cancel).",
      ],
      figure: {
        kind: "share",
        value: "37%",
        label: "of first rebookings are cancelled",
        on: 37,
        total: 100,
        caption: "After a second completed visit, cancellations fall to 4%.",
      },
      strong: "The provider, in the room, with a date in mind.",
      deeper: "“They call us when they're ready.”",
      look: "Patients with no visit in six months, and first rebookings that need a confirmation.",
    },
    {
      ask: "What have you tried before, and why did you stop?",
      body: [
        "Med spa owners meet a lot of equipment reps and marketing companies. Two we heard would not let anyone outside the practice, or an AI voice, handle patient calls. Find out where this owner stands before you describe anything you build.",
      ],
      figure: { kind: "agree", number: "New patients seen per week", seenIn: "Their own booking system" },
      strong: "Judged it on new patients, and can say what changed.",
      deeper: "“It didn't feel like it worked.”",
      look: "One number the owner can check without you. Agree on it, then report that number.",
    },
  ],
  fix: [
    "You should now know whether the gap is the first call, the price talk, or the second visit. A practice with a full book needs a different fix from one with empty rooms.",
    "Check capacity before you suggest more leads. Staff at the median med spa on Zenoti were booked [38%](benchmark) of the time, and at the top tenth 80%.",
  ],
  sources: [
    { key: "benchmark", href: "https://www.zenoti.com/en-uk/thecheckin/the-2026-beauty-and-wellness-benchmark-report-medspa-edition", name: "2026 Benchmark Report, Medspa Edition, Zenoti", note: "Average ticket and staff use at med spas on Zenoti's software." },
    { key: "liine", href: "https://www.liine.com/wp-content/uploads/dlm_uploads/2024/02/Specialty-Healthcare-Marketing-Benchmark-Report-Q1-2024.pdf", name: "Specialty Healthcare Marketing Benchmark Report, Liine", note: "Inquiries that became appointments, by specialty, 2023." },
    { key: "toxin", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10461716", name: "Toxin Treatment Study, PubMed Central", note: "690,513 patients at 782 practices. Medical writing paid for by a toxin maker." },
    { key: "cancel", href: "https://www.zenoti.com/thecheckin/medspa-cancellation-rate", name: "Medspa Cancellation Rate, Zenoti", note: "Cancellations by rebooking stage, 2025 data." },
  ],
};
