import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

const FAQS = [
  {
    q: "Czy piłka jest odpowiednia dla dużych psów?",
    a: "Piłka została zaprojektowana głównie dla małych i średnich psów. Dla dużych psów może być używana, ale zalecany jest nadzór podczas zabawy, ponieważ mają silniejsze szczęki.",
  },
  {
    q: "Co jeśli mój pies ją zniszczy?",
    a: "Piłka wykonana jest z wytrzymałego, bezpiecznego materiału zaprojektowanego do codziennego użytku. Mimo to, jak każda interaktywna zabawka, nie jest przeznaczona dla psów agresywnie gryzących.",
  },
  {
    q: "Czy działa na zewnątrz?",
    a: "Tak, możesz używać jej zarówno w domu jak i na zewnątrz. Najlepiej sprawdza się na gładkich powierzchniach, ale działa także na tarasach i patio.",
  },
  {
    q: "Czy jest głośna podczas pracy?",
    a: "Piłka zaprojektowana jest tak, by była dyskretna. Dźwięk jest delikatny i nieuciążliwy – nie stresuje psa ani domowników.",
  },
  {
    q: "Czy pies się nie znudzi piłką?",
    a: 'To nie jest zwykła piłka: porusza się, wibruje i zmienia kierunek nieprzewidywalnie, co aktywuje naturalny instynkt łowiecki psa. Pies zawsze widzi ją jako „coś żywego", co utrzymuje jego zainteresowanie znacznie dłużej.',
  },
  {
    q: "Czy pomaga zredukować nudę i niepokój?",
    a: 'Tak, to jedna z jej największych zalet. Utrzymuje psa aktywnego mentalnie i fizycznie, co pomaga zredukować destrukcyjne zachowania (gryzienie mebli, nadmierne szczekanie, niepokój podczas pobytu w domu samemu).',
  },
  {
    q: "Czy obsługa jest prosta?",
    a: 'Super prosta: wystarczy włączyć i już. Bez aplikacji, bez skomplikowanych ustawień. Twój pies może zacząć bawić się w kilka sekund.',
  },
];

export const FAQSection = () => {
  return (
    <section className="py-20 sm:py-24 bg-white" data-testid="faq-section">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-extrabold tracking-[0.25em] uppercase text-orange-600">
            FAQ
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-stone-900 mt-3">
            Najczęstsze pytania
          </h2>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {FAQS.map((f, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              data-testid={`faq-item-${i}`}
              className="border-0 bg-stone-50 hover:bg-orange-50/50 transition-colors rounded-2xl overflow-hidden"
            >
              <AccordionTrigger className="px-5 sm:px-6 py-5 font-heading font-bold text-base sm:text-lg text-stone-900 hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="px-5 sm:px-6 pb-5 text-stone-600 leading-relaxed text-[15px]">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
