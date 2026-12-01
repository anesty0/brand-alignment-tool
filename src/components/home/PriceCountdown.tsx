import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { nextPriceChange, PRICE_TIMEZONE } from "@/lib/pricing";

/**
 * "Prices rise on 1 December" with a live countdown (homepage version A only).
 *
 * The target is the start of the next phase in the price schedule (src/lib/pricing.ts), an
 * absolute instant in Austrian time, so every visitor sees the same countdown whatever their
 * device timezone, and a page refresh never restarts it. The remaining time is recomputed from
 * the clock on every tick, so it cannot drift. Once the deadline passes the whole block
 * disappears for good (unless a later price change is scheduled, which it then counts down to).
 */
export function PriceCountdown({ className = "" }: { className?: string }) {
  const { t, lang } = useI18n();
  const [now, setNow] = useState(() => Date.now());
  const deadline = nextPriceChange(now);

  useEffect(() => {
    if (deadline === null) return;
    // Wake just after the next whole second (the deadline itself falls on a whole second).
    const id = window.setTimeout(() => setNow(Date.now()), 1000 - (Date.now() % 1000) + 15);
    return () => window.clearTimeout(id);
  }, [now, deadline]);

  if (deadline === null || deadline <= now) return null;

  const total = Math.ceil((deadline - now) / 1000);
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;

  const date = new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "ru-RU", {
    day: "numeric",
    month: "long",
    timeZone: PRICE_TIMEZONE,
  }).format(deadline);

  const units = [
    { v: days, k: "countdown.days" },
    { v: hours, k: "countdown.hours" },
    { v: minutes, k: "countdown.minutes" },
    { v: seconds, k: "countdown.seconds" },
  ];

  return (
    <div
      role="timer"
      aria-label={t("countdown.aria", { days, hours, minutes })}
      className={`inline-block rounded-xl border border-navy/10 bg-background/85 backdrop-blur-sm px-5 py-4 md:px-6 md:py-5 shadow-[var(--shadow-card)] ${className}`}
    >
      <div className="flex items-center gap-2 text-[11px] md:text-xs font-bold tracking-[0.2em] text-orange uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-orange" aria-hidden="true" />
        {t("countdown.title", { date })}
      </div>
      <div className="mt-3 flex items-stretch divide-x divide-navy/10" aria-hidden="true">
        {units.map((u) => (
          <div
            key={u.k}
            className="px-3 sm:px-4 md:px-5 first:pl-0 last:pr-0 min-w-[3.5rem] text-center"
          >
            <div className="text-2xl md:text-[2rem] font-extrabold text-navy tabular-nums leading-none">
              {String(u.v).padStart(2, "0")}
            </div>
            <div className="mt-2 text-[9px] md:text-[10px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
              {t(u.k)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
