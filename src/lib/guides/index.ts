import { GUIDES_HREF } from "@/lib/guide-links";
import { CLEANING } from "./cleaning";
import { DENTAL } from "./dental";
import { DETAILING } from "./detailing";
import { GYM } from "./gym";
import { HVAC } from "./hvac";
import { LAW } from "./law";
import { MED_SPA } from "./med-spa";
import { MEDICAL } from "./medical";
import { MOVING } from "./moving";
import { ONLINE } from "./online";
import { PROPERTY } from "./property";
import { RESTAURANT } from "./restaurant";
import { ROADSIDE } from "./roadside";
import { ROOFING } from "./roofing";
import { SALON } from "./salon";
import { TRADES } from "./trades";
import { TRUCKING } from "./trucking";
import type { Guide } from "./types";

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

export const guideHref = (guide: Guide) => `${GUIDES_HREF}/${guide.slug}`;
