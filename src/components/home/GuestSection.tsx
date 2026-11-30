import guest from "@/assets/guest-masha-slonim.webp";
import { useI18n } from "@/lib/i18n";
import { anchorOffset, eyebrowClass, h2Class, sectionY } from "./ui";

/** "Специальный гость: Маша Слоним". Same portrait and layout as before; no buttons or links. */
export function GuestSection() {
  const { t } = useI18n();
  return (
    <section id="guest" className={`${anchorOffset} ${sectionY}`}>
      <div className="container-x">
        <div className="grid md:grid-cols-2 gap-8 md:gap-10 lg:gap-14 items-center">
          <div className="rounded-2xl overflow-hidden shadow-[var(--shadow-card)]">
            <img
              src={guest}
              alt={t("home.guest.name")}
              loading="lazy"
              className="w-full aspect-[4/3] object-cover object-[50%_40%]"
            />
          </div>

          <div>
            <div className={eyebrowClass}>{t("guest.kicker")}</div>
            <h2 className={`mt-3 ${h2Class}`}>{t("home.guest.name")}</h2>
            <p className="mt-5 text-sm md:text-base text-muted-foreground leading-relaxed">
              {t("home.guest.p1")}
            </p>
            <div className="mt-6 h-px w-12 bg-orange" aria-hidden="true" />
            <p className="mt-5 text-base md:text-lg font-semibold text-navy leading-snug">
              {t("home.guest.p2")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
