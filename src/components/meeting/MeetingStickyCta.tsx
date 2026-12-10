import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { primaryCtaClass } from "@/components/home/ui";

/**
 * Phones only (hidden from md up): a fixed "Выбрать время встречи" bar that appears once the
 * hero has scrolled away and hides whenever any part of the meeting section is on screen, so it
 * never covers the calendar or its booking form.
 */
export function MeetingStickyCta() {
  const { t } = useI18n();
  const [pastHero, setPastHero] = useState(false);
  const [meetingInView, setMeetingInView] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const meeting = document.getElementById("meeting");
    if (!hero || !meeting || typeof IntersectionObserver === "undefined") return;

    const heroObserver = new IntersectionObserver(([entry]) => {
      // Past the hero = hero no longer visible and above the viewport.
      setPastHero(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    const meetingObserver = new IntersectionObserver(([entry]) =>
      setMeetingInView(entry.isIntersecting),
    );
    heroObserver.observe(hero);
    meetingObserver.observe(meeting);
    return () => {
      heroObserver.disconnect();
      meetingObserver.disconnect();
    };
  }, []);

  const visible = pastHero && !meetingInView;

  return (
    <div
      className={`md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-border/70 bg-background/95 backdrop-blur-md px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-6px_20px_-10px_rgba(13,25,54,0.25)] transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full pointer-events-none"
      }`}
      aria-hidden={!visible}
    >
      <a
        href="#meeting"
        data-cta-position="sticky"
        tabIndex={visible ? 0 : -1}
        className={`${primaryCtaClass} w-full`}
      >
        {t("meeting.cta")}
      </a>
    </div>
  );
}
