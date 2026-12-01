import { useI18n } from "@/lib/i18n";
import { HelpBanner, RoomList } from "@/components/site/RoomOptions";
import { anchorOffset, SectionHeading, sectionY } from "./ui";

/**
 * "Выберите вариант участия": the room options with prices and Ski4U booking, the main
 * destination of every call to action on the homepage.
 */
export function ParticipationOptions() {
  const { t } = useI18n();
  return (
    <section id="options" className={`${anchorOffset} ${sectionY}`}>
      <div className="container-x">
        <SectionHeading
          eyebrow={t("home.options.kicker")}
          title={t("home.options.title")}
          lead={t("home.options.sub")}
        />

        <div className="mt-10 md:mt-12">
          <RoomList helpBanners={false} />
        </div>

        <p className="mt-8 md:mt-10 max-w-3xl mx-auto text-center text-sm md:text-base text-muted-foreground leading-relaxed">
          {t("home.options.note")}
        </p>

        <div className="mt-8">
          <HelpBanner />
        </div>
      </div>
    </section>
  );
}
