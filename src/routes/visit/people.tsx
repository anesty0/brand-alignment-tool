import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { VisitHero } from "@/components/site/VisitHero";
import { About } from "@/components/site/About";
import { Program } from "@/components/site/Program";
import { Included } from "@/components/site/Included";
import { Hotels } from "@/components/site/Hotels";
import { SpecialGuest } from "@/components/site/SpecialGuest";
import { AlpsConnect } from "@/components/site/AlpsConnect";
import { Resort } from "@/components/site/Resort";
import { CtaBanners } from "@/components/site/CtaBanners";
import { Footer } from "@/components/site/Footer";
import { ContactsContext, VISIT_CONTACTS } from "@/lib/contacts";
import { useI18n } from "@/lib/i18n";
import { formatPrice, usePrices } from "@/lib/pricing";
import { useDocumentMeta } from "@/lib/useDocumentMeta";
import { VISIT_SECTIONS } from "@/lib/sections";

export const Route = createFileRoute("/visit/people")({
  component: VisitPeoplePage,
});

/**
 * Community-led presentation of the trip. Shares every section component with the
 * homepage — only the hero and the section order differ.
 */
function VisitPeoplePage() {
  const { t, lang } = useI18n();
  const { fromPrice } = usePrices();

  useDocumentMeta({
    title: t("visit.people.metaTitle"),
    description: t("visit.people.metaDesc", { price: formatPrice(fromPrice, lang) }),
    canonical: "/visit/people",
  });

  return (
    <ContactsContext.Provider value={VISIT_CONTACTS}>
      <main className="min-h-screen bg-background text-foreground">
        <Navbar sections={VISIT_SECTIONS} />
        <VisitHero variant="people" />
        <About />
        <Program />
        {/* Anchor for the hero's primary CTA. Added here rather than inside
            Included.tsx so the homepage markup is untouched. */}
        <div id="included" className="scroll-mt-32 md:scroll-mt-40">
          <Included />
        </div>
        <Hotels />
        <SpecialGuest />
        <AlpsConnect />
        <Resort />
        <CtaBanners />
        <Footer inPageLinks />
      </main>
    </ContactsContext.Provider>
  );
}
