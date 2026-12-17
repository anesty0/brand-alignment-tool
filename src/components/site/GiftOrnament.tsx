import { useRouterState } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { giftPromoLink, giftPromoVisible } from "@/lib/giftPromo";

/**
 * Floating Christmas ornament, "Получить подарок" / "Get your gift", fixed to the bottom-right of
 * every page. A click opens WhatsApp with a ready message (see giftPromo.ts for the link and the
 * pages it stays off).
 *
 * A cranberry glass bauble with champagne-gold details: a fluted cap on a fine thread, engraved
 * latitude bands and a warm reflection in the brand orange. It is drawn as inline SVG (no image
 * to download) and moves gently: it drops in once, sways slowly from its thread and catches the
 * light now and then. With reduced motion it simply stands still.
 *
 * Only the glass sphere is clickable; z-40 keeps it under the sticky header, dialogs and the
 * lightbox, and Cookiebot's own widget sits bottom-left.
 */

/** Sphere in SVG units: centre (54, 54), radius 54; the cap and thread rise to y = -40. */
const R = 54;

/** Gold beads along a latitude band: points on the quadratic curve M x0 y Q 54 y+9 x1 y. */
function beads(y: number, count: number) {
  const half = Math.sqrt(R * R - (y - R) ** 2);
  const [x0, x1] = [R - half, R + half];
  return Array.from({ length: count }, (_, i) => {
    const t = (i + 1) / (count + 1);
    const x = (1 - t) ** 2 * x0 + 2 * t * (1 - t) * R + t ** 2 * x1;
    return { x, y: y + 18 * t * (1 - t) + 1.3 };
  });
}

function band(y: number) {
  const half = Math.sqrt(R * R - (y - R) ** 2);
  return `M${R - half} ${y} Q${R} ${y + 9} ${R + half} ${y}`;
}

const BANDS = [22, 86] as const;

export function GiftOrnament() {
  const { t } = useI18n();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (!giftPromoVisible(pathname)) return null;

  const link = giftPromoLink(t("gift.whatsappText"));
  const sphereClass =
    "gift-ornament group pointer-events-auto relative block w-[88px] sm:w-[96px] lg:w-[108px] aspect-square rounded-full origin-top transition-transform duration-300 ease-out hover:scale-[1.05] active:scale-[0.97] active:duration-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E3C27A]";
  const content = (
    <>
      <svg
        viewBox="0 -40 108 148"
        className="absolute left-0 bottom-0 w-full h-[137%] overflow-visible [filter:drop-shadow(0_10px_14px_rgba(58,4,16,0.3))]"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <radialGradient id="nc-gift-glass" cx="0.36" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#CF3A4D" />
            <stop offset="0.3" stopColor="#A3142B" />
            <stop offset="0.66" stopColor="#6C0A1C" />
            <stop offset="1" stopColor="#32040D" />
          </radialGradient>
          <radialGradient id="nc-gift-warm" cx="0.74" cy="0.92" r="0.52">
            <stop offset="0" stopColor="#F08A4B" stopOpacity="0.42" />
            <stop offset="1" stopColor="#F08A4B" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="nc-gift-spec" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="nc-gift-cap" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#7C5B22" />
            <stop offset="0.32" stopColor="#F4E2A6" />
            <stop offset="0.58" stopColor="#C9A24E" />
            <stop offset="1" stopColor="#6E4F1C" />
          </linearGradient>
          <linearGradient id="nc-gift-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F1D995" />
            <stop offset="1" stopColor="#C69A45" />
          </linearGradient>
          {/* User space: a vertical line has a zero-width box, so a box-relative gradient
              would not paint it at all. */}
          <linearGradient
            id="nc-gift-thread"
            gradientUnits="userSpaceOnUse"
            x1={R}
            y1={-40}
            x2={R}
            y2={-14}
          >
            <stop offset="0" stopColor="#D9B867" stopOpacity="0" />
            <stop offset="1" stopColor="#D9B867" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="nc-gift-sheen" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.3" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <clipPath id="nc-gift-clip">
            <circle cx={R} cy={R} r={R} />
          </clipPath>
        </defs>

        {/* Thread and loop */}
        <line x1={R} y1={-40} x2={R} y2={-14} stroke="url(#nc-gift-thread)" strokeWidth="1" />
        <ellipse
          cx={R}
          cy={-10.6}
          rx="3.2"
          ry="3.7"
          fill="none"
          stroke="url(#nc-gift-gold)"
          strokeWidth="1.4"
        />

        {/* Glass */}
        <circle cx={R} cy={R} r={R} fill="url(#nc-gift-glass)" />
        <circle cx={R} cy={R} r={R} fill="url(#nc-gift-warm)" />

        <g clipPath="url(#nc-gift-clip)">
          {/* Engraved gold latitude bands with beads */}
          {BANDS.map((y) => (
            <g key={y}>
              <path
                d={band(y)}
                fill="none"
                stroke="url(#nc-gift-gold)"
                strokeWidth="0.8"
                opacity="0.9"
              />
              <path
                d={band(y + 2.6)}
                fill="none"
                stroke="url(#nc-gift-gold)"
                strokeWidth="0.8"
                opacity="0.9"
              />
              {beads(y, 9).map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r="0.85" fill="#EBD08C" />
              ))}
            </g>
          ))}

          {/* Light sweeping across the glass now and then */}
          <g className="gift-ornament-sheen">
            <rect
              x="-30"
              y="-10"
              width="24"
              height="130"
              transform="skewX(-18)"
              fill="url(#nc-gift-sheen)"
            />
          </g>

          {/* Window reflection along the left edge */}
          <path
            d="M9 62 Q11 80 22 92"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.16"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>

        {/* Specular highlights */}
        <ellipse
          cx="33"
          cy="26"
          rx="15"
          ry="8.5"
          transform="rotate(-35 33 26)"
          fill="url(#nc-gift-spec)"
          className="opacity-60 transition-opacity duration-300 group-hover:opacity-90"
        />
        <ellipse
          cx="24.5"
          cy="36"
          rx="2.4"
          ry="1.6"
          transform="rotate(-35 24.5 36)"
          fill="#FFFFFF"
          opacity="0.75"
        />

        {/* Fine champagne rim */}
        <circle
          cx={R}
          cy={R}
          r={R - 0.5}
          fill="none"
          stroke="#EBD08C"
          strokeOpacity="0.35"
          strokeWidth="0.8"
        />

        {/* Gold star above the label, a small diamond below it */}
        <path
          className="gift-ornament-twinkle"
          d="M54 8.6 L55.1 12.4 L58.9 13.5 L55.1 14.6 L54 18.4 L52.9 14.6 L49.1 13.5 L52.9 12.4 Z"
          fill="url(#nc-gift-gold)"
        />
        <path d="M54 97 L55.6 99.6 L54 102.2 L52.4 99.6 Z" fill="#E3C27A" opacity="0.85" />

        {/* Fluted gold cap */}
        <path
          d="M46.5 -7 Q46.5 -8 47.5 -8 H60.5 Q61.5 -8 61.5 -7 V0 Q61.5 1.6 63.6 2.6 H44.4 Q46.5 1.6 46.5 0 Z"
          fill="url(#nc-gift-cap)"
        />
        {[49.6, 52.6, 55.4, 58.4].map((x) => (
          <line
            key={x}
            x1={x}
            y1={-7}
            x2={x}
            y2={0.6}
            stroke="#5E4316"
            strokeOpacity="0.35"
            strokeWidth="0.7"
          />
        ))}
        <line
          x1="47.2"
          y1="-7.4"
          x2="60.8"
          y2="-7.4"
          stroke="#FFF3CF"
          strokeOpacity="0.7"
          strokeWidth="0.6"
        />
      </svg>

      <span
        className="absolute inset-0 flex items-center justify-center px-[11%] text-center text-[10px] sm:text-[10.5px] lg:text-[11.5px] font-semibold uppercase tracking-[0.07em] leading-[1.3] text-[#FFF4E2] [text-wrap:balance] [text-shadow:0_1px_2px_rgba(40,0,8,0.5)]"
        aria-hidden="true"
      >
        {t("gift.cta")}
      </span>
    </>
  );

  return (
    <div className="gift-ornament-enter pointer-events-none fixed z-40 right-[max(1rem,calc(env(safe-area-inset-right)+0.75rem))] bottom-[max(1rem,calc(env(safe-area-inset-bottom)+0.75rem))] md:right-[max(1.5rem,calc(env(safe-area-inset-right)+1rem))] md:bottom-[max(1.5rem,calc(env(safe-area-inset-bottom)+1rem))] lg:right-8 lg:bottom-8">
      <div className="gift-ornament-sway">
        <a {...link} aria-label={t("gift.label")} className={sphereClass}>
          {content}
        </a>
      </div>
    </div>
  );
}
