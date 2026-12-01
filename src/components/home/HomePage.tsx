import { useEffect } from "react";
import { ArrowDown } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Included } from "@/components/site/Included";
import { CtaBanners } from "@/components/site/CtaBanners";
import { Footer } from "@/components/site/Footer";
import { useI18n } from "@/lib/i18n";
import { HOME_SECTIONS } from "@/lib/sections";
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
 * The two homepage versions used for the Meta ads A/B test. They share every section, text,
 * price and booking link; they differ only in the hero:
 * - "countdown" (version A, `/`): adds the price-rise countdown.
 * - "standard" (version B, `/spring-2027`): no countdown and no urgency message.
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
      <Navbar sections={HOME_SECTIONS} />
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
      <Footer inPageLinks />
    </main>
  );
}
