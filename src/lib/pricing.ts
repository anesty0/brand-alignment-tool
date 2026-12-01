import { createContext, useContext, useEffect, useState } from "react";
import type { Lang } from "@/lib/i18n";

/**
 * Participation prices: the single source of truth for every price on the site
 * (homepage hero and room cards, /grand-hotel-zell-am-see, /visit/* pages, meta texts).
 * Exception: /spring-2027 shows its own list, SPRING_2027_PRICES below.
 *
 * Every price is PER PERSON for the whole stay (5 nights, breakfast, Native Code programme).
 * Each room has two tiers: 1 guest in the room, or 2 guests sharing it.
 *
 * Prices change on fixed dates. Each phase below starts at an exact instant in Austrian time,
 * written with an explicit UTC offset, so the switch never depends on the visitor's device
 * timezone. The site switches by itself at that instant; no deploy is needed on the day.
 *
 * HOW TO UPDATE
 * - Fill in `prices` of the upcoming phase once the verified Ski4U price list arrives.
 *   TypeScript refuses a list that misses a tier.
 * - `offer` is the Ski4U package code: https://ski4u.com/special-offers/<offer>. Keep the
 *   existing codes unless Ski4U created new packages for the new prices.
 * - A phase whose `prices` is still `null` is announced (the countdown in the homepage hero
 *   runs to its start) but the previous phase's prices stay on display, so the site never
 *   shows a price that Ski4U is not charging.
 */

export const PRICE_TIMEZONE = "Europe/Vienna";

export type TierId =
  | "comfort_1"
  | "comfort_2"
  | "superior_1"
  | "superior_2"
  | "deluxe_1"
  | "deluxe_2"
  | "deluxe_sauna_1"
  | "deluxe_sauna_2";

export type Tier = {
  /** Per-person price in EUR. */
  price: number;
  /** Ski4U offer code. */
  offer: string;
};

export type PriceList = Record<TierId, Tier>;

type PricePhase = {
  /** ISO date-time with an explicit offset (CET is +01:00, CEST is +02:00). `null` = always. */
  startsAt: string | null;
  /** Verified price list, or `null` while it is still awaited. */
  prices: PriceList | null;
  /** Where the numbers come from. */
  source: string;
};

export const PRICE_SCHEDULE: PricePhase[] = [
  {
    startsAt: null,
    source: "Client price list and Ski4U offer codes (live since October 2026).",
    prices: {
      comfort_1: { price: 2300, offer: "ncgh5" },
      comfort_2: { price: 1900, offer: "ncgh1" },
      superior_1: { price: 2500, offer: "ncgh6" },
      superior_2: { price: 2100, offer: "ncgh2" },
      deluxe_1: { price: 2900, offer: "ncgh7" },
      deluxe_2: { price: 2500, offer: "ncgh3" },
      deluxe_sauna_1: { price: 3200, offer: "ncgh8" },
      deluxe_sauna_2: { price: 2800, offer: "ncgh4" },
    },
  },
  {
    // Client: every option goes up by EUR 200 from 1 December 2026 (e.g. 1900 -> 2100).
    // The verified Ski4U price list (and any new offer codes) has not been supplied yet.
    startsAt: "2026-12-01T00:00:00+01:00",
    source: "Pending: updated Ski4U / CRO price list from the client.",
    prices: null,
  },
];

/**
 * Prices shown on /spring-2027 only (client request, 1 December 2026). They are the per-person
 * prices Ski4U charges for the same offer codes, read from each ski4u.com/special-offers/<offer>
 * page on 1 December 2026 (5 nights; tier _1 = 1 adult, _2 = 2 adults). Every other page keeps
 * PRICE_SCHEDULE above.
 */
export const SPRING_2027_PRICES: PriceList = {
  comfort_1: { price: 2500, offer: "ncgh5" },
  comfort_2: { price: 2100, offer: "ncgh1" },
  superior_1: { price: 2700, offer: "ncgh6" },
  superior_2: { price: 2300, offer: "ncgh2" },
  deluxe_1: { price: 3100, offer: "ncgh7" },
  deluxe_2: { price: 2700, offer: "ncgh3" },
  deluxe_sauna_1: { price: 3400, offer: "ncgh8" },
  deluxe_sauna_2: { price: 3000, offer: "ncgh4" },
};

/**
 * A fixed price list for one page: every price inside the provider (hero "from" price, room
 * cards, booking buttons) comes from it instead of PRICE_SCHEDULE. Used by /spring-2027.
 */
export const PriceListOverride = createContext<PriceList | null>(null);

const SKI4U_OFFERS = "https://ski4u.com/special-offers/";

export function ski4uBookingUrl(offer: string): string {
  return SKI4U_OFFERS + offer;
}

const startOf = (phase: PricePhase) =>
  phase.startsAt === null ? Number.NEGATIVE_INFINITY : Date.parse(phase.startsAt);

/** The verified price list in force at `now` (ms since epoch). */
export function pricesAt(now: number): PriceList {
  let current: PriceList | null = null;
  for (const phase of PRICE_SCHEDULE) {
    if (startOf(phase) <= now && phase.prices) current = phase.prices;
  }
  // The first phase always has prices, so this only guards against a broken schedule.
  return current ?? (PRICE_SCHEDULE.find((p) => p.prices)?.prices as PriceList);
}

/** Start of the next scheduled price change after `now`, or `null` when none is scheduled. */
export function nextPriceChange(now: number): number | null {
  for (const phase of PRICE_SCHEDULE) {
    const start = startOf(phase);
    if (start > now) return start;
  }
  return null;
}

/** Lowest per-person price in a list: the "from" price. */
export function lowestPrice(prices: PriceList): number {
  return Math.min(...Object.values(prices).map((t) => t.price));
}

/** "1900 €" in Russian, "€1,900" in English (matches the formats already used on the site). */
export function formatPrice(amount: number, lang: Lang): string {
  // A no-break space keeps the euro sign on the same line as the number.
  return lang === "en" ? `€${amount.toLocaleString("en-GB")}` : `${amount}\u00A0€`;
}

// setTimeout overflows above ~24.8 days and would fire at once; wait in steps instead.
const MAX_TIMEOUT = 2_147_000_000;

/**
 * Current prices, re-rendered at the exact moment a new phase starts (also after the tab
 * was in the background or the computer was asleep), so an open page never shows stale prices.
 * Inside a PriceListOverride provider, that page's fixed list is used instead.
 */
export function usePrices() {
  const override = useContext(PriceListOverride);
  const [now, setNow] = useState(() => Date.now());
  const next = nextPriceChange(now);

  useEffect(() => {
    const refresh = () => setNow(Date.now());
    document.addEventListener("visibilitychange", refresh);
    let timer: number | undefined;
    if (next !== null) {
      const delay = Math.min(Math.max(next - Date.now(), 0) + 50, MAX_TIMEOUT);
      timer = window.setTimeout(refresh, delay);
    }
    return () => {
      document.removeEventListener("visibilitychange", refresh);
      window.clearTimeout(timer);
    };
  }, [now, next]);

  const prices = override ?? pricesAt(now);
  return { prices, fromPrice: lowestPrice(prices) };
}
