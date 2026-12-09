import { useI18n } from "@/lib/i18n";
import { HelpBanner, RoomList } from "@/components/site/RoomOptions";
import { anchorOffset, primaryCtaClass, SectionHeading, sectionY } from "@/components/home/ui";

/**
 * "Варианты участия" on /meeting: the same rooms, photos and current prices as /spring-2027,
 * but each room leads to the meeting booking instead of Ski4U.
 */
export function MeetingOptions() {
  const { t } = useI18n();
  return (
    <section id="options" className={`${anchorOffset} ${sectionY}`}>
      <div className="container-x">
        <SectionHeading
          eyebrow={t("home.options.kicker")}
          title={t("meeting.options.title")}
          lead={t("home.options.sub")}
        />

        <div className="mt-10 md:mt-12">
          <RoomList
            helpBanners={false}
            action={{
              href: "#meeting",
              headerKey: "meeting.options.priceHeader",
              labelKey: "meeting.options.discuss",
            }}
          />
        </div>

        <p className="mt-8 md:mt-10 max-w-3xl mx-auto text-center text-sm md:text-base text-muted-foreground leading-relaxed">
          {t("home.options.note")}
        </p>

        <div className="mt-8">
          <HelpBanner />
        </div>

        <p className="mt-10 md:mt-12 max-w-2xl mx-auto text-center text-base md:text-lg text-navy font-semibold leading-relaxed">
          {t("meeting.options.help")}
        </p>
        <div className="mt-6 flex justify-center">
          <a href="#meeting" className={primaryCtaClass}>
            {t("meeting.cta")}
          </a>
        </div>
      </div>
    </section>
  );
}
