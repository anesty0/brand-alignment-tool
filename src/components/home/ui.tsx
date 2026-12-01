import type { ReactNode } from "react";

/**
 * Shared styles for the homepage sections, taken from the existing site components (orange
 * tracked eyebrows, navy extrabold headings, the orange primary button) so the new sections
 * read as part of the same site.
 */

/** Vertical rhythm shared by the homepage sections. */
export const sectionY = "py-14 md:py-20 lg:py-16 xl:py-20";

/** Lands section headings just below the sticky header (h-16 / md:h-20). */
export const anchorOffset = "scroll-mt-16 md:scroll-mt-20";

export const eyebrowClass =
  "text-[11px] md:text-xs font-bold tracking-[0.22em] text-orange uppercase";

export const h2Class =
  "text-[1.75rem] leading-[1.12] sm:text-4xl md:text-[2.5rem] md:leading-[1.08] font-extrabold tracking-tight text-navy text-balance";

const ctaBase =
  "inline-flex items-center justify-center gap-2 rounded-md px-6 py-3.5 min-h-[46px] text-xs md:text-[13px] font-semibold tracking-[0.12em] uppercase transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

export const primaryCtaClass = `${ctaBase} bg-primary text-primary-foreground hover:brightness-110 shadow-[var(--shadow-soft)] focus-visible:ring-navy`;

export const outlineCtaClass = `${ctaBase} border border-navy/25 bg-background text-navy hover:border-orange hover:text-orange focus-visible:ring-orange`;

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "center",
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "text-center max-w-3xl mx-auto" : "max-w-3xl"}>
      {eyebrow && <div className={eyebrowClass}>{eyebrow}</div>}
      <h2 className={`${eyebrow ? "mt-3" : ""} ${h2Class}`}>{title}</h2>
      {lead && (
        <p className="mt-4 text-base md:text-lg text-foreground/75 leading-relaxed">{lead}</p>
      )}
    </div>
  );
}
