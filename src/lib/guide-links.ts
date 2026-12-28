export const GUIDES_HREF = "/guides";

/** Every guide's page, in the order of GUIDES. Kept apart so the menu and sitemap don't load the guides' text. */
export const GUIDE_HREFS = [
  "hvac-owner-questions",
  "dental-owner-questions",
  "roofing-owner-questions",
  "med-spa-owner-questions",
  "law-firm-owner-questions",
  "property-management-owner-questions",
  "medical-practice-owner-questions",
  "cleaning-owner-questions",
  "contractor-owner-questions",
  "moving-company-owner-questions",
  "gym-owner-questions",
  "salon-owner-questions",
  "restaurant-owner-questions",
  "car-detailing-owner-questions",
  "towing-company-owner-questions",
  "trucking-owner-questions",
  "online-business-owner-questions",
  "find-your-first-client",
  "choose-an-industry",
  "no-past-work",
].map((slug) => `${GUIDES_HREF}/${slug}`);
