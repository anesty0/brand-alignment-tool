import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { ProgramDays } from "@/components/site/Program";
import { anchorOffset, outlineCtaClass, SectionHeading, sectionY } from "./ui";

const parts = ["morning", "day", "evening"];

/**
 * "Как проходит поездка": the shape of a day in three steps, with the existing day-by-day
 * programme (and its PDF) revealed in place on request.
 */
export function DailyProgram() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);

  return (
    <section id="program" className={`${anchorOffset} ${sectionY}`}>
      <div className="container-x">
        <SectionHeading title={t("home.program.title")} />

        <div className="mt-10 md:mt-12 grid md:grid-cols-3 gap-9 md:gap-6 lg:gap-10">
          {parts.map((p) => (
            <article key={p} className="relative border-t-2 border-navy/10 pt-6">
              <span
                className="absolute -top-[5px] left-0 h-2 w-2 rounded-full bg-orange"
                aria-hidden="true"
              />
              <div className="text-[11px] md:text-xs font-bold tracking-[0.22em] text-orange uppercase">
                {t(`home.program.${p}.k`)}
              </div>
              <h3 className="mt-3 text-xl lg:text-2xl font-extrabold tracking-tight text-navy leading-tight">
                {t(`home.program.${p}.t`)}
              </h3>
              <p className="mt-3 text-sm md:text-base text-muted-foreground leading-relaxed">
                {t(`home.program.${p}.b`)}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 md:mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="program-days"
            className={outlineCtaClass}
          >
            {t(open ? "home.program.less" : "home.program.more")}
            <ChevronDown
              size={16}
              aria-hidden="true"
              className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
            />
          </button>
        </div>

        <div
          id="program-days"
          hidden={!open}
          className="mt-8 md:mt-10 animate-in fade-in-0 slide-in-from-top-2 duration-500"
        >
          <ProgramDays />
        </div>
      </div>
    </section>
  );
}
