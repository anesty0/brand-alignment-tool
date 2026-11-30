import type { Founder } from "@/content/founders";
import { useI18n } from "@/lib/i18n";

/**
 * A founder with portrait, role and bio. `full` shows the longer /about text. Without a photo
 * the portrait slot shows the founder's initials (see src/content/founders.ts).
 */
export function FounderCard({ founder, full = false }: { founder: Founder; full?: boolean }) {
  const { lang } = useI18n();
  const en = lang === "en";
  const name = en ? founder.nameEn : founder.nameRu;
  const paragraphs = full
    ? en
      ? founder.fullEn
      : founder.fullRu
    : en
      ? founder.shortEn
      : founder.shortRu;

  return (
    <article className="bg-card rounded-2xl border border-border shadow-[var(--shadow-card)] p-5 md:p-7 grid sm:grid-cols-[132px_1fr] lg:grid-cols-[150px_1fr] gap-5 md:gap-7 items-start">
      <div className="w-24 sm:w-full aspect-square rounded-xl overflow-hidden">
        {founder.photo ? (
          <img
            src={founder.photo}
            alt={name}
            loading="lazy"
            className="w-full h-full object-cover"
            style={founder.photoPosition ? { objectPosition: founder.photoPosition } : undefined}
          />
        ) : (
          <div
            className="relative w-full h-full bg-navy text-white flex items-center justify-center"
            aria-hidden="true"
          >
            <span className="text-2xl sm:text-4xl font-light tracking-[0.08em]">
              {en ? founder.initialsEn : founder.initialsRu}
            </span>
            <span className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 h-px w-6 sm:w-8 bg-orange" />
          </div>
        )}
      </div>

      <div>
        <h3 className="text-xl md:text-2xl font-extrabold tracking-tight text-navy leading-tight">
          {name}
        </h3>
        <div className="mt-1.5 text-[11px] md:text-xs font-bold tracking-[0.18em] text-orange uppercase">
          {en ? founder.roleEn : founder.roleRu}
        </div>
        <div className="mt-4 space-y-3 text-sm md:text-[15px] text-muted-foreground leading-relaxed">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
