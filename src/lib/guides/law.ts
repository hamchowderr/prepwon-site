import { Scale } from "lucide-react";
import type { Guide } from "./types";

export const LAW: Guide = {
  slug: "law-firm-owner-questions",
  industry: "Law Firm",
  icon: Scale,
  title: "Five Questions to Ask a Law Firm Owner",
  card: "Law Firm *Owner.*",
  description:
    "What to ask a law firm owner before you suggest a fix: case types, new inquiries, undecided clients, referrals and past tools, with the answers to listen for.",
  intro:
    "Answering every call is an easy thing to offer a law firm. Slow replies may be the problem. So may the wrong kind of case, a consult booked too far out, or one referral source that sends most of the work.",
  heardFrom: "law firm owners",
  questions: [
    {
      ask: "What kinds of cases do you want more of, and which do you wish you got fewer of?",
      body: [
        "An injury firm is paid a share when the case settles, often more than a year later. Family, criminal and estate clients usually pay the firm directly. The median cost of a divorce was [$7,000](divorce) in one survey.",
        "Ask for the firm's average fee. A settlement is the client's money, so never treat it as the firm's revenue.",
      ],
      figure: {
        kind: "pair",
        items: [
          { name: "Injury", value: "At the End", line: "A share of the settlement, after months of work" },
          { name: "Family, Criminal, Estate", value: "Up Front", line: "A fee or retainer, sometimes on a plan" },
        ],
        caption: "The same number of new clients means very different cash.",
      },
      strong: "Names one or two case types, and why.",
      deeper: "“Anything that comes in.”",
      look: "The last ten signed cases: type, fee, and where each came from.",
    },
    {
      ask: "If someone calls at two while you're in court, what happens?",
      body: [
        "In 2019 the software company Clio had researchers contact law firms as if they needed help. [60% of 1,000 firms](clio) never answered the email. Of 500 firms called, 27% never picked up or called back.",
      ],
      figure: {
        kind: "share",
        value: "60%",
        label: "of law firms never answered an emailed inquiry",
        on: 60,
        total: 100,
        caption: "1,000 US firms, 2019. Send the form yourself before the call.",
      },
      strong: "A named person answers and books the consult.",
      deeper: "Voicemail, or “they call back.”",
      look: "The website form. Ask when someone last tested it. One marketer said nearly every audit turns up a broken form.",
    },
    {
      ask: "When a good one says “let me think about it”, who calls them, and how many times?",
      body: [
        "Then ask how soon a new person can talk to someone who can sign them up. One firm owner saw people stop showing up once the wait passed twelve hours.",
        "Many firms call once. The person keeps looking, and signs with whoever calls next.",
      ],
      figure: {
        kind: "list",
        title: "Three Things to Count",
        rows: ["Days until the first open consult", "Calls made after a “maybe”", "Good cases that signed, out of ten"],
        caption: "We found no solid published signing rate by case type.",
      },
      strong: "Several tries over a few days, and someone writes them down.",
      deeper: "Once, or nobody.",
      look: "Good cases from the last month that didn't sign. A follow-up schedule is a fixed step and needs no AI.",
    },
    {
      ask: "What do past clients and the people who refer you hear from you?",
      body: [
        "Most clients won't need a second divorce or a second injury case. They do know other people. One firm lost the lawyer who sent 70% of its cases, in one day.",
        "Ask where the last ten good clients came from, and listen for one name that keeps coming up.",
      ],
      figure: {
        kind: "list",
        title: "Who Should Hear From the Firm",
        rows: ["Clients whose case just closed", "Lawyers and advisers who refer", "Estate clients whose plan is out of date"],
        caption: "Check the date of the newest review before the call.",
      },
      strong: "A set schedule, and several sources that are tracked.",
      deeper: "Nothing after the case closes, or one source for most of the work.",
      look: "Closed cases with no review request. State bar rules cover how a firm may ask, so the lawyer approves the wording.",
    },
    {
      ask: "Who has done your marketing or your intake, and how did that go?",
      body: [
        "The complaints we heard were about agencies that report case counts and not what each case earned, vendors who are slow to reply, and phone trees. Ask this before you describe anything you build.",
      ],
      figure: { kind: "agree", number: "Consults held per week", seenIn: "Their own calendar" },
      strong: "Knows what a signed case costs, by source.",
      deeper: "Knows the monthly spend and nothing after it.",
      look: "One number the owner can check without you. Agree on it, then report that number.",
    },
  ],
  fix: [
    "You should now know whether good cases go unanswered, go undecided, or never arrive. Suggest one fix for that gap.",
    "Keep the lawyer in charge of anything that sounds like advice. Booking, reminders and document requests are fixed steps. Whether to take a case is the firm's decision.",
  ],
  sources: [
    { key: "clio", href: "https://abovethelaw.com/2019/11/clios-latest-legal-trends-report-reveals-a-troubling-truth-about-lawyers/", name: "Clio Legal Trends Report, Above the Law", note: "1,000 firms emailed and 500 called; 2019." },
    { key: "divorce", href: "https://www.fool.com/money/research/average-cost-of-divorce/", name: "Average Cost of Divorce, The Motley Fool", note: "Median and average from Martindale-Nolo Research." },
  ],
};
