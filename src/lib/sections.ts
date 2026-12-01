/** Destinations the header links to. Each one is a section of the homepage. */
export type NavTarget =
  | "about"
  | "participants"
  | "program"
  | "hotels"
  | "options"
  | "founders"
  | "faq";

/**
 * Sections the current page renders itself, mapped to their element ids. Header links to these
 * scroll within the page; every other link leads to the homepage section instead.
 */
export type PageSections = Partial<Record<NavTarget, string>>;

/** The homepage (both versions): every section id is the destination's own name. */
export const HOME_SECTIONS: PageSections = {
  about: "about",
  participants: "participants",
  program: "program",
  hotels: "hotels",
  options: "options",
  founders: "founders",
  faq: "faq",
};

/**
 * The /visit/* pages. Their own hotel block (#hotels) is also where the header's participation
 * button leads; the other header links go to the homepage.
 */
export const VISIT_SECTIONS: PageSections = {
  about: "about",
  program: "program",
  hotels: "hotels",
  options: "hotels",
};
