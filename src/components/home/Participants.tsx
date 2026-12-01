import { useI18n } from "@/lib/i18n";
import { participants } from "@/content/participants";
import { anchorOffset, SectionHeading, sectionY } from "./ui";

/** "С кем вы проведёте эти пять дней": who is coming, as a numbered list (no names). */
export function Participants() {
  const { t, lang } = useI18n();
  return (
    <section id="participants" className={`${anchorOffset} ${sectionY} bg-secondary/40`}>
      <div className="container-x">
        <SectionHeading title={t("home.people.title")} />

        <ol className="mt-10 md:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-border bg-border shadow-[var(--shadow-card)]">
          {participants.map((p, i) => (
            <li key={i} className="bg-card p-4 sm:p-5 lg:p-6 flex flex-col">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.18em] text-orange uppercase">
                  {lang === "en" ? p.countryEn : p.countryRu}
                </span>
                <span
                  className="text-[11px] font-semibold text-muted-foreground/60 tabular-nums"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="mt-4 sm:mt-5 text-base sm:text-lg lg:text-xl font-extrabold tracking-tight text-navy leading-tight">
                {p.role}
              </div>
              <div className="mt-1.5 text-xs sm:text-sm text-muted-foreground leading-snug">
                {p.industry}
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-8 md:mt-10 max-w-2xl mx-auto text-center">
          <p className="text-base md:text-lg font-semibold text-navy">{t("home.people.more")}</p>
          <p className="mt-3 text-sm md:text-base text-muted-foreground leading-relaxed">
            {t("home.people.solo")}
          </p>
        </div>
      </div>
    </section>
  );
}
