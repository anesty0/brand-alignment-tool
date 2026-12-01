import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/home/HomePage";

export const Route = createFileRoute("/")({
  component: Index,
});

/** Homepage, version A: with the price-rise countdown in the hero. */
function Index() {
  return <HomePage variant="countdown" />;
}
