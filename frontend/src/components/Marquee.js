const ITEMS = [
  "Więcej ruchu dla psa",
  "Koniec nudy",
  "Inteligentna zabawka",
  "Trwały materiał",
  "Bezpieczna i trwała",
  "Ładowanie USB",
];

export const Marquee = () => {
  const loop = [...ITEMS, ...ITEMS];
  return (
    <div className="my-8 bg-orange-50 rounded-2xl py-3 overflow-hidden" data-testid="marquee">
      <div className="marquee-track flex whitespace-nowrap gap-10">
        {loop.map((it, i) => (
          <span key={i} className="text-orange-700 font-bold text-sm tracking-wide flex items-center gap-10">
            {it}
            <span className="text-orange-500">•</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
