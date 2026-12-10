import { useEffect, useMemo, useRef, useState } from "react";
import { CalendarDays, Clock, ExternalLink } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import {
  CALENDLY_EVENT_URL,
  calendlyConsent,
  calendlyDirectUrl,
  calendlyUtm,
  isCalendlyEvent,
  loadCalendly,
  onConsentChange,
  openCookieSettings,
  utmFromSearch,
  type CalendlyConsent,
} from "@/lib/calendly";
import { handleCalendlyEvent } from "@/lib/meetingTracking";
import {
  anchorOffset,
  outlineCtaClass,
  primaryCtaClass,
  SectionHeading,
  sectionY,
} from "@/components/home/ui";

/**
 * Photo of Evgeny Ignatchik. Not supplied yet: until it is, the card shows his initials (the
 * same placeholder style as the founder cards). To add it, put the file in src/assets/, import
 * it here and assign it.
 */
const HOST_PHOTO: string | undefined = undefined;

/** Calendly's inline widget needs a set height; `resize` then grows it to fit each step. */
const CALENDAR_MIN_HEIGHT = 700;

/**
 * "Давайте познакомимся" (#meeting): who the visitor will meet, and the Calendly calendar to
 * book the 30-minute online meeting. Every call to action on /meeting leads here.
 *
 * The embedded calendar loads only after the visitor allows the Cookiebot category in
 * CALENDLY_CONSENT_CATEGORY. Without it (no answer yet, refused, or Cookiebot blocked) the
 * section shows at once why the calendar is not shown, the direct Calendly link with the UTM
 * tags, and a button to reopen the cookie settings. A change of mind applies without a reload.
 */
export function MeetingSection() {
  const { t } = useI18n();
  const calendarRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const [consent, setConsent] = useState<CalendlyConsent>(() =>
    typeof window === "undefined" ? "denied" : calendlyConsent(),
  );

  useEffect(() => {
    const update = () => setConsent(calendlyConsent());
    update();
    return onConsentChange(update);
  }, []);

  const showCalendar = consent === "granted";

  // UTM tags from the URL the visitor landed on, for the embed and the direct link alike.
  const utm = useMemo(
    () => (typeof window === "undefined" ? {} : utmFromSearch(window.location.search)),
    [],
  );
  const directUrl = useMemo(() => calendlyDirectUrl(utm), [utm]);

  useEffect(() => {
    setFailed(false);
    // Without consent nothing is loaded from Calendly. If consent is withdrawn, the cleanup of
    // the previous run has already removed the calendar.
    if (!showCalendar) return;
    const el = calendarRef.current;
    if (!el) return;
    let cancelled = false;
    const state = { viewed: false, booked: new Set<string>() };

    const onMessage = (e: MessageEvent) => {
      if (isCalendlyEvent(e)) handleCalendlyEvent(e.data.event, e.data.payload, state);
    };
    window.addEventListener("message", onMessage);

    // Consent is given: if the calendar still has not appeared after a while (script blocked
    // or offline), say so; the direct link below stays available.
    const timer = window.setTimeout(() => {
      if (!cancelled && !el.querySelector("iframe")) setFailed(true);
    }, 15000);

    loadCalendly()
      .then((calendly) => {
        if (cancelled) return;
        el.replaceChildren();
        calendly.initInlineWidget({
          url: CALENDLY_EVENT_URL,
          parentElement: el,
          utm: calendlyUtm(utm),
          resize: true,
        });
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
      window.removeEventListener("message", onMessage);
      window.clearTimeout(timer);
      el.replaceChildren();
    };
  }, [utm, showCalendar]);

  return (
    <section id="meeting" className={`${anchorOffset} ${sectionY} bg-secondary/40`}>
      <div className="container-x">
        <SectionHeading title={t("meeting.section.title")} lead={t("meeting.section.text")} />

        <div className="mt-8 md:mt-12 grid lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[300px_minmax(0,1fr)] gap-5 lg:gap-10 items-start">
          {/* Who you will meet: compact on phones, a column beside the calendar on desktop */}
          <aside className="bg-card rounded-2xl border border-border shadow-[var(--shadow-card)] p-4 md:p-5 lg:p-6 flex lg:flex-col items-center lg:items-start gap-4 lg:gap-5 lg:sticky lg:top-28">
            <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-full lg:h-auto lg:aspect-square shrink-0 rounded-xl overflow-hidden">
              {HOST_PHOTO ? (
                <img
                  src={HOST_PHOTO}
                  alt={t("meeting.host.name")}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div
                  className="relative w-full h-full bg-navy text-white flex items-center justify-center"
                  aria-hidden="true"
                >
                  <span className="text-xl sm:text-2xl lg:text-5xl font-light tracking-[0.08em]">
                    {t("meeting.host.initials")}
                  </span>
                  <span className="absolute bottom-2 sm:bottom-3 lg:bottom-6 left-1/2 -translate-x-1/2 h-px w-5 lg:w-10 bg-orange" />
                </div>
              )}
            </div>
            <div className="min-w-0">
              <h3 className="text-lg md:text-xl font-extrabold tracking-tight text-navy leading-tight">
                {t("meeting.host.name")}
              </h3>
              <div className="mt-1 text-[11px] md:text-xs font-bold tracking-[0.16em] text-orange uppercase leading-snug">
                {t("meeting.host.role")}
              </div>
              <div className="mt-2 lg:mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground">
                <Clock size={15} className="text-orange shrink-0" aria-hidden="true" />
                <span>{t("meeting.host.duration")}</span>
              </div>
            </div>
          </aside>

          <div className="min-w-0">
            <div className="bg-card rounded-2xl border border-border shadow-[var(--shadow-card)]">
              {/* Different keys: React must swap the element, not reuse it. The calendar's
                  cleanup empties its own element, which would otherwise wipe this notice. */}
              {showCalendar ? (
                <div
                  key="calendar"
                  ref={calendarRef}
                  role="region"
                  aria-label={t("meeting.calendar.label")}
                  className="w-full min-w-[300px] min-h-[700px]"
                  style={{ height: CALENDAR_MIN_HEIGHT }}
                />
              ) : (
                <div
                  key="consent"
                  role="region"
                  aria-label={t("meeting.calendar.label")}
                  className="px-5 py-10 sm:px-10 sm:py-14 md:py-16 text-center"
                >
                  <CalendarDays size={36} className="mx-auto text-orange" aria-hidden="true" />
                  <h3 className="mt-4 text-lg md:text-xl font-extrabold tracking-tight text-navy">
                    {t("meeting.consent.title")}
                  </h3>
                  <p className="mt-3 max-w-xl mx-auto text-sm md:text-base text-muted-foreground leading-relaxed">
                    {t(
                      consent === "unavailable"
                        ? "meeting.consent.textUnavailable"
                        : "meeting.consent.text",
                    )}
                  </p>
                  <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={directUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={primaryCtaClass}
                    >
                      {t("meeting.consent.book")}
                      <ExternalLink size={16} aria-hidden="true" />
                    </a>
                    {consent !== "unavailable" && (
                      <button
                        type="button"
                        onClick={openCookieSettings}
                        className={outlineCtaClass}
                      >
                        {t("meeting.consent.settings")}
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {showCalendar && failed && (
              <p className="mt-4 text-sm font-medium text-navy" role="status">
                {t("meeting.calendar.error")}
              </p>
            )}

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-6 text-sm">
              <p className="text-muted-foreground">{t("meeting.free")}</p>
              {/* Without consent the notice above already leads with this link. */}
              {showCalendar && (
                <a
                  href={directUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-navy underline underline-offset-4 decoration-navy/30 hover:text-orange hover:decoration-orange transition"
                >
                  {t("meeting.fallback")}
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
