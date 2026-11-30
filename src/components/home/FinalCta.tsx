import lake from "@/assets/zell/hotel-01.webp";
import { useI18n } from "@/lib/i18n";
import { primaryCtaClass } from "./ui";

/** Closing call to action, back to the participation options. */
export function FinalCta() {
  const { t } = useI18n();
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <img
        src={lake}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/85 to-navy" />

      <div className="relative container-x py-16 md:py-24 lg:py-20 xl:py-24 text-center">
        <div className="text-[11px] md:text-xs font-bold tracking-[0.22em] text-orange uppercase">
          {t("home.final.kicker")}
        </div>
        <h2 className="mt-4 max-w-3xl mx-auto text-balance text-[1.75rem] leading-[1.12] sm:text-4xl md:text-5xl md:leading-[1.08] font-extrabold tracking-tight">
          {t("home.final.title")}
        </h2>
        <p className="mt-5 max-w-2xl mx-auto text-base md:text-lg text-white/80 leading-relaxed">
          {t("home.final.text")}
        </p>
        <a href="#options" className={`mt-8 ${primaryCtaClass} focus-visible:ring-offset-navy`}>
          {t("home.cta.options")}
        </a>
      </div>
    </section>
  );
}
