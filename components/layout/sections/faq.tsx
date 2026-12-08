"use client";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useApp } from "@/lib/app-context";
import { UI_COPY } from "@/lib/proschool-data";

export const FAQSection = () => {
  const { lang } = useApp();
  const copy = UI_COPY[lang];

  return (
    <section id="savollar" className="py-10 sm:py-16 lg:py-20 bg-secondary/35 border-t">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-5 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold">{copy.faqHeading}</h2>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-2.5 sm:space-y-3">
          {copy.faqs.map((item, idx) => (
            <AccordionItem key={idx} value={`faq-${idx}`} className="border rounded-xl px-4 sm:px-5 bg-background">
              <AccordionTrigger className="text-left text-sm sm:text-base font-semibold hover:no-underline py-3.5 sm:py-4">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-xs sm:text-sm text-muted-foreground leading-relaxed pb-3.5 sm:pb-4">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};