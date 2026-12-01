import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/home/HomePage";
import { useDocumentMeta } from "@/lib/useDocumentMeta";

export const Route = createFileRoute("/spring-2027")({
  component: SpringPage,
});

/**
 * Spring 2027 landing page, version B: no countdown, for the Meta ads A/B test (version A, with
 * the countdown, is /spring-2027-countdown). Its own URL keeps the versions apart in analytics;
 * the canonical points at the homepage so search engines do not index the ad page separately.
 */
function SpringPage() {
  useDocumentMeta({ canonical: "/" });
  return <HomePage variant="standard" />;
}
