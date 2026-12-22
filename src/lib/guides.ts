/** A published page a guide's number comes from. */
export type Source = { href: string; name: string; note: string };

export type GuideQuestion = {
  /** Anchor on the guide's page. */
  id: string;
  /** Short name for lists. */
  topic: string;
  ask: string;
  strong: string;
  deeper: string;
  look?: string;
};

export type Guide = {
  href: string;
  industry: string;
  title: string;
  description: string;
  questions: GuideQuestion[];
  sources: Source[];
};

export const GUIDES_HREF = "/guides";

export const HVAC_GUIDE: Guide = {
  href: "/guides/hvac-owner-questions",
  industry: "HVAC",
  title: "Five Questions to Ask an HVAC Owner",
  description:
    "What to ask an HVAC owner before you suggest a fix: repairs and new systems, calls, unsold quotes, slow months and past tools, with the answers to listen for.",
  questions: [
    {
      id: "split",
      topic: "Repairs or New Systems",
      ask: "Roughly how does your year split between repairs, maintenance and new systems?",
      strong: "A rough split by department.",
      deeper:
        "One total for everything. Ask for a normal repair ticket and a normal install price, and keep them apart for the rest of the call.",
    },
    {
      id: "calls",
      topic: "Who Picks Up",
      ask: "When someone calls, who picks up? What about at lunch, or after five?",
      strong: "A named person covers each gap, and the booking rate is tracked.",
      deeper: "“It goes to voicemail”, or a guess that nearly everyone gets booked.",
      look: "Why calls don't get booked. An unanswered phone, a full schedule and a caller who only wanted a price need three different fixes. A text back after a missed call is a fixed step and needs no AI.",
    },
    {
      id: "quotes",
      topic: "Unsold Quotes",
      ask: "Of ten system quotes, how many turn into jobs? What happens to the rest?",
      strong: "A known rate, and a set follow-up with someone's name on it.",
      deeper: "“They'll call if they want it.”",
      look: "A list of open quotes and a follow-up schedule. These people already asked for a price.",
    },
    {
      id: "slow-months",
      topic: "Slow Months",
      ask: "What do your slow months look like, and what do you do to fill them?",
      strong: "A plan made before the season, with a count of members.",
      deeper: "“We wait for the weather”, or visits that are overdue.",
      look: "Members due for a visit and past customers nobody has called, listed from the job history they already have.",
    },
    {
      id: "past-tools",
      topic: "What They've Tried",
      ask: "Have you tried an agency or an AI phone tool? How did that go?",
      strong: "Clear lessons about what worked and what didn't.",
      deeper: "They still pay for something and aren't sure what it does.",
      look: "One number the owner can check without you, such as jobs booked per week. Agree on it, then report that number.",
    },
  ],
  sources: [
    {
      href: "https://www.achrnews.com/articles/165799-survey-reveals-strategies-to-boost-hvac-close-rates-by-double-digits",
      name: "ACCA and Farmington Consulting Group Survey, ACHR News",
      note: "Service ticket and close rate. More than 1,000 contractors; published February 2026.",
    },
    {
      href: "https://www.servicetitan.com/blog/data-call-booking-rates",
      name: "Call Booking Rates, ServiceTitan",
      note: "June 2022 data from more than 3,000 trade businesses that use ServiceTitan.",
    },
    {
      href: "https://www.achrnews.com/articles/153922-homeowners-contractors-mutually-support-maintenance-agreements",
      name: "Maintenance Agreement Survey, ACHR News",
      note: "100 HVAC contractors; published December 2023.",
    },
    {
      href: "https://contractingbusiness.com/industry-news/news/55336587/hvac-study-reveals-key-drivers-of-contractor-profitability-and-growth",
      name: "HVAC Profitability Study, Contracting Business",
      note: "Average net profit; published December 2025.",
    },
  ],
};

/** Every published guide, newest first. */
export const GUIDES: Guide[] = [HVAC_GUIDE];
