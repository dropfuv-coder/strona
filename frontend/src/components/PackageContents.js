import { Package, Cable, FileText } from "lucide-react";

const ITEMS = [
  { icon: Package, title: "1× Psia Piłka", desc: "Interaktywna piłka z auto-ruchem" },
  { icon: Cable, title: "1× Kabel USB-C", desc: "Szybkie ładowanie w 60 minut" },
  { icon: FileText, title: "1× Instrukcja", desc: "Jak zacząć w 30 sekund" },
];

export const PackageContents = () => {
  return (
    <section className="py-16 sm:py-20 bg-white" data-testid="package-contents-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-extrabold tracking-[0.25em] uppercase text-orange-600">
            W zestawie
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-stone-900 mt-3">
            Co znajdziesz w paczce
          </h2>
          <p className="text-stone-500 mt-3 max-w-lg mx-auto">
            Wszystko co potrzebne, by Twój pies zaczął bawić się jeszcze dziś.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {ITEMS.map((it, i) => {
            const Icon = it.icon;
            return (
              <div
                key={i}
                data-testid={`package-item-${i}`}
                className="relative p-8 rounded-3xl bg-gradient-to-br from-orange-50 to-white border-2 border-orange-100 flex flex-col items-center text-center hover:border-orange-300 transition-colors"
              >
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 h-8 w-8 rounded-full bg-stone-900 text-white font-heading font-black text-sm flex items-center justify-center">
                  {i + 1}
                </span>
                <span className="h-16 w-16 rounded-2xl bg-white border border-orange-100 flex items-center justify-center text-orange-600 shadow-sm mt-2">
                  <Icon className="h-8 w-8" strokeWidth={2.3} />
                </span>
                <h3 className="font-heading text-xl font-extrabold text-stone-900 mt-5">
                  {it.title}
                </h3>
                <p className="text-stone-500 text-sm mt-2">{it.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PackageContents;
