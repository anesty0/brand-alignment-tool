import fromLake from "@/assets/zell/hotel-01.webp";
import facade from "@/assets/zell/about-grand-hotel.webp";
import room from "@/assets/zell/rooms/deluxe-1.webp";
import restaurant from "@/assets/zell/program-day2.webp";
import spa from "@/assets/zell/hotel-09.webp";
import lakeView from "@/assets/zell/hotel-06.webp";
import { useI18n } from "@/lib/i18n";
import { HotelCarousel } from "@/components/site/Hotels";
import { anchorOffset, primaryCtaClass, SectionHeading, sectionY } from "./ui";

/**
 * Six of the client-supplied Grand Hotel photos: from the lake, the historic facade, a room,
 * the restaurant, the spa and the lake-and-mountain view.
 */
const gallery = [fromLake, facade, room, restaurant, spa, lakeView];
const facts = ["home.hotel.f1", "home.hotel.f2", "home.hotel.f3", "home.hotel.f4"];

/** "Пять ночей в Grand Hotel Zell am See". */
export function GrandHotel() {
  const { t } = useI18n();
  return (
    <section id="hotels" className={`${anchorOffset} ${sectionY} bg-secondary/40`}>
      <div className="container-x">
        <SectionHeading eyebrow={t("home.hotel.kicker")} title={t("home.hotel.title")} />

        <div className="mt-10 md:mt-12 grid lg:grid-cols-[1.15fr_1fr] gap-8 lg:gap-12 items-center">
          <div className="min-w-0">
            <HotelCarousel
              images={gallery}
              t={t}
              alts={gallery.map((_, i) => t(`home.hotel.g${i + 1}`))}
            />
          </div>

          <div>
            <div className="space-y-4 text-sm md:text-base text-foreground/75 leading-relaxed">
              <p>{t("home.hotel.p1")}</p>
              <p>{t("home.hotel.p2")}</p>
            </div>

            <ul className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5">
              {facts.map((f) => (
                <li
                  key={f}
                  className="border-t-2 border-orange pt-3 text-sm md:text-base font-bold text-navy leading-snug"
                >
                  {t(f)}
                </li>
              ))}
            </ul>

            <p className="mt-8 text-sm text-muted-foreground leading-relaxed">
              {t("home.hotel.note")}
            </p>
            <a href="#options" className={`mt-4 ${primaryCtaClass}`}>
              {t("home.hotel.cta")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
