import { useI18n } from "@/lib/i18n";
import { FaqList } from "@/components/site/FaqList";
import { anchorOffset, SectionHeading, sectionY } from "./ui";

/** The existing FAQ, now opened in place on the homepage. */
export function FaqSection() {
  const { t } = useI18n();
  return (
    <section id="faq" className={`${anchorOffset} ${sectionY}`}>
      <div className="container-x">
        <SectionHeading title={t("faq.title")} />
        <div className="mt-8 md:mt-10 max-w-3xl mx-auto border-t border-border">
          <FaqList large />
        </div>
      </div>
    </section>
  );
}
