import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { RoomList } from "@/components/site/RoomOptions";
import { useI18n } from "@/lib/i18n";
import { useDocumentMeta } from "@/lib/useDocumentMeta";
import heroImg from "@/assets/zell/hotel-01.webp";

export const Route = createFileRoute("/grand-hotel-zell-am-see")({
  component: GrandHotelPage,
});

/**
 * Detailed room page. No longer part of the main advertising funnel (the homepage now carries
 * the room options), but kept for old links, bookmarks and existing traffic. Rooms, prices
 * and Ski4U links come from the same shared list as the homepage.
 */
function GrandHotelPage() {
  const { t } = useI18n();

  useDocumentMeta({
    title: t("grand.metaTitle"),
    description: t("grand.metaDesc"),
    canonical: "/grand-hotel-zell-am-see",
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero — text on navy; the photo sits below it on phones/tablets and fills the
          right-hand side on desktop, so the hotel itself is always in view. */}
      <section className="relative overflow-hidden bg-navy text-white lg:min-h-[560px] xl:min-h-[600px]">
        <div className="hidden lg:block absolute inset-y-0 right-0 left-[44%] xl:left-[42%]">
          <img
            src={heroImg}
            alt="Grand Hotel Zell am See on Lake Zell"
            className="w-full h-full object-cover object-[50%_72%]"
          />
          <div className="absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-navy to-transparent" />
        </div>

        <div className="relative container-x pt-6 md:pt-8">
          <a
            href="/#hotels"
            className="inline-flex items-center gap-2 text-xs md:text-sm font-semibold tracking-wide text-white/85 hover:text-orange transition"
          >
            <ArrowLeft size={16} /> {t("grand.back")}
          </a>
        </div>

        <div className="relative container-x pt-6 md:pt-10 pb-8 md:pb-10 lg:pb-20">
          <div className="max-w-xl lg:max-w-[min(36rem,38vw)]">
            <h1 className="font-extrabold tracking-tight leading-[0.95] text-4xl sm:text-5xl md:text-6xl xl:text-7xl uppercase">
              GRAND HOTEL
              <br />
              ZELL AM SEE
            </h1>
            <div className="mt-3 text-lg md:text-xl">{t("grand.stars")}</div>
            <div className="mt-2 text-lg md:text-xl font-bold tracking-tight">
              {t("grand.dates")}
            </div>
            <div className="mt-4 space-y-3 text-sm md:text-base text-white/85 leading-relaxed">
              <p>{t("grand.intro1")}</p>
              <p>{t("grand.intro2")}</p>
            </div>
          </div>
        </div>

        <div className="relative lg:hidden">
          <img
            src={heroImg}
            alt="Grand Hotel Zell am See on Lake Zell"
            className="w-full aspect-[4/3] sm:aspect-[16/9] object-cover object-[42%_78%]"
          />
          <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-navy to-transparent" />
        </div>
      </section>

      {/* Intro */}
      <section className="pt-10 md:pt-14">
        <div className="container-x max-w-3xl mx-auto">
          <h2 className="text-center text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight text-navy">
            {t("grand.chooseTitle")}
          </h2>
          <p className="mt-3 text-center text-sm md:text-base text-muted-foreground">
            {t("grand.chooseSub")}
          </p>
          <ul className="mt-5 space-y-2 text-sm md:text-base text-muted-foreground max-w-xl mx-auto">
            <li className="flex items-start gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-orange shrink-0" />
              <span>{t("grand.b1")}</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-orange shrink-0" />
              <span>
                {t("grand.b2pre")}
                <strong className="font-bold text-navy">{t("grand.b2bold")}</strong>
                {t("grand.b2post")}
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Rooms */}
      <section className="py-8 md:py-10 pb-12 md:pb-16">
        <div className="container-x">
          <RoomList />
        </div>
      </section>

      <Footer />
    </main>
  );
}
