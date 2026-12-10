import { createFileRoute } from "@tanstack/react-router";
import { MeetingPage } from "@/components/meeting/MeetingPage";
import { useDocumentMeta } from "@/lib/useDocumentMeta";

export const Route = createFileRoute("/meeting")({
  component: MeetingRoute,
});

/**
 * Online-meeting landing page for ads: the spring 2027 page with a Calendly booking as the main
 * call to action. Like the other ad landing pages, its canonical points at the homepage.
 */
function MeetingRoute() {
  useDocumentMeta({ canonical: "/" });
  return <MeetingPage />;
}
