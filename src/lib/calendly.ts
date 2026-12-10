/**
 * Calendly inline embed for /meeting, using Calendly's official widget script
 * (https://calendly.com/help/advanced-calendly-embed-for-developers).
 *
 * - The script is loaded on demand, once per page load, only by the /meeting page.
 * - The visitor's UTM tags are read from the current URL and handed to Calendly, both to the
 *   inline widget and to the "open in a new window" link, so the booking keeps its campaign.
 * - Consent: the embedded calendar is a third-party service that sets its own cookies, so it is
 *   loaded only once the visitor has allowed the Cookiebot category below. Until then the page
 *   shows the direct Calendly link instead, and nothing is requested from Calendly.
 */

/**
 * Cookiebot category the embedded calendar needs. It must match the category the Calendly
 * cookies are declared under in the Cookiebot dashboard. Never "necessary".
 */
export const CALENDLY_CONSENT_CATEGORY = "preferences" as const;

type CookiebotApi = {
  consent?: { preferences?: boolean; statistics?: boolean; marketing?: boolean };
  /** Opens the banner again so the visitor can change their choice. */
  renew?: () => void;
};

/**
 * "granted": the visitor has allowed the category. "denied": they have not (yet), including
 * before they answer the banner. "unavailable": Cookiebot did not load (e.g. an ad blocker), so
 * consent cannot be given here and the calendar stays off.
 */
export type CalendlyConsent = "granted" | "denied" | "unavailable";

const cookiebot = () => (window as Window & { Cookiebot?: CookiebotApi }).Cookiebot;

export function calendlyConsent(): CalendlyConsent {
  const cb = cookiebot();
  if (!cb) return "unavailable";
  return cb.consent?.[CALENDLY_CONSENT_CATEGORY] ? "granted" : "denied";
}

/** Cookiebot's events after which the visitor's consent may have changed. */
const CONSENT_EVENTS = [
  "CookiebotOnConsentReady",
  "CookiebotOnAccept",
  "CookiebotOnDecline",
  "CookiebotOnLoad",
];

/** Calls `onChange` whenever Cookiebot reports a (possibly) new choice. Returns the cleanup. */
export function onConsentChange(onChange: () => void): () => void {
  for (const type of CONSENT_EVENTS) window.addEventListener(type, onChange);
  return () => {
    for (const type of CONSENT_EVENTS) window.removeEventListener(type, onChange);
  };
}

/** Opens the Cookiebot banner so the visitor can allow the calendar. */
export function openCookieSettings() {
  cookiebot()?.renew?.();
}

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

/** How long to wait for widget.js before giving up (the page then offers the direct link). */
const LOAD_TIMEOUT_MS = 15000;

/**
 * Loads widget.js once; later calls get the same promise. Rejects if it cannot load.
 * Call it only when `calendlyConsent()` is "granted".
 *
 * Readiness is detected by `window.Calendly` appearing, not only by the script's `load` event:
 * when consent is given on the page, Cookiebot's automatic blocking can run its own copy of the
 * inserted script, and then the `load` event of this element never fires.
 */
export function loadCalendly(): Promise<CalendlyApi> {
  if (window.Calendly) return Promise.resolve(window.Calendly);
  if (loading) return loading;
  loading = new Promise<CalendlyApi>((resolve, reject) => {
    const existing = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    const script = existing ?? document.createElement("script");
    const started = Date.now();
    let settled = false;
    let poll = 0;
    const stop = () => {
      settled = true;
      window.clearInterval(poll);
      script.removeEventListener("load", check);
      script.removeEventListener("error", fail);
    };
    function fail() {
      if (settled) return;
      stop();
      loading = null; // allow a later retry
      script.remove();
      reject(new Error("Calendly widget script failed to load"));
    }
    function check() {
      if (settled) return;
      if (window.Calendly) {
        stop();
        resolve(window.Calendly);
      } else if (Date.now() - started > LOAD_TIMEOUT_MS) {
        fail();
      }
    }
    poll = window.setInterval(check, 100);
    script.addEventListener("load", check);
    script.addEventListener("error", fail);
    if (!existing) {
      script.id = SCRIPT_ID;
      // Tells Cookiebot which category this script belongs to, the same one checked above.
      script.setAttribute("data-cookieconsent", CALENDLY_CONSENT_CATEGORY);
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
