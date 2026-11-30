import discussion from "@/assets/zell/program-day4.webp";
import lounge from "@/assets/zell/hotel-04.webp";
import { useI18n } from "@/lib/i18n";
import { pdfButtonClass } from "@/components/site/pdfButtonStyles";
import { anchorOffset, eyebrowClass, SectionHeading, sectionY } from "./ui";

const cards = [
  { k: "home.biz.c1", img: discussion },
  { k: "home.biz.c2", img: lounge },
];

/** "Деловая программа": ALPS CONNECT and the round tables. Keeps the programme PDF link. */
export function BusinessProgram() {
  const { t } = useI18n();
  return (
    <section id="alps" className={`${anchorOffset} ${sectionY} bg-secondary/40`}>
      <div className="container-x">
        <SectionHeading title={t("home.biz.title")} lead={t("home.biz.text")} />

        <div className="mt-10 md:mt-12 grid md:grid-cols-2 gap-5 lg:gap-6">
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
                  className="w-full aspect-[16/9] object-cover"
                />
              </div>
              <div className="p-6 lg:p-7">
                <div className={eyebrowClass}>{t(`${c.k}.k`)}</div>
                <h3 className="mt-3 text-xl lg:text-2xl font-extrabold tracking-tight text-navy leading-tight">
                  {t(`${c.k}.t`)}
                </h3>
                <p className="mt-3 text-sm md:text-base text-muted-foreground leading-relaxed">
                  {t(`${c.k}.b`)}
                </p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 md:mt-10 text-center text-sm md:text-base font-semibold text-navy">
          {t("home.biz.note")}
        </p>
        <div className="mt-6 flex justify-center">
          <a
            href="/alps-connect.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={pdfButtonClass}
          >
            {t("alps.programBtn")}
          </a>
        </div>
      </div>
    </section>
  );
}
