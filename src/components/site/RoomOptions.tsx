import { useMemo, useRef, useState } from "react";
import { ArrowRight, Expand, Maximize2, MessageCircle, Users, Zap } from "lucide-react";
import { Lightbox, type LightboxImage } from "@/components/site/Lightbox";
import { useI18n } from "@/lib/i18n";
import { useContacts } from "@/lib/contacts";
import { ONLINE_BOOKING_ENABLED } from "@/lib/booking";
import { withUtm } from "@/lib/utm";
import { ski4uBookingUrl, usePrices, type PriceList } from "@/lib/pricing";
import { rooms, type Room } from "@/content/rooms";

type T = (k: string) => string;

/**
 * Optional replacement for the Ski4U booking buttons (used by /meeting): the prices are still
 * listed, and a single button per room leads to `href` instead of Ski4U. i18n keys for the
 * column header and the button label.
 */
export type RoomAction = { href: string; headerKey: string; labelKey: string };

/**
 * The room cards with their per-person prices and Ski4U booking buttons, plus a photo viewer
 * for every room picture. Rendered by the homepage options section and by
 * /grand-hotel-zell-am-see, so both always show the same rooms, prices and booking links.
 */
/**
 * `helpBanners` adds the "need help choosing?" banner after the first room and after the list
 * (the room page); the homepage places a single banner itself.
 */
export function RoomList({
  helpBanners = true,
  action,
}: {
  helpBanners?: boolean;
  action?: RoomAction;
}) {
  const { t, lang } = useI18n();
  const isRu = lang === "ru";
  const { prices } = usePrices();

  // One gallery for every room photo, so the viewer can flip through them all.
  const gallery = useMemo<LightboxImage[]>(
    () =>
      rooms.flatMap((room) => {
        const name = !isRu && room.nameEn ? room.nameEn : room.name;
        return room.images.map((src, i) => ({ src, alt: `${name} - ${i + 1}`, caption: name }));
      }),
    [isRu],
  );
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const thumbs = useRef<(HTMLElement | null)[]>([]);

  return (
    <>
      <div className="space-y-5 md:space-y-6">
        {rooms.map((room, i) => (
          <div key={room.name} className="space-y-5 md:space-y-6">
            <RoomCard
              room={room}
              prices={prices}
              isRu={isRu}
              t={t}
              action={action}
              onOpen={(img) => setOpenIndex(i * 2 + img)}
              thumbRef={(img, el) => {
                thumbs.current[i * 2 + img] = el;
              }}
            />
            {helpBanners && i === 0 && <HelpBanner />}
          </div>
        ))}
        {helpBanners && <HelpBanner />}
      </div>

      <Lightbox
        images={gallery}
        index={openIndex}
        onIndexChange={setOpenIndex}
        getOrigin={(i) => thumbs.current[i] ?? null}
      />
    </>
  );
}

/** "Need help choosing a room?" with the booking WhatsApp. */
export function HelpBanner() {
  const { t } = useI18n();
  const { whatsappUrl } = useContacts();
  return (
    <div className="rounded-2xl bg-navy text-white px-5 py-6 md:px-8 md:py-7 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-center shadow-[var(--shadow-card)]">
      <div className="text-lg md:text-xl font-bold">{t("grand.help")}</div>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer noopener"
        className="inline-flex items-center gap-2.5 rounded-lg bg-white text-navy px-5 py-2.5 text-sm font-semibold hover:text-orange transition"
      >
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white">
          <MessageCircle size={14} />
        </span>
        {t("grand.helpBtn")}
        <ArrowRight size={16} />
      </a>
    </div>
  );
}

function RoomCard({
  room,
  prices,
  isRu,
  t,
  action,
  onOpen,
  thumbRef,
}: {
  room: Room;
  prices: PriceList;
  isRu: boolean;
  t: T;
  action?: RoomAction;
  onOpen: (imageIndex: number) => void;
  thumbRef: (imageIndex: number, el: HTMLElement | null) => void;
}) {
  const name = !isRu && room.nameEn ? room.nameEn : room.name;
  return (
    <article className="bg-card border border-border rounded-2xl shadow-[var(--shadow-card)] overflow-hidden">
      <div className="grid lg:grid-cols-[minmax(0,37%)_1fr_250px] xl:grid-cols-[minmax(420px,40%)_1fr_300px] gap-0 lg:gap-6 xl:gap-8 lg:items-stretch lg:p-5">
        {/* Images — tap to open the zoomable viewer */}
        <div className="grid grid-cols-2 gap-2 lg:gap-3 p-3 lg:p-0">
          {room.images.map((img, i) => (
            <button
              key={i}
              type="button"
              ref={(el) => {
                thumbRef(i, el);
              }}
              onClick={() => onOpen(i)}
              aria-label={`${t("lightbox.open")}: ${name}`}
              className="group relative block overflow-hidden rounded-lg lg:rounded-xl cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2"
            >
              <img
                src={img}
                alt={name}
                loading="lazy"
                className="w-full h-32 sm:h-44 md:h-52 lg:h-full lg:min-h-[190px] lg:max-h-[230px] object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <span className="absolute right-2 bottom-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
                <Expand size={15} />
              </span>
            </button>
          ))}
        </div>

        {/* Info */}
        <div className="px-4 py-4 lg:px-0 lg:py-2 flex flex-col justify-center">
          <h3 className="text-lg md:text-xl font-extrabold tracking-tight text-navy leading-tight">
            {name}
          </h3>
          <div className="mt-2 inline-flex items-center gap-2 text-sm text-muted-foreground">
            <Maximize2 size={15} className="text-orange" />
            <span>{`${room.sizeM2} ${isRu ? "м²" : "m²"}`}</span>
          </div>
          <div className="mt-1.5 flex items-start gap-2 text-sm text-muted-foreground">
            <Users size={15} className="text-orange shrink-0 mt-[2px]" />
            <span>{t("grand.occupancy2")}</span>
          </div>
          <p className="mt-3 text-sm md:text-base text-foreground/75 leading-relaxed">
            {isRu ? room.descriptionRu : room.descriptionEn}
          </p>
        </div>

        {/* Prices */}
        <div className="px-4 py-4 lg:py-2 lg:pl-6 xl:pl-8 lg:pr-0 bg-secondary/30 lg:bg-transparent border-t lg:border-t-0 lg:border-l border-border/60 flex flex-col justify-center">
          <div className="text-[11px] font-semibold tracking-[0.14em] text-navy/70 uppercase">
            {t(action ? action.headerKey : "grand.bookHeader")}
          </div>
          {action ? (
            <>
              <div className="mt-3 space-y-2">
                {room.tiers.map((tier) => (
                  <div
                    key={tier.guestsKey}
                    className="w-full text-center text-sm font-semibold px-4 py-2.5 rounded-md border border-primary/40 bg-background text-navy"
                  >
                    {`${t(tier.guestsKey)} - ${prices[tier.tier].price}€ ${t("grand.perPerson")}`}
                  </div>
                ))}
              </div>
              <a
                href={action.href}
                className="mt-3 w-full inline-flex items-center justify-center text-center text-sm font-semibold px-4 py-2.5 rounded-md bg-primary text-primary-foreground hover:brightness-110 transition"
              >
                {t(action.labelKey)}
              </a>
            </>
          ) : (
            <>
              <div className="mt-3 space-y-2">
                {room.tiers.map((tier) => {
                  const { price, offer } = prices[tier.tier];
                  const label = `${t(tier.guestsKey)} - ${price}€ ${t("grand.perPerson")}`;
                  const placement = `${room.slug}_${tier.guests}${tier.guests > 1 ? "guests" : "guest"}`;
                  const base =
                    "w-full inline-flex items-center justify-center text-center text-sm font-semibold px-4 py-2.5 rounded-md bg-primary text-primary-foreground";
                  return ONLINE_BOOKING_ENABLED ? (
                    <a
                      key={tier.guestsKey}
                      href={withUtm(ski4uBookingUrl(offer), placement)}
                      data-placement={placement}
                      data-room={room.nameEn ?? room.name}
                      data-guests={tier.guests}
                      data-offer={offer}
                      data-price={price}
                      target="_blank"
                      rel="noopener"
                      className={`${base} hover:brightness-110 transition`}
                    >
                      {label}
                    </a>
                  ) : (
                    <div
                      key={tier.guestsKey}
                      aria-disabled="true"
                      className={`${base} cursor-default`}
                    >
                      {label}
                    </div>
                  );
                })}
              </div>
              <div className="mt-3 inline-flex items-start gap-1.5 text-xs text-muted-foreground leading-snug">
                <Zap size={14} className="text-orange shrink-0" />
                <span>{t("grand.bookNote")}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
