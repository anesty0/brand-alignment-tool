import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/home/HomePage";
import { useDocumentMeta } from "@/lib/useDocumentMeta";

export const Route = createFileRoute("/spring-2027-countdown")({
  component: SpringCountdownPage,
});

/**
 * Spring 2027 landing page, version A: the same page as /spring-2027 with the price-rise
 * countdown in the hero, for the Meta ads A/B test. Like /spring-2027, its canonical points at
 * the homepage so search engines do not index the ad page as a separate result.
 */
function SpringCountdownPage() {
  useDocumentMeta({ canonical: "/" });
  return <HomePage variant="countdown" />;
}
