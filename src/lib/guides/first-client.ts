import { Users } from "lucide-react";
import type { StarterGuide } from "./types";

export const FIRST_CLIENT: StarterGuide = {
  slug: "find-your-first-client",
  name: "Your First Client",
  icon: Users,
  title: "Find Your First Client",
  end: "Through People You Know.",
  card: ["Your First", "Client, Through", "*People You Know.*"],
  description:
    "How a new automation or AI agency finds a first client through people it knows: who to list, what to say, how often to write and when to follow up.",
  intro:
    "In the first-client stories we read from builders, someone they already knew or a referral came up more than any other source, ahead of cold calls, cold email and freelance sites.",
  after: "These five steps take you from the contacts in your phone to an introduction. Each number links to where it was published.",
  topics: [
    { id: "make-the-list", topic: "Make the List" },
    { id: "sort-it", topic: "Sort It" },
    { id: "share-your-news", topic: "Share Your News" },
    { id: "keep-going", topic: "Keep Going" },
    { id: "report-back", topic: "Report Back" },
  ],
  questions: [
    {
      ask: "Write down everyone who would remember you.",
      body: [
        "Look in three places: the contacts in your phone, the business addresses in your inbox from the last 18 months, and the people you're connected to online. Aim for 100 to 200 names.",
        "Keep people who don't own a business. You'll be asking who they know, and an old coworker or a cousin may know the owner you need to meet.",
      ],
      figure: {
        kind: "list",
        title: "Three Places to Look",
        rows: ["The contacts in your phone", "Business addresses in your inbox", "People you're connected to online"],
        caption: "The same person will turn up more than once. Keep one line for each.",
      },
      strong: "Names you had forgotten, from old jobs, school or a team you played on.",
      deeper: "Crossing people off because “they wouldn't need this.”",
      look: "Your phone. Scroll the whole contact list once before you open anything else.",
    },
    {
      ask: "Sort the list by how close you are.",
      body: [
        "The closest 10 to 20 people get a call, a voice note or a short video made for them. The next 50 to 100 get a personal message. Everyone else can hear the news in one public post.",
        "If you haven't talked to someone in years, catch up first and ask later. They can still help: in [a 2011 study](ties), executive MBA students asked people they had lost touch with for input on a work project, and it compared well with input from their current contacts.",
      ],
      figure: {
        kind: "pair",
        items: [
          { name: "The Closest 10 to 20", value: "A Call", line: "Or a voice note, or a short video made for them" },
          { name: "The Next 50 to 100", value: "A Message", line: "Written to one person, with their name in it" },
        ],
        caption: "Everyone else hears it in one public post.",
      },
      strong: "You can say how you know each person in the first two groups.",
      deeper: "One message pasted to the whole list. People can tell.",
      look: "The ten people you'd be comfortable calling today.",
    },
    {
      ask: "Tell them your news, then ask who they know.",
      body: [
        "Say what you're working on, why you started and who you want to help. Then ask: “Who do you know that I should talk to?” They can answer that without deciding whether to buy anything.",
        "People say yes more than you'd guess. In [Stanford research](ask), people expected to have to ask about 50% more people than they really did before someone agreed to help.",
      ],
      figure: {
        kind: "list",
        title: "What Goes in the Message",
        rows: ["What you're working on", "Why you started", "Who you want to help, and who they know"],
        caption: "Leave out the price, the demo link and the request for a meeting.",
      },
      strong: "“My sister runs a dental office. Want me to ask her?”",
      deeper: "“Sounds great, good luck!” Name the kind of business again, such as plumbing companies with 5 to 20 people.",
      look: "Your own reason. “I'm working on” reads like news. “I'm launching” reads like an ad.",
    },
    {
      ask: "Write to a few people every day.",
      body: [
        "Ten to 25 messages a day is a pace you can keep while each one is still personal. If someone doesn't answer, write once more after about ten days, then stop.",
        "Most people wait to be recommended. In a 2022 survey, [36% of freelancers](asked) said they never ask for referrals. And a message out of the blue is more welcome than it feels: in [studies with more than 5,900 people](reach), those who reached out underestimated how much it was appreciated.",
      ],
      figure: {
        kind: "share",
        value: "36%",
        label: "of freelancers said they never ask for referrals",
        on: 36,
        total: 100,
        caption: "Only 16% said they ask regularly.",
      },
      strong: "A list that shows who you wrote to, who replied and who is due one follow-up.",
      deeper: "A second follow-up. By then it's a no, or a bad week.",
      look: "A time of day. Ten messages fit before lunch.",
    },
    {
      ask: "Tell people what happened.",
      body: [
        "Thank anyone who gives you a name, the same day. Then tell them how the conversation went, whether or not it became a sale. People who hear back are more willing to introduce you again.",
        "Write to the rest of the list when you have news: a first client, a finished build, a result the client can show. Each one is a new reason to be in touch.",
      ],
      figure: {
        kind: "list",
        title: "Three Times to Write Back",
        rows: ["When they give you a name", "After you've talked to that person", "When the first build has a result"],
        caption: "Leave the client's name out unless they said you can use it.",
      },
      strong: "The same person sends you a second name.",
      deeper: "You're only in touch when you need something.",
      look: "Anyone who has already given you a name and never heard how it went.",
    },
  ],
  fixTitle: ["Then Prepare", "for the Call."],
  fix: [
    "An introduction gets you a conversation. Treat it like any sales call: read their website, call their number after hours, and take the questions from the guide for their industry.",
    "If they want to start small, offer a short paid pilot with one number to check. If you do any work for free, agree in writing on what it covers and when it ends.",
  ],
  sources: [
    { key: "ties", href: "https://econpapers.repec.org/RePEc:inm:ororsc:v:22:y:2011:i:4:p:923-939", name: "Dormant Ties: The Value of Reconnecting, Organization Science", note: "Daniel Levin, Jorge Walter and Keith Murnighan, 2011. Executive MBA students and one work project each." },
    { key: "ask", href: "https://www.gsb.stanford.edu/insights/francis-flynn-if-you-want-something-ask-it", name: "If You Want Something, Ask for It, Stanford Graduate School of Business", note: "Published July 2008. The requests were small, such as filling in a questionnaire." },
    { key: "asked", href: "https://mailchimp.com/en-ca/andco/resources/the-power-of-referrals/", name: "The Power of Referrals, Mailchimp", note: "2022 Mailchimp & Co Benchmark Report: more than 2,000 agencies and freelancers in 63 countries." },
    { key: "reach", href: "https://www.sciencedaily.com/releases/2022/07/220711095206.htm", name: "Reaching Out Study, ScienceDaily", note: "From the American Psychological Association; published July 2022." },
  ],
};
