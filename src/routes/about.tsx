import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { useI18n } from "@/lib/i18n";
import { founders } from "@/content/founders";
import { FounderCard } from "@/components/site/FounderCard";
import alps from "@/assets/about-hero-mountains.webp";
import sail from "@/assets/alps-2.webp";
import lounge from "@/assets/alps-3.webp";
import fire from "@/assets/observation.webp";
import { Users, Mountain, Compass, Briefcase, Instagram, Send, MessageCircle, Mail, MapPin } from "lucide-react";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

const partners = [
  {
    name: "OPEN GREECE",
    descriptionRu: "Греческая девелоперская компания в сфере недвижимости и lifestyle-проектов у моря. OPEN GREECE также развивает международную регату Open Greece Cup, объединяющую русскоговорящее сообщество по всему миру.",
    descriptionEn: "A Greek development company working with seaside real estate and lifestyle projects. OPEN GREECE also develops the international Open Greece Cup regatta, connecting the Russian-speaking community worldwide.",
    img: sail,
    link: "opengreece.gr",
  },
  {
    name: "Axiom Management Solutions GmbH",
    descriptionRu: "Австрийская компания, сопровождающая предпринимателей в вопросах бизнес-иммиграции, корпоративных структур, налоговой и юридической интеграции бизнеса в Европе.",
    descriptionEn: "An Austrian company supporting entrepreneurs with business immigration, corporate structures, and the tax and legal integration of businesses in Europe.",
    img: lounge,
    link: "www.axiom-solutions.at",
  },
  {
    name: "SKI4U",
    descriptionRu: "Туристический и alpine lifestyle-партнёр Native Code с многолетним опытом организации премиальных горнолыжных путешествий и отдыха в Альпах. Ski4U обеспечивает систему бронирования и оплаты участия.",
    descriptionEn: "Native Code's travel and alpine lifestyle partner, with many years of experience organising premium ski trips and holidays in the Alps. Ski4U runs the booking and payment system for participation.",
    img: fire,
    link: "ski4u.com",
  },
];

const valueIcons = [Users, Mountain, Briefcase, Compass];

function AboutPage() {
  const { lang } = useI18n();
  const isRu = lang === "ru";

  useEffect(() => {
    document.title = isRu
      ? "О проекте - Native Code"
      : "About - Native Code";
  }, [isRu]);

  const valuesRu = [
    "Мы сами живём между странами",
    "Мы строим бизнес и инвестируем",
    "Мы ценим окружение и реальные связи",
    "Мы создаём пространство, куда хочется возвращаться",
  ];
  const valuesEn = [
    "We live between countries ourselves",
    "We build businesses and invest",
    "We value our circle and real connections",
    "We create a space worth coming back to",
  ];
  const values = isRu ? valuesRu : valuesEn;

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero - text left, mountain image bleeds to right edge with fade */}
      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-y-0 right-0 w-full lg:w-[62%]">
          <img src={alps} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-white/85 lg:bg-[linear-gradient(to_right,white_0%,rgba(255,255,255,0.55)_22%,transparent_45%)]" />
        </div>
        <div className="container-x relative z-10 py-12 md:py-14 lg:py-16">
          <div className="max-w-xl">
            <div className="text-[11px] font-semibold tracking-[0.2em] text-orange">
              {isRu ? "О ПРОЕКТЕ" : "ABOUT"}
            </div>
            <h1 className="mt-5 font-extrabold tracking-tight text-navy leading-[1.05] text-4xl sm:text-5xl md:text-6xl uppercase">
              {isRu ? "Кто создаёт" : "Who's behind"}<br />NATIVE CODE
            </h1>
            <p className="mt-6 max-w-md text-sm md:text-base text-foreground/75 leading-relaxed whitespace-pre-line">
              {isRu
                ? "Native Code появился из опыта людей, которые строят бизнес, запускают проекты и создают новую жизнь в разных странах Европы.\n\nПроект объединяет предпринимательский опыт, организацию путешествий и желание собирать людей не на несколько часов, а на несколько дней в одной компании.\n\nВесенний Native Code проходит в Целль-ам-Зее с 30 марта по 4 апреля 2027 года."
                : "Native Code grew out of the experience of people who build businesses, launch projects and create a new life in different European countries.\n\nThe project brings together entrepreneurial experience, travel organisation and a wish to gather people not for a few hours, but for several days in one company.\n\nThe spring edition of Native Code takes place in Zell am See from 30 March to 4 April 2027."}
            </p>
          </div>
        </div>
      </section>

      {/* Founders */}
      <section id="founders" className="py-10 md:py-12 lg:py-14 bg-secondary/40">
        <div className="container-x">
          <div className="text-[11px] font-semibold tracking-[0.2em] text-orange">
            {isRu ? "СОЗДАТЕЛИ" : "THE FOUNDERS"}
          </div>
          <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-navy leading-[1.08] max-w-3xl">
            {isRu ? "Люди за Native Code" : "The people behind Native Code"}
          </h2>
          <div className="mt-8 md:mt-10 grid lg:grid-cols-2 gap-5 lg:gap-6 items-start">
            {founders.map((f) => (
              <FounderCard key={f.nameEn} founder={f} full />
            ))}
          </div>
        </div>
      </section>

      {/* Team / Partners - editorial brand showcase */}
      <section className="py-8 md:py-10 lg:py-12">
        <div className="container-x">
          <div className="text-[11px] font-semibold tracking-[0.2em] text-orange">
            {isRu ? "КОМАНДА ПРОЕКТА" : "PROJECT TEAM"}
          </div>
          <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-navy leading-[1.08] max-w-3xl">
            {isRu ? "Компании и партнёры проекта" : "The project's companies and partners"}
          </h2>

          <div className="mt-6 md:mt-8 lg:mt-10 grid md:grid-cols-3 gap-11 md:gap-0 md:border-y md:border-border/45">
            {partners.map((p, idx) => (
              <article
                key={p.name}
                className={`grid md:grid-rows-[64px_minmax(180px,auto)_40px_auto] lg:grid-rows-[70px_minmax(170px,auto)_40px_auto] md:py-8 lg:py-10 ${idx > 0 ? "md:pl-7 lg:pl-10 md:border-l md:border-border/60" : "md:pr-7 lg:pr-10"} ${idx === 1 ? "md:pr-7 lg:pr-10" : ""}`}
              >
                <h3 className="max-w-[15rem] text-base md:text-[17px] font-bold tracking-tight text-navy leading-[1.18] uppercase">
                  {p.name}
                </h3>
                <p className="max-w-[21rem] text-[13px] md:text-sm text-muted-foreground leading-[1.58] md:pr-2">
                  {isRu ? p.descriptionRu : p.descriptionEn}
                </p>
                <a
                  href={`https://${p.link}`}
                  data-placement={p.name === "SKI4U" ? "about_partner" : undefined}
                  target="_blank"
                  rel={p.name === "SKI4U" ? "noopener" : "noreferrer"}
                  className="mt-4 md:mt-0 inline-flex h-10 w-fit items-center gap-2 rounded-md border border-border px-5 text-[11px] font-semibold tracking-[0.14em] text-navy hover:border-orange hover:text-orange transition uppercase"
                >
                  {p.link} ↗
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing dark band */}
      <section className="bg-navy text-white">
        <div className="container-x py-10 md:py-12 lg:py-14">
          <p className="text-xl md:text-2xl lg:text-3xl font-light leading-snug max-w-3xl">
            {isRu
              ? "Native Code — это среда, где несколько дней совместного отдыха дают больше времени на знакомство, чем обычное деловое мероприятие. Горы, общие ужины и деловая программа создают пространство, в котором разговор можно начать вечером и спокойно продолжить на следующий день."
              : "Native Code is an environment where several days of shared leisure give you more time to get to know people than an ordinary business event. The mountains, shared dinners and the business programme create a space where a conversation can start in the evening and carry on calmly the next day."}
          </p>

          <div className="mt-6 md:mt-8 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
            {values.map((v, i) => {
              const Icon = valueIcons[i];
              return (
                <div key={i}>
                  <Icon className="text-orange" size={28} strokeWidth={1.5} />
                  <p className="mt-3 text-sm text-white/85 leading-snug">{v}</p>
                </div>
              );
            })}
          </div>

          {/* Footer-style info row */}
          <div className="mt-8 md:mt-10 pt-6 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-6 items-center text-xs md:text-sm">
            <div className="leading-tight">
              <div className="font-extrabold tracking-tight text-white">NATIVE CODE</div>
              <div className="text-[10px] font-semibold tracking-[0.18em] text-orange mt-1">SKI FINALE 2027</div>
            </div>
            <div className="flex items-center gap-2 text-white/80">
              <MapPin size={14} className="text-orange shrink-0" />
              <div>
                <div>30 MARCH – 4 APRIL 2027</div>
                <div className="text-white/60">ZELL AM SEE – KAPRUN, AUSTRIA</div>
              </div>
            </div>
            <a href="mailto:info@nativecode.club" className="flex items-center gap-2 text-white/80 hover:text-orange transition">
              <Mail size={14} className="text-orange shrink-0" />
              info@nativecode.club
            </a>
            <div className="flex items-center justify-start md:justify-end gap-4 text-white/80">
              <a href="https://www.instagram.com/nativecode.club?igsh=MW80enplMTRveGhjcQ%3D%3D&utm_source=qr" target="_blank" rel="noreferrer noopener" aria-label="Instagram" className="hover:text-orange transition"><Instagram size={18} /></a>
              <a href="https://t.me/jenia_nativecode" target="_blank" rel="noreferrer noopener" aria-label="Telegram" className="hover:text-orange transition"><Send size={18} /></a>
              <a href="https://wa.me/421915442716" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="hover:text-orange transition"><MessageCircle size={18} /></a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

