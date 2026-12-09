/**
 * Calendly inline embed for /meeting, using Calendly's official widget script
 * (https://calendly.com/help/advanced-calendly-embed-for-developers).
 *
 * - The script is loaded on demand, once per page load, only by the /meeting page.
 * - The visitor's UTM tags are read from the current URL and handed to Calendly, both to the
 *   inline widget and to the "open in a new window" link, so the booking keeps its campaign.
 */

export const CALENDLY_EVENT_URL = "https://calendly.com/nativecode/30min";

const SCRIPT_SRC = "https://assets.calendly.com/assets/external/widget.js";
const SCRIPT_ID = "calendly-widget-script";

type UtmKey = "utm_source" | "utm_medium" | "utm_campaign" | "utm_content" | "utm_term";
const UTM_KEYS: UtmKey[] = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

/** Calendly's names for the same tags in `initInlineWidget({ utm })`. */
const CALENDLY_UTM_NAMES: Record<UtmKey, string> = {
  utm_source: "utmSource",
  utm_medium: "utmMedium",
  utm_campaign: "utmCampaign",
  utm_content: "utmContent",
  utm_term: "utmTerm",
};

export type CalendlyApi = {
  initInlineWidget: (options: {
    url: string;
    parentElement: HTMLElement;
    utm?: Record<string, string>;
    resize?: boolean;
  }) => void;
};

declare global {
  interface Window {
    Calendly?: CalendlyApi;
  }
}

/** The UTM tags present in a query string (absent or empty tags are left out). */
export function utmFromSearch(search: string): Partial<Record<UtmKey, string>> {
  const params = new URLSearchParams(search);
  const out: Partial<Record<UtmKey, string>> = {};
  for (const key of UTM_KEYS) {
    const value = params.get(key)?.trim();
    if (value) out[key] = value.slice(0, 200);
  }
  return out;
}

/** The same tags in the shape `Calendly.initInlineWidget` expects. */
export function calendlyUtm(utm: Partial<Record<UtmKey, string>>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(utm) as [UtmKey, string][]) {
    out[CALENDLY_UTM_NAMES[key]] = value;
  }
  return out;
}

/** The event's direct URL with the tags, for opening the calendar in a new tab. */
export function calendlyDirectUrl(utm: Partial<Record<UtmKey, string>>): string {
  const url = new URL(CALENDLY_EVENT_URL);
  for (const [key, value] of Object.entries(utm)) url.searchParams.set(key, value as string);
  return url.toString();
}

let loading: Promise<CalendlyApi> | null = null;

/** Loads widget.js once; later calls get the same promise. Rejects if it cannot load. */
export function loadCalendly(): Promise<CalendlyApi> {
  if (window.Calendly) return Promise.resolve(window.Calendly);
  if (loading) return loading;
  loading = new Promise<CalendlyApi>((resolve, reject) => {
    const existing = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    const script = existing ?? document.createElement("script");
    const done = () => (window.Calendly ? resolve(window.Calendly) : fail());
    const fail = () => {
      loading = null; // allow a later retry
      script.remove();
      reject(new Error("Calendly widget script failed to load"));
    };
    script.addEventListener("load", done, { once: true });
    script.addEventListener("error", fail, { once: true });
    if (!existing) {
      script.id = SCRIPT_ID;
      script.src = SCRIPT_SRC;
      script.async = true;
      document.head.appendChild(script);
    }
  });
  return loading;
}

/** True for a postMessage coming from the Calendly embed. */
export function isCalendlyEvent(
  e: MessageEvent,
): e is MessageEvent<{ event: string; payload?: unknown }> {
  return (
    e.origin === "https://calendly.com" &&
    typeof e.data === "object" &&
    e.data !== null &&
    typeof (e.data as { event?: unknown }).event === "string" &&
    (e.data as { event: string }).event.startsWith("calendly.")
  );
}
