import d1 from "@/assets/zell/program-day1.webp";
import d2 from "@/assets/zell/program-day2.webp";
import d3 from "@/assets/zell/program-day3.webp";
import d4 from "@/assets/zell/program-day4-restaurant.webp";
import d5 from "@/assets/zell/program-day5.webp";
import d6 from "@/assets/zell/program-day6-hotel-winter.webp";
import { useI18n } from "@/lib/i18n";
import { pdfButtonClass } from "./pdfButtonStyles";

const days = [
  { img: d1, k: "program.d1" },
  { img: d2, k: "program.d2" },
  { img: d3, k: "program.d3" },
  { img: d4, k: "program.d4" },
  { img: d5, k: "program.d5" },
  { img: d6, k: "program.d6" },
];

export function Program() {
  const { t } = useI18n();
  return (
    <section id="program" className="scroll-mt-24 md:scroll-mt-28 py-8 md:py-12 lg:py-8 xl:py-10 bg-secondary/40">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-navy">{t("program.title")}</h3>
        </div>
        <ProgramDays />
      </div>
    </section>
  );
}

/** The six day cards and the full-schedule PDF link. Also shown on the homepage on request. */
export function ProgramDays() {
  const { t } = useI18n();
  return (
    <>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 md:gap-4">
        {days.map((day) => (
          <article key={day.k} className="bg-card rounded-xl overflow-hidden border border-border shadow-[var(--shadow-card)] hover:-translate-y-1 transition-transform duration-300 flex flex-col">
            <div className="relative">
              <img src={day.img} alt={t(`${day.k}.title`)} loading="lazy" className="w-full h-28 object-cover" />
              {day.k === "program.d4" && (
                <span className="absolute bottom-2 left-2 bg-orange text-white text-[10px] xl:text-[8px] font-bold tracking-[0.12em] xl:tracking-[0.08em] uppercase px-2.5 xl:px-2 py-1 xl:py-0.5 rounded-full shadow-sm">
                  {t(`${day.k}.kicker`)}
                </span>
              )}
            </div>
            <div className="p-3 text-[11px] leading-relaxed flex-1 flex flex-col">
              <div className="text-[10px] font-bold tracking-[0.18em] text-orange">{t(`${day.k}.date`)}</div>
              <h4 className="mt-1 text-sm font-bold text-navy leading-tight">{t(`${day.k}.title`)}</h4>
              <div className="mt-2.5">
                <div className="font-bold text-navy tracking-wider text-[10px]">{t("program.morning")}</div>
                <p className="mt-0.5 text-muted-foreground">{t(`${day.k}.morning`)}</p>
              </div>
              <div className="mt-2">
                <div className="font-bold text-navy tracking-wider text-[10px]">{t("program.evening")}</div>
                <p className="mt-0.5 text-muted-foreground">{t(`${day.k}.evening`)}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-8 md:mt-10 flex justify-center">
        <a
          href="/program.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className={pdfButtonClass}
        >
          {t("program.schedule")}
        </a>
      </div>
    </>
  );
}
