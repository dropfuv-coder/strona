import { GALLERY_ALL } from "@/lib/variants";

const IMAGES = GALLERY_ALL;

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
            Dostępna w dwóch wariantach kolorystycznych — pomarańczowym i niebieskim. Wybierz swój!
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
                className="w-full h-full object-contain p-4 sm:p-6 transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
