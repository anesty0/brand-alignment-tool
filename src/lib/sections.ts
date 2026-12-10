/** Destinations the spring 2027 landing header links to. Each one is a section of that page. */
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
 * scroll within the page.
 */
export type PageSections = Partial<Record<NavTarget, string>>;

/** The spring 2027 landing page (both versions): every section id is the destination's own name. */
export const HOME_SECTIONS: PageSections = {
  about: "about",
  participants: "participants",
  program: "program",
  hotels: "hotels",
  options: "options",
  founders: "founders",
  faq: "faq",
};

/** /meeting: the same sections, but the header's participation button leads to the meeting booking. */
export const MEETING_SECTIONS: PageSections = { ...HOME_SECTIONS, options: "meeting" };
