import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useI18n } from "@/lib/i18n";
import { faqs } from "@/content/faq";

/** The FAQ accordion, shared by the homepage FAQ section and the header's FAQ dialog. */
export function FaqList({ large = false }: { large?: boolean }) {
  const { lang } = useI18n();
  return (
    <Accordion type="single" collapsible className="w-full">
      {faqs.map((f, i) => (
        <AccordionItem key={i} value={`item-${i}`}>
          <AccordionTrigger
            className={`text-left text-navy ${large ? "py-5 text-base md:text-lg font-semibold" : "text-sm md:text-base"}`}
          >
            {lang === "ru" ? f.qRu : f.qEn}
          </AccordionTrigger>
          <AccordionContent
            className={`text-muted-foreground whitespace-pre-line leading-relaxed ${large ? "pb-6 text-sm md:text-base max-w-3xl" : "text-sm"}`}
          >
            {lang === "ru" ? f.aRu : f.aEn}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
