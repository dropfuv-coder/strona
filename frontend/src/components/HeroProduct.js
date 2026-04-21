import { useState } from "react";
import { Star, Minus, Plus, ShoppingBag, Zap, Truck, BatteryFull, Target, Flame, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";
import Marquee from "@/components/Marquee";
import { VARIANT_IMAGES, COLOR_META } from "@/lib/variants";

const GALLERY = null; // replaced by VARIANT_IMAGES per color

const BENEFIT_ICONS = [Zap, Target, BatteryFull, Truck];

const formatPLN = (n) => new Intl.NumberFormat("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n) + " zł";

export const HeroProduct = ({ product }) => {
  const { addToCart, color, setColor } = useCart();
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);

  const gallery = VARIANT_IMAGES[color] || VARIANT_IMAGES.orange;

  const handleAdd = () => {
    addToCart(qty, color);
    toast.success("Dodano do koszyka!", {
      description: `${product.name} (${COLOR_META[color].label}) × ${qty}`,
    });
  };

  const handleColor = (c) => {
    setColor(c);
    setActiveImg(0);
  };

  const discount = Math.round(((product.old_price - product.price) / product.old_price) * 100);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-start">
        {/* LEFT: Gallery */}
        <div className="lg:sticky lg:top-24">
          <div className="relative rounded-3xl overflow-hidden bg-stone-50 aspect-square shadow-md shadow-stone-200/60 fade-up">
            <img
              src={gallery[activeImg]}
              alt={`Psia Piłka – wariant ${COLOR_META[color].label}`}
              className="w-full h-full object-contain p-6 sm:p-10"
              data-testid="hero-main-image"
            />
            <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
              <span className="px-3 py-1.5 rounded-full bg-stone-900 text-white text-xs font-extrabold tracking-wider shadow-lg flex items-center gap-1.5">
                <Flame className="h-3 w-3 text-orange-400" />
                VIRAL NA TIKTOKU
              </span>
              <span className="px-3 py-1.5 rounded-full bg-orange-500 text-white text-xs font-extrabold tracking-wider shadow-md">
                -{discount}%
              </span>
              <span className="px-3 py-1.5 rounded-full bg-white/90 backdrop-blur text-stone-900 text-xs font-extrabold tracking-wider">
                OSTATNIE SZTUKI
              </span>
            </div>
          </div>

          {/* Thumbnails */}
          <div className="grid grid-cols-4 gap-3 mt-4">
            {gallery.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                data-testid={`gallery-thumb-${i}`}
                className={`rounded-2xl overflow-hidden aspect-square bg-stone-50 transition-all ${
                  activeImg === i ? "ring-2 ring-orange-600 ring-offset-2" : "hover:ring-2 hover:ring-stone-200"
                }`}
              >
                <img src={img} alt={`Podgląd ${i + 1}`} className="w-full h-full object-contain p-2" />
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT: Product info */}
        <div className="fade-up">
          {/* Rating */}
          <div className="flex items-center gap-3 mb-4">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="h-5 w-5 text-orange-500 fill-orange-500" />
              ))}
            </div>
            <span className="text-stone-900 font-bold" data-testid="product-rating">
              {product.rating} / 5
            </span>
            <span className="text-stone-400 text-sm">({product.reviews_count} opinii)</span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-stone-900" data-testid="product-title">
            {product.name}
          </h1>
          <p className="mt-4 text-lg text-stone-600 leading-relaxed max-w-xl">
            Elektryczna, samojeżdżąca piłka, która zmieni nudne popołudnia Twojego psa w godziny aktywnej zabawy.
          </p>

          {/* Price */}
          <div className="flex items-end gap-4 mt-6 flex-wrap">
            <span className="font-heading text-5xl sm:text-6xl font-black text-stone-900" data-testid="product-price">
              {formatPLN(product.price)}
            </span>
            <span className="text-xl text-stone-400 line-through mb-2">{formatPLN(product.old_price)}</span>
            <span className="mb-2 px-2.5 py-1 rounded-lg bg-orange-500 text-white text-xs font-black tracking-wide">
              OSZCZĘDZASZ -{discount}%
            </span>
          </div>

          {/* Benefits list */}
          <ul className="mt-8 space-y-3">
            {product.benefits.map((b, i) => {
              const Icon = BENEFIT_ICONS[i] || Check;
              return (
                <li key={i} className="flex items-center gap-3">
                  <span className="h-9 w-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                    <Icon className="h-5 w-5" strokeWidth={2.5} />
                  </span>
                  <span className="text-stone-700 font-medium">{b}</span>
                </li>
              );
            })}
          </ul>

          {/* Color variant selector */}
          <div className="mt-8" data-testid="color-selector">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-stone-500">
                Kolor
              </span>
              <span className="font-heading font-bold text-stone-900 text-sm">
                {COLOR_META[color].label}
              </span>
            </div>
            <div className="flex gap-3">
              {Object.keys(COLOR_META).map((c) => {
                const meta = COLOR_META[c];
                const active = c === color;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => handleColor(c)}
                    data-testid={`color-swatch-${c}`}
                    aria-label={`Wybierz kolor ${meta.label}`}
                    className={`group relative h-14 w-14 rounded-2xl transition-all ${
                      active ? `ring-2 ${meta.ring} ring-offset-2 scale-105` : "ring-1 ring-stone-200 hover:ring-stone-400"
                    }`}
                    style={{ backgroundColor: meta.hex }}
                  >
                    {active && (
                      <span className="absolute inset-0 flex items-center justify-center">
                        <Check className="h-6 w-6 text-white drop-shadow" strokeWidth={3} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <Marquee />

          {/* Quantity + Add to Cart */}
          <div className="flex flex-col sm:flex-row gap-4 items-stretch">
            <div className="flex items-center justify-between gap-4 border-2 border-stone-100 rounded-2xl px-3 py-2 bg-stone-50 w-full sm:w-36">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                data-testid="quantity-decrement"
                className="h-10 w-10 rounded-xl bg-white hover:bg-orange-50 hover:text-orange-600 flex items-center justify-center transition-colors"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="font-heading font-bold text-xl text-stone-900 tabular-nums" data-testid="quantity-value">
                {qty}
              </span>
              <button
                onClick={() => setQty((q) => Math.min(10, q + 1))}
                data-testid="quantity-increment"
                className="h-10 w-10 rounded-xl bg-white hover:bg-orange-50 hover:text-orange-600 flex items-center justify-center transition-colors"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <Button
              onClick={handleAdd}
              data-testid="hero-add-to-cart-button"
              className="flex-1 h-16 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-heading font-extrabold text-lg shadow-lg shadow-orange-500/30 hover:scale-[1.01] transition-all"
            >
              <ShoppingBag className="h-5 w-5 mr-2" />
              Dodaj do koszyka
            </Button>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3 mt-8 pt-8 border-t border-stone-100">
            <TrustBadge icon={Truck} label="Darmowa dostawa" />
            <TrustBadge icon={BatteryFull} label="Długa bateria" />
            <TrustBadge icon={Zap} label="Wytrzymała" />
          </div>
        </div>
      </div>
    </section>
  );
};

const TrustBadge = ({ icon: Icon, label }) => (
  <div className="flex flex-col items-center text-center gap-2">
    <span className="h-10 w-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
      <Icon className="h-5 w-5" strokeWidth={2.5} />
    </span>
    <span className="text-xs sm:text-sm font-semibold text-stone-700">{label}</span>
  </div>
);

export default HeroProduct;
