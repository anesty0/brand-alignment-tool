import { ArrowDown } from "lucide-react";
import heroImg from "@/assets/hero-skiers.webp";
import { useI18n } from "@/lib/i18n";
import { formatPrice, usePrices } from "@/lib/pricing";
import { primaryCtaClass } from "@/components/home/ui";

/**
 * /meeting hero: the spring 2027 hero (same photo, place, dates, heading, stay and price) with
 * the meeting subtitle and calls to action. No price countdown.
 */
export function MeetingHero() {
  const { t, lang } = useI18n();
  const { fromPrice } = usePrices();

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Skiers in the Alps"
          className="w-full h-full object-cover object-[70%_center] md:object-center"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-background/55 md:bg-transparent md:bg-gradient-to-r md:from-background/85 md:via-background/35 md:to-transparent" />
      </div>

      <div className="relative container-x pt-10 md:pt-16 lg:pt-14 xl:pt-16 pb-12 md:pb-20 lg:pb-16 xl:pb-20">
        <div className="max-w-2xl">
          <p className="text-[11px] md:text-xs font-bold tracking-[0.22em] uppercase leading-relaxed">
            <span className="block text-orange">{t("home.hero.place")}</span>
            <span className="block mt-1 text-navy">{t("home.hero.dates")}</span>
          </p>

          <h1 className="mt-4 md:mt-5 font-extrabold tracking-tight text-navy leading-[1.08] text-[1.75rem] sm:text-4xl md:text-5xl">
            {t("home.hero.h1")}
          </h1>

          <p className="mt-5 text-base md:text-lg text-foreground/85 max-w-xl leading-snug">
            {t("meeting.hero.desc")}
          </p>

          <p className="mt-5 text-sm md:text-base font-semibold text-navy leading-snug">
            {t("home.hero.stay")} · {t("home.hero.fromPre")}
            <span className="text-orange font-extrabold whitespace-nowrap">
              {formatPrice(fromPrice, lang)}
            </span>
            {t("home.hero.fromPost")}
          </p>

          <div className="mt-7 flex flex-wrap items-start gap-x-7 gap-y-4">
            <div className="flex flex-col items-start gap-2">
              <a href="#meeting" data-cta-position="hero" className={primaryCtaClass}>
                {t("meeting.cta")}
              </a>
              <span className="text-xs md:text-sm font-medium text-navy/75">
                {t("meeting.facts")}
              </span>
            </div>
            <a
              href="#about"
              className="inline-flex items-center gap-1.5 min-h-[46px] text-sm font-semibold text-navy underline-offset-4 hover:text-orange hover:underline transition"
            >
              {t("meeting.hero.more")}
              <ArrowDown size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
