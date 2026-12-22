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

export type Guide = {
  slug: string;
  industry: string;
  icon: LucideIcon;
  title: string;
  /** The industry's line on the link picture, with the accent part in asterisks. */
  card: string;
  description: string;
  intro: string;
  /** Whose talks and interviews the questions come from, such as "HVAC owners". */
  heardFrom: string;
  /** One per section, in the order of SECTIONS. */
  questions: [GuideQuestion, GuideQuestion, GuideQuestion, GuideQuestion, GuideQuestion];
  fix: [string, string];
  sources: Source[];
};
