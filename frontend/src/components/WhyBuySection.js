import { Activity, Smile, Brain, ShieldCheck } from "lucide-react";

const FEATURES = [
  { icon: Activity, title: "Więcej ruchu dla psa", desc: "Automatyczny ruch piłki zachęca psa do aktywności nawet gdy Ciebie nie ma w domu." },
  { icon: Smile, title: "Koniec nudy", desc: "Nieprzewidywalne tory jazdy sprawiają, że zabawa nigdy się nie kończy." },
  { icon: Brain, title: "Inteligentna zabawka", desc: "Wbudowane sensory reagują na dotyk – pobudzają zmysły pupila." },
  { icon: ShieldCheck, title: "Trwały materiał", desc: "Odporna na ugryzienia obudowa – wytrzyma nawet najbardziej aktywne psy." },
];

export const WhyBuySection = () => {
  return (
    <section className="py-20 sm:py-24 bg-stone-50" data-testid="why-buy-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-orange-500">
            Dlaczego warto
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-stone-900 mt-3">
            Zabawa, która rozumie Twojego psa
          </h2>
          <p className="text-stone-600 mt-4">
            Projekt stworzony z myślą o zdrowiu, aktywności i radości Twojego czworonoga.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={i}
                data-testid={`feature-card-${i}`}
                className="p-8 rounded-3xl bg-white border border-stone-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-start"
              >
                <span className="h-14 w-14 rounded-2xl bg-orange-600 text-white flex items-center justify-center shadow-lg shadow-orange-600/20">
                  <Icon className="h-7 w-7" strokeWidth={2.3} />
                </span>
                <h3 className="font-heading text-xl font-extrabold text-stone-900 mt-6">
                  {f.title}
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed mt-2">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyBuySection;
