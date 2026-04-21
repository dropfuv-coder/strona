const ITEMS = [
  "-20% TYLKO DZIŚ",
  "DARMOWA DOSTAWA",
  "KUP ZANIM SIĘ SKOŃCZY",
  "VIRAL NA TIKTOKU",
  "BESTSELLER 2026",
];

export const PromoMarquee = () => {
  const loop = [...ITEMS, ...ITEMS, ...ITEMS];
  return (
    <div
      data-testid="promo-marquee"
      className="bg-orange-500 text-stone-900 py-4 overflow-hidden border-y-2 border-stone-900"
    >
      <div className="marquee-track flex whitespace-nowrap items-center">
        {loop.map((it, i) => (
          <span
            key={i}
            className="font-heading font-black text-base sm:text-lg tracking-tight flex items-center gap-8 px-6"
          >
            {it}
            <span className="text-stone-900">★</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default PromoMarquee;
