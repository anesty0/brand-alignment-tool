import mountains from "@/assets/about-hero-mountains.webp";
import company from "@/assets/zell/program-day1.webp";
import conversation from "@/assets/zell/alps-connect-1.webp";
import { useI18n } from "@/lib/i18n";
import { anchorOffset, eyebrowClass, h2Class, primaryCtaClass, sectionY } from "./ui";

const cards = [
  { k: "home.about.c1", img: mountains },
  { k: "home.about.c2", img: company },
  { k: "home.about.c3", img: conversation },
];

/**
 * "Что это за поездка": what the five days are, in three cards. The button leads to the
 * participation options unless a page passes its own target and label (i18n key).
 */
export function TripAbout({
  ctaHref = "#options",
  ctaKey = "home.cta.options",
}: {
  ctaHref?: string;
  ctaKey?: string;
}) {
  const { t } = useI18n();
  return (
    <section id="about" className={`${anchorOffset} ${sectionY}`}>
      <div className="container-x">
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-5 lg:gap-14 lg:items-start">
          <h2 className={h2Class}>{t("home.about.title")}</h2>
          <p className="text-base md:text-lg text-foreground/75 leading-relaxed">
            {t("home.about.text")}
          </p>
        </div>

        <div className="mt-10 md:mt-12 grid md:grid-cols-3 gap-5 lg:gap-6">
          {cards.map((c) => (
            <article
              key={c.k}
              className="bg-card rounded-2xl overflow-hidden border border-border shadow-[var(--shadow-card)] flex flex-col"
            >
              <div className="overflow-hidden">
                <img
                  src={c.img}
                  alt={t(`${c.k}.alt`)}
                  loading="lazy"
                  className="w-full aspect-[16/10] md:aspect-[4/3] object-cover"
                />
              </div>
              <div className="p-5 lg:p-6">
                <div className={eyebrowClass}>{t(`${c.k}.k`)}</div>
                <h3 className="mt-2.5 text-lg lg:text-xl font-extrabold tracking-tight text-navy leading-snug">
                  {t(`${c.k}.t`)}
                </h3>
                <p className="mt-2.5 text-sm lg:text-[15px] text-muted-foreground leading-relaxed">
                  {t(`${c.k}.b`)}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a href={ctaHref} className={primaryCtaClass}>
            {t(ctaKey)}
          </a>
        </div>
      </div>
    </section>
  );
}
