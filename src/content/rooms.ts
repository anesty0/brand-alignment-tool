import type { TierId } from "@/lib/pricing";
import comfort1 from "@/assets/zell/rooms/comfort-1.webp";
import comfort2 from "@/assets/zell/rooms/comfort-2.webp";
import superior1 from "@/assets/zell/rooms/superior-1.webp";
import superior2 from "@/assets/zell/rooms/superior-2.webp";
import deluxe1 from "@/assets/zell/rooms/deluxe-1.webp";
import deluxe2 from "@/assets/zell/rooms/deluxe-2.webp";
import deluxeSauna1 from "@/assets/zell/rooms/deluxe-sauna-1.webp";
import deluxeSauna2 from "@/assets/zell/rooms/deluxe-sauna-2.webp";

/**
 * Grand Hotel Zell am See room categories offered to participants. Shown on the homepage
 * ("Выберите вариант участия") and on /grand-hotel-zell-am-see. Prices and Ski4U offer
 * codes live in `src/lib/pricing.ts`; each tier here only points at its price entry.
 */
export type RoomTier = {
  guests: 1 | 2;
  /** i18n key of the "1 person" / "2 people" label. */
  guestsKey: string;
  /** Entry in the price schedule. */
  tier: TierId;
};

export type Room = {
  /** Short id used in tracking (utm_content and analytics events). */
  slug: string;
  name: string;
  nameEn?: string;
  /** Floor area in square metres. */
  sizeM2: number;
  descriptionRu: string;
  descriptionEn: string;
  images: [string, string];
  tiers: RoomTier[];
};

const tiers = (single: TierId, double: TierId): RoomTier[] => [
  { guests: 1, guestsKey: "grand.guests1", tier: single },
  { guests: 2, guestsKey: "grand.guests2", tier: double },
];

/** Order is final (client-confirmed). */
export const rooms: Room[] = [
  {
    slug: "comfort",
    name: "DOUBLE ROOM COMFORT",
    sizeM2: 22,
    descriptionRu: "Уютный двухместный номер в классическом стиле.",
    descriptionEn: "A cosy classic-style double room.",
    images: [comfort1, comfort2],
    tiers: tiers("comfort_1", "comfort_2"),
  },
  {
    slug: "superior",
    name: "DOUBLE ROOM SUPERIOR",
    sizeM2: 30,
    descriptionRu:
      "Номер в классическом стиле с двуспальной кроватью, зоной отдыха, балконом и видом на озеро.",
    descriptionEn:
      "A classic-style room with a double bed, a seating area, a balcony and lake views.",
    images: [superior1, superior2],
    tiers: tiers("superior_1", "superior_2"),
  },
  {
    slug: "deluxe",
    name: "DELUXE DOUBLE ROOM",
    sizeM2: 42,
    descriptionRu:
      "Просторный номер с двуспальной кроватью, зоной отдыха и балконом с видом на озеро.",
    descriptionEn:
      "A spacious room with a double bed, a seating area and a balcony overlooking the lake.",
    images: [deluxe1, deluxe2],
    tiers: tiers("deluxe_1", "deluxe_2"),
  },
  {
    slug: "deluxe_sauna",
    name: "DELUXE DOUBLE ROOM С СОБСТВЕННОЙ САУНОЙ",
    nameEn: "DELUXE DOUBLE ROOM WITH PRIVATE SAUNA",
    sizeM2: 42,
    descriptionRu:
      "Просторный номер с зоной отдыха, балконом с видом на озеро и собственной сауной.",
    descriptionEn:
      "A spacious room with a seating area, a balcony overlooking the lake and a private sauna.",
    images: [deluxeSauna1, deluxeSauna2],
    tiers: tiers("deluxe_sauna_1", "deluxe_sauna_2"),
  },
];
