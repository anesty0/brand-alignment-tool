import { Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { founders } from "@/content/founders";
import { FounderCard } from "@/components/site/FounderCard";
import { anchorOffset, outlineCtaClass, SectionHeading, sectionY } from "./ui";

/** "Кто создаёт Native Code": short founder cards, with a link to the full /about page. */
export function FoundersSection() {
  const { t } = useI18n();
  return (
    <section id="founders" className={`${anchorOffset} ${sectionY} bg-secondary/40`}>
      <div className="container-x">
        <SectionHeading eyebrow={t("home.founders.kicker")} title={t("home.founders.title")} />

        <div className="mt-10 md:mt-12 grid lg:grid-cols-2 gap-5 lg:gap-6">
          {founders.map((f) => (
            <FounderCard key={f.nameEn} founder={f} />
          ))}
        </div>

        <p className="mt-8 md:mt-10 max-w-2xl mx-auto text-center text-base md:text-lg font-semibold text-navy leading-snug">
          {t("home.founders.note")}
        </p>
        <div className="mt-6 flex justify-center">
          <Link to="/about" className={outlineCtaClass}>
            {t("home.founders.cta")}
          </Link>
        </div>
      </div>
    </section>
  );
}
