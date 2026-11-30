import type { ReactNode } from "react";
import { Bed, Wine, Mountain, PenLine, Users } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const items = [
  { icon: Bed, k: "inc.1" },
  { icon: Wine, k: "inc.2" },
  { icon: Mountain, k: "inc.3" },
  { icon: PenLine, k: "inc.4" },
  { icon: Users, k: "inc.5" },
];

/** `children` (optional) is shown under the note, e.g. the homepage's call to action. */
export function Included({ children }: { children?: ReactNode }) {
  const { t } = useI18n();
  return (
    <section className="py-6 md:py-10 lg:py-7 xl:py-8">
      <div className="container-x">
        <h3 className="text-center text-xl md:text-2xl font-extrabold tracking-tight text-navy">{t("inc.title")}</h3>
        <div className="mt-7 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-5 gap-y-6">
          {items.map((it) => (
            <div key={it.k} className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2.5">
                <it.icon className="text-info shrink-0" size={28} strokeWidth={1.5} />
                <h4 className="text-sm font-bold text-navy">{t(`${it.k}.t`)}</h4>
              </div>
              <p className="mt-1.5 text-xs md:text-sm text-muted-foreground leading-relaxed">{t(`${it.k}.b`)}</p>
            </div>
          ))}
        </div>
        <p className="mt-7 text-center text-sm text-info">{t("inc.note")}</p>
        {children && <div className="mt-7 flex justify-center">{children}</div>}
      </div>
    </section>
  );
}
