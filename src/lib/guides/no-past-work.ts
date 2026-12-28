import { PhoneCall } from "lucide-react";
import type { StarterGuide } from "./types";

export const NO_PAST_WORK: StarterGuide = {
  slug: "no-past-work",
  name: "No Past Work Yet",
  icon: PhoneCall,
  title: "How to Run a Sales Call",
  end: "With No Past Work.",
  card: ["A Sales Call", "With No Past", "*Work to Show.*"],
  description:
    "What to say on a sales call when you have no past clients, with 14 published case studies by industry, each linked to the company that published it.",
  intro:
    "An owner will ask who else you've done this for. You can answer that honestly before you have a client, with someone else's published result, a demo and what you found about their own business.",
  after: "These five steps get you there. Below them are 14 published case studies by industry, each with who published it.",
  topics: [
    { id: "say-it-plainly", topic: "Say It Plainly" },
    { id: "use-a-published-result", topic: "Use a Published Result" },
    { id: "bring-their-own-evidence", topic: "Bring Their Own Evidence" },
    { id: "let-them-try-it", topic: "Let Them Try It" },
    { id: "start-small", topic: "Start Small" },
  ],
  questions: [
    {
      ask: "“You'd be one of my first clients. Here's what I can show you.”",
      body: [
        "Say it before they ask. An owner who finds out later will wonder what else you left out.",
        "Never make up a client or a quote. In the US, the Federal Trade Commission's rule on testimonials covers [fake and false ones](ftc), including those someone else wrote for you.",
      ],
      figure: {
        kind: "list",
        title: "What You Can Show Today",
        rows: ["A published result from their industry", "What you found about their business", "A demo they can try"],
        caption: "None of these needs a past client.",
      },
      strong: "“Okay. What have you got?”",
      deeper: "“So we'd be the test?” Offer a small first piece with an end date.",
      look: "Your own website and profile. Take off anything that suggests clients you don't have.",
    },
    {
      ask: "“This is a dental practice in California. I didn't build it.”",
      body: [
        "Use a published case study to show that the problem is common and can be fixed. Say who published it and send the link.",
        "Then come back to the owner. The practice in the study has its own prices, calls and staff, so its number is not a promise. Ask for theirs.",
      ],
      figure: {
        kind: "pair",
        items: [
          { name: "What It Shows", value: "It's Fixable", line: "Someone in their industry had this and changed it" },
          { name: "What It Doesn't", value: "Their Number", line: "Different calls, prices and staff" },
        ],
        caption: "Most are published by the company whose software was used.",
      },
      strong: "“That sounds like us.”",
      deeper: "“So I'd get the same?” Say you don't know yet, and ask for their number.",
      look: "The case study for their industry in the list below. Read the whole page before the call.",
    },
    {
      ask: "Look at their business before you talk to them.",
      body: [
        "What you find about them is better proof than anyone's case study. Call after hours and write down what happens. Read their last twenty reviews. Try to book on their website.",
        "In a 2019 test, [27% of 500 law firms](clio) never picked up or called back. If this business answers on the second ring, say so. You've learned where not to look.",
      ],
      figure: {
        kind: "share",
        value: "27%",
        label: "of 500 law firms never picked up or returned the call",
        on: 27,
        total: 100,
        caption: "Your own test of one business tells its owner more.",
      },
      strong: "They ask what else you noticed.",
      deeper: "“That only happened once.” It may have. Ask how they'd know.",
      look: "The date and time of everything you tried, so the owner can check it.",
    },
    {
      ask: "Show the before and after for this business.",
      body: [
        "Put what happens now next to what would happen with the fix, using their name, their services and a question their customers ask. Then let the owner try it themselves.",
        "Say which parts are made up for the demo. Say what it doesn't do yet, too, because they'll find out in the first week anyway.",
      ],
      figure: {
        kind: "list",
        title: "Say With Every Demo",
        rows: ["Which parts are made up", "Which numbers are estimates", "What it does not do"],
        caption: "Say it out loud, and put it in what you send after.",
      },
      strong: "They start testing it with their own hard questions.",
      deeper: "They watch politely. Hand it over and stop talking.",
      look: "The one moment where a customer is lost today. Build the demo around it.",
    },
    {
      ask: "Offer one small, paid first piece.",
      body: [
        "Pick one gap, one number and an end date. A small paid pilot asks for less trust than a full project, and the owner still has a reason to use it.",
        "Write down the number before you start. Without it, nobody can say later whether anything changed.",
      ],
      figure: { kind: "agree", number: "After-hours calls answered", seenIn: "Their own phone log" },
      strong: "They tell you which number they'd want to see move.",
      deeper: "“Do it free and we'll see.” Ask what they'd need to see to pay for it.",
      look: "The gap you found yourself, because you already know it's there.",
    },
  ],
  fixTitle: ["Then Write", "Your Own."],
  fix: [
    "When the pilot ends, write down what was happening before, what you built, and the number before and after, with the dates. Do it even if the result is small.",
    "Ask the owner in writing if you can publish it, and whether you can use their name. That page is your answer the next time someone asks who else you've worked with.",
  ],
  cases: [
    { industry: "HVAC", business: "Arctic Air, Georgetown, Texas", work: "Answering calls and booking service visits", result: "30% more revenue. No period given.", publisher: "Podium", href: "https://www.podium.com/case-study/arctic-air" },
    { industry: "Dental", business: "Citrus Heights Dental, California", work: "Recall messages, reminders and confirmations", result: "No-shows down 55%, and ten times more recall appointments. No period given.", publisher: "Solutionreach", href: "https://www.solutionreach.com/case-study/dental-practice-schedules-10x-more-recall-appointments" },
    { industry: "Roofing", business: "Summit Roofing and Restoration", work: "Roof measurements and filled-in estimates", result: "Estimates that took days take 10 to 15 minutes.", publisher: "ServiceTitan", href: "https://www.servicetitan.com/blog/success-story-summit-roofing-first-visit-close-rate" },
    { industry: "Med Spa", business: "VIO Med Spa, 28 locations", work: "Replies to texts outside business hours", result: "No-shows down 35% from May to September 2022, and more than 45 hours saved a month.", publisher: "Zenoti", href: "https://www.zenoti.com/resources/vio-med-spa" },
    { industry: "Law Firm", business: "Levinson & Stefani, Chicago", work: "Lead scoring, agreements and welcome messages", result: "75% less manual intake work. No period given.", publisher: "Lawmatics", href: "https://www.lawmatics.com/case-study/levinson-and-stefani" },
    { industry: "Property Management", business: "Sun Property Group, Greater Boston", work: "Replies to renters, screening questions and tour booking", result: "More than 70 hours saved in one month.", publisher: "ApartmentAdvisor", href: "https://partners.apartmentadvisor.com/case-studies/sun-property-group" },
    { industry: "Medical Practice", business: "GPW Health Center", work: "Appointment reminders patients can answer", result: "No-shows down from 32% to 22%. No period given.", publisher: "Luma Health", href: "https://www.lumahealth.io/wp-content/uploads/2022/08/GPW-Health-Center-Luma-Case-Study.pdf" },
    { industry: "Cleaning", business: "Neatfreak Cleaning, Calgary", work: "Invoices and crew schedules", result: "About three hours less admin work a day.", publisher: "Jobber, on CaseStudies.com", href: "https://www.casestudies.com/company/jobber/case-study/neatfreak-cleaning-company-saves-hours-of-administrative-work-just-by-using-jobber" },
    { industry: "Trades and Contractors", business: "Riley Plumbing Heating & Air", work: "Answering calls and booking jobs", result: "Calls booked went from under 50% to 80%. No period given.", publisher: "ServiceTitan", href: "https://www.servicetitan.com/case-studies/riley-voice-agents" },
    { industry: "Moving Company", business: "My Guys Moving & Storage", work: "Booking and recurring storage bills", result: "60% less time to book a job, and about ten hours saved a week.", publisher: "SmartMoving", href: "https://www.smartmoving.com/case-studies/how-switching-software-helped-my-guys-moving-storage-streamline-operation" },
    { industry: "Gym", business: "Gold's Gym Idaho, three clubs", work: "Answering calls and booking tours", result: "410 qualified leads from 4,127 conversations, April to June 2026.", publisher: "ABC Fitness", href: "https://abcfitness.com/abc-articles/410-qualified-leads-in-one-quarter-how-golds-gym-idaho-uses-an-ai-sales-agent-to-save-every-missed-call/" },
    { industry: "Car Detailing", business: "New England Auto Spa, Epping, New Hampshire", work: "Online booking and reminders", result: "99% of customers show up, and 40% book online. No period given.", publisher: "Yocale, on CaseStudies.com", href: "https://www.casestudies.com/company/yocale/case-study/how-new-england-auto-spa-achieved-a-99-show-up-rate-and-60-returning-clients" },
    { industry: "Trucking", business: "Polyak Trucking, Wisconsin", work: "Finding paid hours spent idle in the yard", result: "The owner says it recovered $53,000 in labor costs.", publisher: "FreightWaves, a news site", href: "https://www.freightwaves.com/news/ai-saves-trucking-company-53000-annually" },
    { industry: "Online Business", business: "Obvi, an online supplement store", work: "Answers to common customer questions", result: "More than 150 support tickets a day handled with one and a half people.", publisher: "Gorgias", href: "https://www.gorgias.com/customers/obvi" },
  ],
  sources: [
    { key: "ftc", href: "https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers", name: "Consumer Reviews and Testimonials Rule: Questions and Answers, Federal Trade Commission", note: "Staff guidance on the US rule. For your own case, ask a lawyer." },
    { key: "clio", href: "https://abovethelaw.com/2019/11/clios-latest-legal-trends-report-reveals-a-troubling-truth-about-lawyers/", name: "Clio Legal Trends Report, Above the Law", note: "Test calls to 500 law firms; published November 2019." },
  ],
};
