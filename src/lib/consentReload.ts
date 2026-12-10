/**
 * Reload the page when the visitor withdraws Statistics consent.
 *
 * Google Tag Manager (and the GA4 tag in it) only starts after Statistics consent, but once it
 * runs it cannot be unloaded. A reload is the only way to stop it after consent is withdrawn;
 * after the reload Cookiebot keeps GTM blocked.
 *
 * Only a change from granted to denied triggers it, and only once per page:
 * - The first state Cookiebot reports on this page is just remembered (no reload on arrival,
 *   so a visitor who already refused is never reloaded, and nothing can loop).
 * - Changes to other categories, granting Statistics, or repeating the same answer do nothing.
 */

type CookiebotWindow = Window & {
  Cookiebot?: { consent?: { statistics?: boolean }; hasResponse?: boolean };
};

const EVENTS = ["CookiebotOnConsentReady", "CookiebotOnAccept", "CookiebotOnDecline"];

export function installStatisticsWithdrawalReload() {
  if (typeof window === "undefined") return;

  const statistics = (): boolean | undefined => {
    const cb = (window as CookiebotWindow).Cookiebot;
    // Before the visitor has answered, there is no consent to withdraw.
    if (!cb?.hasResponse) return undefined;
    return !!cb.consent?.statistics;
  };

  let previous = statistics();
  let reloading = false;

  const onConsent = () => {
    const now = statistics();
    if (now === undefined) return;
    if (previous === true && now === false && !reloading) {
      reloading = true;
      window.location.reload();
      return;
    }
    previous = now;
  };

  for (const type of EVENTS) window.addEventListener(type, onConsent);
}
