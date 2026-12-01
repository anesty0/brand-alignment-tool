import { useEffect } from "react";
import { ArrowDown } from "lucide-react";
import { Included } from "@/components/site/Included";
import { CtaBanners } from "@/components/site/CtaBanners";
import { Footer } from "@/components/site/Footer";
import { useI18n } from "@/lib/i18n";
import { HOME_SECTIONS } from "@/lib/sections";
import { HomeNavbar } from "./HomeNavbar";
import { HomeHero } from "./HomeHero";
import { TripAbout } from "./TripAbout";
import { Participants } from "./Participants";
import { DailyProgram } from "./DailyProgram";
import { ParticipationOptions } from "./ParticipationOptions";
import { GrandHotel } from "./GrandHotel";
import { Skiing } from "./Skiing";
import { BusinessProgram } from "./BusinessProgram";
import { GuestSection } from "./GuestSection";
import { FoundersSection } from "./FoundersSection";
import { FaqSection } from "./FaqSection";
import { FinalCta } from "./FinalCta";
import { anchorOffset, primaryCtaClass } from "./ui";

/**
 * The spring 2027 landing page for Meta ads, in two versions. They share every section, text,
 * price and booking link; they differ only in the hero:
 * - "countdown" (version A, `/spring-2027-countdown`): adds the price-rise countdown.
 * - "standard" (version B, `/spring-2027`): no countdown and no urgency message.
 * The site's own homepage (`/`) is separate: `routes/index.tsx`.
 */
export type HomeVariant = "countdown" | "standard";

export const HOME_TITLE = "Native Code - Ski Finale 2027 in Zell am See - Kaprun, Austria";

export function HomePage({ variant }: { variant: HomeVariant }) {
  const { t } = useI18n();

  useEffect(() => {
    document.title = HOME_TITLE;
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground" data-landing-variant={variant}>
      <HomeNavbar sections={HOME_SECTIONS} />
      <HomeHero countdown={variant === "countdown"} />
      <TripAbout />
      <Participants />
      <DailyProgram />
      <div id="included" className={`${anchorOffset} bg-secondary/40 py-4 md:py-6`}>
        <Included>
          <a href="#options" className={primaryCtaClass}>
            {t("home.included.cta")}
            <ArrowDown size={15} aria-hidden="true" />
          </a>
        </Included>
      </div>
      <ParticipationOptions />
      <GrandHotel />
      <Skiing />
      <BusinessProgram />
      <GuestSection />
      <FoundersSection />
      <FaqSection />
      <FinalCta />
      <CtaBanners />
      <Footer inPageLinks aboutKey="home.nav.about" />
    </main>
  );
}
