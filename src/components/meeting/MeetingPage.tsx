import { useEffect } from "react";
import { ArrowDown } from "lucide-react";
import { HomeNavbar } from "@/components/home/HomeNavbar";
import { HOME_TITLE } from "@/components/home/HomePage";
import { TripAbout } from "@/components/home/TripAbout";
import { Participants } from "@/components/home/Participants";
import { FoundersSection } from "@/components/home/FoundersSection";
import { DailyProgram } from "@/components/home/DailyProgram";
import { GrandHotel } from "@/components/home/GrandHotel";
import { Skiing } from "@/components/home/Skiing";
import { BusinessProgram } from "@/components/home/BusinessProgram";
import { GuestSection } from "@/components/home/GuestSection";
import { FaqSection } from "@/components/home/FaqSection";
import { anchorOffset, primaryCtaClass } from "@/components/home/ui";
import { Included } from "@/components/site/Included";
import { CtaBanners } from "@/components/site/CtaBanners";
import { Footer } from "@/components/site/Footer";
import { useI18n } from "@/lib/i18n";
import { MEETING_SECTIONS } from "@/lib/sections";
import { trackMeetingCta, type MeetingCtaPosition } from "@/lib/meetingTracking";
import { MeetingHero } from "./MeetingHero";
import { MeetingSection } from "./MeetingSection";
import { MeetingOptions } from "./MeetingOptions";
import { MeetingFinalCta } from "./MeetingFinalCta";
import { MeetingStickyCta } from "./MeetingStickyCta";

/** Which call to action a click on a "#meeting" link came from, for `meeting_cta_click`. */
function ctaPosition(link: Element): MeetingCtaPosition | null {
  const marked = link.closest<HTMLElement>("[data-cta-position]")?.dataset.ctaPosition;
  if (marked) return marked as MeetingCtaPosition;
  if (link.closest("header")) return "header";
  if (link.closest("#about")) return "trip";
  if (link.closest("#options")) return "pricing";
  return null;
}

/**
 * /meeting: the spring 2027 landing page turned into an online-meeting funnel. Every call to
 * action leads to the Calendly booking in the "Давайте познакомимся" section (#meeting).
 */
export function MeetingPage() {
  const { t } = useI18n();

  useEffect(() => {
    document.title = HOME_TITLE;
  }, []);

  // One listener for every call to action on this page (header, hero, trip, pricing, sticky,
  // final); removed when the visitor leaves /meeting.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest('a[href="#meeting"]') : null;
      if (!link) return;
      const position = ctaPosition(link);
      if (position) trackMeetingCta(position);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground" data-landing-variant="meeting">
      <HomeNavbar sections={MEETING_SECTIONS} ctaKey="meeting.nav.cta" />
      <MeetingHero />
      <MeetingSection />
      <TripAbout ctaHref="#meeting" ctaKey="meeting.cta" />
      <Participants />
      <FoundersSection />
      <DailyProgram />
      <div id="included" className={`${anchorOffset} bg-secondary/40 py-4 md:py-6`}>
        <Included>
          <a href="#options" className={primaryCtaClass}>
            {t("home.included.cta")}
            <ArrowDown size={15} aria-hidden="true" />
          </a>
        </Included>
      </div>
      <MeetingOptions />
      <GrandHotel />
      <Skiing />
      <BusinessProgram />
      <GuestSection />
      <FaqSection />
      <MeetingFinalCta />
      <CtaBanners />
      <Footer inPageLinks aboutKey="home.nav.about" />
      {/* Room under the footer for the phone-only sticky button, so it never hides content. */}
      <div className="md:hidden h-[76px] bg-navy" aria-hidden="true" />
      <MeetingStickyCta />
    </main>
  );
}
