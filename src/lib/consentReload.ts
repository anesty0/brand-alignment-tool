/**
 * Reload the page when the visitor withdraws Statistics or Marketing consent.
 *
 * Cookiebot only starts the trackers after consent: Google Tag Manager (and the GA4 tag in it)
 * after Statistics, the Meta Pixel after Marketing. Once a tracker runs it cannot be unloaded
 * (the Meta Pixel, for example, keeps sending a PageView on every in-app navigation). A reload
 * is the only way to stop it after consent is withdrawn; after the reload Cookiebot keeps it
 * blocked.
 *
 * Only a change from granted to denied in one of these two categories triggers it, and only
 * once per page:
 * - The first state Cookiebot reports on this page is just remembered (no reload on arrival,
 *   so a visitor who already refused is never reloaded, and nothing can loop).
 * - Granting consent, changing only Preferences, or repeating the same answer do nothing.
 */

type Category = "statistics" | "marketing";

type CookiebotWindow = Window & {
  Cookiebot?: { consent?: Partial<Record<Category, boolean>>; hasResponse?: boolean };
};

/** Categories whose trackers keep running once started. */
const WATCHED: Category[] = ["statistics", "marketing"];

const EVENTS = ["CookiebotOnConsentReady", "CookiebotOnAccept", "CookiebotOnDecline"];

export function installConsentWithdrawalReload() {
  if (typeof window === "undefined") return;

  const current = (): Record<Category, boolean> | undefined => {
    const cb = (window as CookiebotWindow).Cookiebot;
    // Before the visitor has answered, there is no consent to withdraw.
    if (!cb?.hasResponse) return undefined;
    return { statistics: !!cb.consent?.statistics, marketing: !!cb.consent?.marketing };
  };

  let previous = current();
  let reloading = false;

  const onConsent = () => {
    const now = current();
    if (now === undefined) return;
    const before = previous;
    const withdrawn = !!before && WATCHED.some((c) => before[c] && !now[c]);
    if (withdrawn && !reloading) {
      reloading = true;
      window.location.reload();
      return;
    }
    previous = now;
  };

  for (const type of EVENTS) window.addEventListener(type, onConsent);
}
