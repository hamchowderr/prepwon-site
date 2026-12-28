import type { LucideIcon } from "lucide-react";

/** A published page a guide's number comes from. Body text cites it as `[words](key)`. */
export type Source = { key: string; href: string; name: string; note: string };

/** The picture beside a question. */
export type Figure =
  /** Two kinds of work in one business. */
  | { kind: "pair"; items: [PairItem, PairItem]; caption: string }
  /** A published share, drawn as dots. */
  | { kind: "share"; value: string; label: string; on: number; total: 20 | 100; caption: string }
  /** Things to ask for when no solid number is published. */
  | { kind: "list"; title: string; rows: [string, string, string]; caption: string }
  /** The one number to agree on with the owner. */
  | { kind: "agree"; number: string; seenIn: string };

export type PairItem = { name: string; value: string; line: string };

export type GuideQuestion = {
  ask: string;
  body: string[];
  figure: Figure;
  strong: string;
  deeper: string;
  look: string;
};

type GuideText = {
  slug: string;
  icon: LucideIcon;
  title: string;
  description: string;
  intro: string;
  /** One per section. */
  questions: [GuideQuestion, GuideQuestion, GuideQuestion, GuideQuestion, GuideQuestion];
  fix: [string, string];
  sources: Source[];
};

/** What to ask an owner in one industry. Its sections are SECTIONS. */
export type Guide = GuideText & {
  industry: string;
  /** The industry's line on the link picture, with the accent part in asterisks. */
  card: string;
  /** Whose talks and interviews the questions come from, such as "HVAC owners". */
  heardFrom: string;
};

export type GuideSection = { id: string; topic: string };

/** Someone else's published result. */
export type CaseStudy = { industry: string; business: string; work: string; result: string; publisher: string; href: string };

/** For a builder with no clients yet: five steps in place of five questions. */
export type StarterGuide = GuideText & {
  /** Its short name on the Guides page. */
  name: string;
  /** The rest of the heading, in the accent color. */
  end: string;
  /** The lines on the link picture, with the accent part in asterisks. */
  card: [string, string, string];
  /** What the five steps are, under the intro. */
  after: string;
  topics: [GuideSection, GuideSection, GuideSection, GuideSection, GuideSection];
  /** The heading over `fix`: plain part, then accent part. */
  fixTitle: [string, string];
  cases?: CaseStudy[];
};

export type AnyGuide = Guide | StarterGuide;
