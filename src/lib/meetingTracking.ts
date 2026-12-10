/**
 * Conversion tracking for /meeting only.
 *
 * GA4 runs inside the site's Google Tag Manager container (Google tag G-N87WR51BXC). The events
 * below are sent as gtag() commands on the shared dataLayer, which that Google tag reads, so
 * they reach GA4 without new GTM tags. They must name the tag in `send_to`: a Google tag
 * deployed by GTM ignores page-level gtag() events without it. The Meta Pixel is the one
 * already initialised in index.html.
 *
 * Consent: nothing is sent unless Cookiebot reports the matching consent at that moment
 * (statistics for GA4, marketing for the Meta Pixel). No booking details (names, e-mails,
 * answers, Calendly URIs) are ever sent: every event carries only the parameters listed here.
 */

export type MeetingCtaPosition = "header" | "hero" | "trip" | "pricing" | "sticky" | "final";

type TrackingWindow = Window & {
  Cookiebot?: { consent?: { statistics?: boolean; marketing?: boolean } };
  dataLayer?: unknown[];
  fbq?: (...args: unknown[]) => void;
};

const w = () => window as TrackingWindow;

function consent() {
  const c = w().Cookiebot?.consent;
  return { statistics: !!c?.statistics, marketing: !!c?.marketing };
}

/** gtag() as the Google tag expects it: an `arguments` object pushed to the dataLayer. */
function gtag(..._args: unknown[]) {
  // eslint-disable-next-line prefer-rest-params
  (w().dataLayer = w().dataLayer || []).push(arguments);
}

/** The GA4 Google tag in the GTM container. */
const GA4_TAG_ID = "G-N87WR51BXC";

function ga4(event: string, params: Record<string, string> = {}) {
  if (!consent().statistics) return;
  gtag("event", event, { ...params, send_to: GA4_TAG_ID });
}

/** Click on any "Выбрать время встречи" / "Обсудить участие" button. Not a conversion. */
export function trackMeetingCta(position: MeetingCtaPosition) {
  ga4("meeting_cta_click", { cta_position: position });
}

const BOOKED_KEY = "nc_meeting_booked";

function alreadyCounted(id: string): boolean {
  try {
    const seen = JSON.parse(sessionStorage.getItem(BOOKED_KEY) || "[]") as string[];
    if (seen.includes(id)) return true;
    sessionStorage.setItem(BOOKED_KEY, JSON.stringify([...seen, id].slice(-20)));
    return false;
  } catch {
    return false;
  }
}

/** Id of one booking, used only locally to avoid counting it twice; never sent anywhere. */
function bookingId(payload: unknown): string {
  const p = payload as { event?: { uri?: string }; invitee?: { uri?: string } } | undefined;
  return p?.invitee?.uri || p?.event?.uri || "booking";
}

/**
 * Handles one Calendly embed event. `state` lives for one mount of the calendar, so a view or
 * a booking reported twice by Calendly is counted once.
 */
export function handleCalendlyEvent(
  event: string,
  payload: unknown,
  state: { viewed: boolean; booked: Set<string> },
) {
  switch (event) {
    case "calendly.event_type_viewed":
      if (state.viewed) return;
      state.viewed = true;
      ga4("calendar_view");
      return;
    case "calendly.date_and_time_selected":
      ga4("meeting_time_selected");
      return;
    case "calendly.event_scheduled": {
      // The only real conversion: a booking Calendly has confirmed.
      const id = bookingId(payload);
      if (state.booked.has(id)) return;
      state.booked.add(id);
      if (alreadyCounted(id)) return;
      ga4("meeting_booked");
      const fbq = w().fbq;
      if (consent().marketing && typeof fbq === "function") fbq("track", "Schedule");
      return;
    }
    default:
      return;
  }
}
