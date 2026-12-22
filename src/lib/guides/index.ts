import { GUIDES_HREF } from "@/lib/guide-links";
import { HVAC } from "./hvac";
import type { Guide } from "./types";

/** The five sections every guide has, in order. */
export const SECTIONS = [
  { id: "what-they-sell", topic: "What They Sell", covers: "The kinds of work in one business, kept apart" },
  { id: "new-inquiries", topic: "New Inquiries", covers: "Who answers, how fast, and what gets booked" },
  { id: "sales-left-open", topic: "Sales Left Open", covers: "People who asked and never got to a yes or a no" },
  { id: "repeat-business", topic: "Repeat Business", covers: "Who comes back, who leaves, and who refers" },
  { id: "past-tools", topic: "What They've Tried", covers: "Agencies and tools the owner already paid for" },
] as const;

export const GUIDES: Guide[] = [HVAC];

export const guideHref = (guide: Guide) => `${GUIDES_HREF}/${guide.slug}`;
