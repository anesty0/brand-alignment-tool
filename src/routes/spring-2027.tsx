import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/home/HomePage";
import { useDocumentMeta } from "@/lib/useDocumentMeta";

export const Route = createFileRoute("/spring-2027")({
  component: SpringPage,
});

/**
 * Homepage, version B: the same page as `/` without the countdown, for the Meta ads A/B test.
 * Its own URL keeps the two versions apart in analytics; the canonical points at `/` so search
 * engines treat it as the homepage rather than a duplicate.
 */
function SpringPage() {
  useDocumentMeta({ canonical: "/" });
  return <HomePage variant="standard" />;
}
