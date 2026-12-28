import { GUIDES_HREF } from "@/lib/guide-links";
import { CHOOSE_INDUSTRY } from "./choose-industry";
import { CLEANING } from "./cleaning";
import { DENTAL } from "./dental";
import { DETAILING } from "./detailing";
import { FIRST_CLIENT } from "./first-client";
import { GYM } from "./gym";
import { HVAC } from "./hvac";
import { LAW } from "./law";
import { MED_SPA } from "./med-spa";
import { MEDICAL } from "./medical";
import { MOVING } from "./moving";
import { NO_PAST_WORK } from "./no-past-work";
import { ONLINE } from "./online";
import { PROPERTY } from "./property";
import { RESTAURANT } from "./restaurant";
import { ROADSIDE } from "./roadside";
import { ROOFING } from "./roofing";
import { SALON } from "./salon";
import { TRADES } from "./trades";
import { TRUCKING } from "./trucking";
import type { AnyGuide, CaseStudy, Guide, GuideSection, StarterGuide } from "./types";

/** The five sections every guide has, in order. */
export const SECTIONS = [
  { id: "what-they-sell", topic: "What They Sell", covers: "The kinds of work in one business, kept apart" },
  { id: "new-inquiries", topic: "New Inquiries", covers: "Who answers, how fast, and what gets booked" },
  { id: "sales-left-open", topic: "Sales Left Open", covers: "People who asked and never got to a yes or a no" },
  { id: "repeat-business", topic: "Repeat Business", covers: "Who comes back, who leaves, and who refers" },
  { id: "past-tools", topic: "What They've Tried", covers: "Agencies and tools the owner already paid for" },
] as const;

export const GUIDES: Guide[] = [
  HVAC,
  DENTAL,
  ROOFING,
  MED_SPA,
  LAW,
  PROPERTY,
  MEDICAL,
  CLEANING,
  TRADES,
  MOVING,
  GYM,
  SALON,
  RESTAURANT,
  DETAILING,
  ROADSIDE,
  TRUCKING,
  ONLINE,
];

/** For builders with no clients yet. */
export const STARTER_GUIDES: StarterGuide[] = [FIRST_CLIENT, CHOOSE_INDUSTRY, NO_PAST_WORK];

export const ALL_GUIDES: AnyGuide[] = [...GUIDES, ...STARTER_GUIDES];

/** The parts of a guide's page that differ between an industry's guide and a starter guide. */
export type GuideFrame = {
  name: string;
  searchTitle: string;
  end: string;
  after: string;
  listTitle: string;
  sections: readonly GuideSection[];
  /** Whether each section opens with words to say to the owner. */
  asks: boolean;
  fixTitle: [string, string];
  cases: CaseStudy[];
};

export function frameOf(guide: AnyGuide): GuideFrame {
  if ("industry" in guide)
    return {
      name: guide.industry,
      searchTitle: guide.title,
      end: "Before You Suggest Anything.",
      after: `These five questions tell you which one you're looking at. They come from talks and interviews with ${guide.heardFrom} and the people who advise them, checked against published numbers where we could find them.`,
      listTitle: "Before You Suggest Anything",
      sections: SECTIONS,
      asks: true,
      fixTitle: ["Then Pick", "the Fix."],
      cases: [],
    };
  return {
    name: guide.name,
    searchTitle: `${guide.title} ${guide.end.replace(/\.$/, "")}`,
    end: guide.end,
    after: guide.after,
    listTitle: "Five Steps",
    sections: guide.topics,
    asks: false,
    fixTitle: guide.fixTitle,
    cases: guide.cases ?? [],
  };
}

export const guideHref = (guide: AnyGuide) => `${GUIDES_HREF}/${guide.slug}`;
