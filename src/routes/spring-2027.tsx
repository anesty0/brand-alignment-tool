import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/home/HomePage";
import { PriceListOverride, SPRING_2027_PRICES } from "@/lib/pricing";
import { useDocumentMeta } from "@/lib/useDocumentMeta";

export const Route = createFileRoute("/spring-2027")({
  component: SpringPage,
});

/**
 * Spring 2027 landing page, version B: no countdown, for the Meta ads A/B test (version A, with
 * the countdown, is /spring-2027-countdown). Its own URL keeps the versions apart in analytics;
 * the canonical points at the homepage so search engines do not index the ad page separately.
 * Its prices (hero and room cards) come from SPRING_2027_PRICES, not the site-wide schedule.
 */
function SpringPage() {
  useDocumentMeta({ canonical: "/" });
  return (
    <PriceListOverride.Provider value={SPRING_2027_PRICES}>
      <HomePage variant="standard" />
    </PriceListOverride.Provider>
  );
}
