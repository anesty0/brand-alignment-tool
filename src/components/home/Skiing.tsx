import { Check } from "lucide-react";
import skiers from "@/assets/zell/program-day5.webp";
import { useI18n } from "@/lib/i18n";
import { anchorOffset, eyebrowClass, h2Class, sectionY } from "./ui";

const points = ["home.ski.pt1", "home.ski.pt2", "home.ski.pt3"];

/** "Катание на Китцштайнхорне". */
export function Skiing() {
  const { t } = useI18n();
  return (
    <section id="ski" className={`${anchorOffset} ${sectionY}`}>
      <div className="container-x grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
        <div>
          <div className={eyebrowClass}>{t("home.ski.kicker")}</div>
          <h2 className={`mt-3 ${h2Class}`}>{t("home.ski.title")}</h2>
          <div className="mt-5 space-y-4 text-sm md:text-base text-foreground/75 leading-relaxed">
            <p>{t("home.ski.p1")}</p>
            <p>{t("home.ski.p2")}</p>
          </div>
          <ul className="mt-7 space-y-3.5">
            {points.map((p) => (
              <li
                key={p}
                className="flex items-start gap-3 text-sm md:text-base font-semibold text-navy"
              >
                <span className="mt-px inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-soft text-orange">
                  <Check size={14} strokeWidth={2.5} aria-hidden="true" />
                </span>
                {t(p)}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl overflow-hidden shadow-[var(--shadow-card)]">
          <img
            src={skiers}
            alt={t("home.ski.alt")}
            loading="lazy"
            className="w-full aspect-[4/3] lg:aspect-[5/4] object-cover"
          />
        </div>
      </div>
    </section>
  );
}
