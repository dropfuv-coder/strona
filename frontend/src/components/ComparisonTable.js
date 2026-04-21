import { Check, X } from "lucide-react";

const ROWS = [
  { feature: "Automatyczny ruch 360°", us: true, them: false },
  { feature: "Światło LED", us: true, them: false },
  { feature: "Cichy silnik (<40dB)", us: true, them: false },
  { feature: "Ładowanie USB-C", us: true, them: false },
  { feature: "Wytrzymały plastik", us: true, them: true },
  { feature: "Odporność na wodę IPX4", us: true, them: false },
  { feature: "Czas pracy 4h+", us: true, them: false },
];

export const ComparisonTable = () => {
  return (
    <section className="py-20 sm:py-24 bg-stone-50" data-testid="comparison-section">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-extrabold tracking-[0.25em] uppercase text-orange-600">
            Porównanie
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-stone-900 mt-3">
            Dlaczego Psia Piłka?
          </h2>
          <p className="text-stone-500 mt-3">
            Nie wszystkie interaktywne piłki są takie same. Zobacz sam.
          </p>
        </div>

        <div className="rounded-3xl overflow-hidden border border-stone-200 shadow-lg bg-white">
          <div className="grid grid-cols-3 bg-stone-900 text-white">
            <div className="p-5 sm:p-6 font-heading font-bold text-sm sm:text-base">
              Funkcja
            </div>
            <div className="p-5 sm:p-6 text-center font-heading font-black text-orange-400 text-base sm:text-lg">
              Psia Piłka
            </div>
            <div className="p-5 sm:p-6 text-center font-heading font-medium text-stone-400 text-sm sm:text-base">
              Inne piłki
            </div>
          </div>

          {ROWS.map((r, i) => (
            <div
              key={i}
              data-testid={`comparison-row-${i}`}
              className={`grid grid-cols-3 items-center ${
                i % 2 === 0 ? "bg-white" : "bg-orange-50/40"
              } border-t border-stone-100`}
            >
              <div className="p-4 sm:p-5 font-semibold text-stone-800 text-sm sm:text-base">
                {r.feature}
              </div>
              <div className="p-4 sm:p-5 flex justify-center">
                {r.us ? (
                  <span className="h-8 w-8 rounded-full bg-orange-500 flex items-center justify-center shadow-md shadow-orange-500/30">
                    <Check className="h-5 w-5 text-white" strokeWidth={3} />
                  </span>
                ) : (
                  <span className="h-8 w-8 rounded-full bg-stone-100 flex items-center justify-center">
                    <X className="h-5 w-5 text-stone-400" />
                  </span>
                )}
              </div>
              <div className="p-4 sm:p-5 flex justify-center">
                {r.them ? (
                  <Check className="h-5 w-5 text-stone-400" />
                ) : (
                  <X className="h-5 w-5 text-stone-300" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ComparisonTable;
