export const GUIDES_HREF = "/guides";

/** Every guide's page, in the order of GUIDES. Kept apart so the menu and sitemap don't load the guides' text. */
export const GUIDE_HREFS = ["hvac-owner-questions"].map((slug) => `${GUIDES_HREF}/${slug}`);
