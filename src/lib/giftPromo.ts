import { WHATSAPP_URL } from "@/lib/contacts";

/**
 * "Получить подарок" / "Get your gift": the floating Christmas ornament (GiftOrnament.tsx).
 *
 * A click opens a WhatsApp chat with Evgeny (the site's booking number, +421 915 442 716) with a
 * message ready to send in the visitor's language (`gift.whatsappText` in i18n.tsx). wa.me opens
 * the WhatsApp app where installed, otherwise WhatsApp Web, in a new tab.
 */

/**
 * Pages the ornament stays off. /meeting is a booking page: on phones its sticky button and the
 * Calendly calendar fill the bottom of the screen, and the ornament would cover them.
 */
const HIDDEN_ON: readonly string[] = ["/meeting"];

export function giftPromoVisible(pathname: string): boolean {
  return !HIDDEN_ON.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

/** Link attributes for the ornament: WhatsApp with the pre-filled `message`. */
export function giftPromoLink(message: string): { href: string; target: string; rel: string } {
  return {
    href: `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`,
    target: "_blank",
    rel: "noopener noreferrer",
  };
}
