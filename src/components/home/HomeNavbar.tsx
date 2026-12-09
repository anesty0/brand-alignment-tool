import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FaqList } from "@/components/site/FaqList";
import type { NavTarget, PageSections } from "@/lib/sections";

const navItems: { to: NavTarget; k: string }[] = [
  { to: "about", k: "home.nav.about" },
  { to: "participants", k: "nav.participants" },
  { to: "program", k: "nav.program" },
  { to: "hotels", k: "nav.hotels" },
  { to: "founders", k: "home.nav.project" },
  { to: "faq", k: "nav.faq" },
];

/**
 * Header of the spring 2027 landing pages (/spring-2027, /spring-2027-countdown and /meeting). The
 * rest of the site keeps the original header in `components/site/Navbar.tsx`. `ctaKey` relabels
 * the participation button (its target comes from `sections.options`).
 */
export function HomeNavbar({
  sections,
  ctaKey = "home.nav.cta",
}: {
  sections?: PageSections;
  ctaKey?: string;
}) {
  const [open, setOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(false);
  const { lang, setLang, t } = useI18n();

  const inPage = (to: NavTarget) => (sections?.[to] ? `#${sections[to]}` : null);
  const ctaHref = inPage("options") ?? "/#options";

  const linkClass =
    "text-[10.5px] xl:text-xs font-semibold tracking-[0.08em] xl:tracking-[0.12em] text-foreground/80 hover:text-orange transition-colors whitespace-nowrap";
  const mobileLinkClass =
    "py-3 text-left text-sm font-semibold tracking-wider text-foreground/85 border-b border-border";

  /**
   * One header link. In-page sections scroll in place. Elsewhere, "О создателях" opens the
   * full /about page, FAQ opens the questions in a dialog (so nobody is sent away to read
   * them), and the rest lead to the homepage section.
   */
  const renderItem = (item: { to: NavTarget; k: string }, className: string, onDone?: () => void) => {
    const label = t(item.k);
    const hash = inPage(item.to);
    if (hash) {
      return (
        <a key={item.to} href={hash} onClick={onDone} className={className}>
          {label}
        </a>
      );
    }
    if (item.to === "founders") {
      return (
        <Link key={item.to} to="/about" onClick={onDone} className={className}>
          {label}
        </Link>
      );
    }
    if (item.to === "faq") {
      return (
        <button
          key={item.to}
          type="button"
          onClick={() => {
            onDone?.();
            setFaqOpen(true);
          }}
          className={className}
        >
          {label}
        </button>
      );
    }
    return (
      <a key={item.to} href={`/#${item.to}`} onClick={onDone} className={className}>
        {label}
      </a>
    );
  };

  const brandMark = (
    <>
      <div className="font-extrabold tracking-tight text-base md:text-lg text-navy">NATIVE CODE</div>
      <div className="text-[7px] md:text-[8px] font-semibold tracking-[0.09em] text-orange">{t("brand.line2")}</div>
    </>
  );

  const LangSwitch = ({ className = "" }: { className?: string }) => (
    <div className={`inline-flex items-center text-[11px] font-semibold tracking-[0.14em] rounded-md border border-border overflow-hidden ${className}`}>
      <button
        onClick={() => setLang("ru")}
        className={`px-2.5 py-1.5 transition ${lang === "ru" ? "bg-navy text-white" : "text-foreground/70 hover:text-orange"}`}
        aria-pressed={lang === "ru"}
      >RU</button>
      <button
        onClick={() => setLang("en")}
        className={`px-2.5 py-1.5 transition ${lang === "en" ? "bg-navy text-white" : "text-foreground/70 hover:text-orange"}`}
        aria-pressed={lang === "en"}
      >EN</button>
    </div>
  );

  return (
    <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border/60">
      <div className="container-x flex items-center justify-between h-16 md:h-20 gap-3">
        {sections ? (
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="leading-tight shrink-0"
          >
            {brandMark}
          </a>
        ) : (
          <Link
            to="/"
            onClick={() => {
              if (typeof window !== "undefined" && window.location.pathname === "/") {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="leading-tight shrink-0"
          >
            {brandMark}
          </Link>
        )}
        <nav className="hidden lg:flex items-center gap-3 xl:gap-7 whitespace-nowrap">
          {navItems.map((item) => renderItem(item, linkClass))}
        </nav>
        <div className="flex items-center gap-2 lg:gap-2 xl:gap-3 shrink-0">
          <LangSwitch className="hidden sm:inline-flex shrink-0" />
          <a href={ctaHref} className="hidden md:inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground px-3 lg:px-3 xl:px-5 py-2.5 text-[10.5px] xl:text-[11px] font-semibold tracking-[0.08em] xl:tracking-[0.1em] hover:brightness-110 transition shadow-[var(--shadow-soft)] whitespace-nowrap shrink-0">
            {t(ctaKey)}
          </a>
          <button className="lg:hidden p-2 -mr-2 text-navy" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="container-x py-3 flex flex-col">
            {navItems.map((item) => renderItem(item, mobileLinkClass, () => setOpen(false)))}
            <div className="mt-3 flex items-center justify-between gap-3">
              <LangSwitch />
              <a href={ctaHref} onClick={() => setOpen(false)} className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground px-5 py-3 text-[11px] font-semibold tracking-[0.1em]">
                {t(ctaKey)}
              </a>
            </div>
          </div>
        </div>
      )}

      <Dialog open={faqOpen} onOpenChange={setFaqOpen}>
        <DialogContent className="max-w-2xl max-h-[90dvh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-navy text-xl md:text-2xl font-extrabold tracking-tight">{t("faq.title")}</DialogTitle>
          </DialogHeader>
          <FaqList />
        </DialogContent>
      </Dialog>
    </header>
  );
}
