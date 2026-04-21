const IMAGES = [
  "https://images.pexels.com/photos/35382669/pexels-photo-35382669.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  "https://images.unsplash.com/photo-1768058430062-9e8309e7e665?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwzfHxkb2clMjB0b3klMjBiYWxsfGVufDB8fHx8MTc3NjcwOTEwNXww&ixlib=rb-4.1.0&q=85",
  "https://images.unsplash.com/photo-1766001868513-bdacfd5e6826?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHw0fHxkb2clMjB0b3klMjBiYWxsfGVufDB8fHx8MTc3NjcwOTEwNXww&ixlib=rb-4.1.0&q=85",
  "https://images.unsplash.com/photo-1775036471945-2893a7236204?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwyfHxkb2clMjB0b3klMjBiYWxsfGVufDB8fHx8MTc3NjcwOTEwNXww&ixlib=rb-4.1.0&q=85",
];

export const GallerySection = () => {
  return (
    <section className="py-20 sm:py-24 bg-white" data-testid="gallery-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-orange-500">
              Galeria
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-stone-900 mt-3">
              Piłka w akcji
            </h2>
          </div>
          <p className="text-stone-500 max-w-md">
            Zobacz jak psy naszych klientów bawią się Psią Piłką w domu i na dworze.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {IMAGES.map((img, i) => (
            <div
              key={i}
              data-testid={`gallery-image-${i}`}
              className={`relative overflow-hidden rounded-3xl bg-stone-100 group ${
                i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"
              }`}
            >
              <img
                src={img}
                alt={`Psia Piłka ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
