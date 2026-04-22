const CLIPS = [
  {
    img: "https://customer-assets.emergentagent.com/job_smart-pet-play/artifacts/fg2llgeq_obraz_2026-04-21_204725396.png",
    caption: "Zabawa z pupilami",
  },
  {
    img: "https://customer-assets.emergentagent.com/job_smart-pet-play/artifacts/4g5vot1r_obraz_2026-04-21_204943977.png",
    caption: "Wariant niebieski",
  },
  {
    img: "https://customer-assets.emergentagent.com/job_smart-pet-play/artifacts/e6kt1a17_image.png",
    caption: "Nieprzewidywalny ruch",
  },
  {
    img: "https://customer-assets.emergentagent.com/job_smart-pet-play/artifacts/w75i0irq_image.png",
    caption: "Ładowanie USB",
  },
];

export const GallerySection = () => {
  return (
    <section className="py-20 sm:py-24 bg-white" data-testid="gallery-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-orange-600">
              Galeria
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-stone-900 mt-3">
              Psia Piłka w akcji
            </h2>
          </div>
          <p className="text-stone-500 max-w-md">
            Zobacz jak psy naszych klientów biegają za interaktywną piłką w domowym zaciszu.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {CLIPS.map((c, i) => (
            <div
              key={i}
              data-testid={`gallery-clip-${i}`}
              className={`relative overflow-hidden rounded-3xl bg-stone-100 group ${
                i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"
              }`}
            >
              <img
                src={c.img}
                alt={c.caption}
                className="w-full h-full object-contain p-4 sm:p-6 transition-transform duration-[4000ms] ease-out group-hover:scale-110"
                style={{ animation: `kb-${i % 3} 14s ease-in-out infinite alternate` }}
              />
              <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-white/85 backdrop-blur text-stone-900 text-xs font-bold">
                {c.caption}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes kb-0 { from { transform: scale(1) translate(0,0); } to { transform: scale(1.08) translate(-1%, 1%); } }
        @keyframes kb-1 { from { transform: scale(1.04) translate(1%, -1%); } to { transform: scale(1) translate(0,0); } }
        @keyframes kb-2 { from { transform: scale(1) translate(-1%, -1%); } to { transform: scale(1.06) translate(1%, 1%); } }
      `}</style>
    </section>
  );
};

export default GallerySection;
