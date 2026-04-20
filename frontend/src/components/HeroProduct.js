import { useState } from "react";
import { Star, Minus, Plus, ShoppingBag, ShieldCheck, Truck, RotateCcw, Zap, Usb, Heart, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";
import Marquee from "@/components/Marquee";

const GALLERY = [
  "https://images.pexels.com/photos/35382669/pexels-photo-35382669.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  "https://images.unsplash.com/photo-1768058430062-9e8309e7e665?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwzfHxkb2clMjB0b3klMjBiYWxsfGVufDB8fHx8MTc3NjcwOTEwNXww&ixlib=rb-4.1.0&q=85",
  "https://images.unsplash.com/photo-1766001868513-bdacfd5e6826?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHw0fHxkb2clMjB0b3klMjBiYWxsfGVufDB8fHx8MTc3NjcwOTEwNXww&ixlib=rb-4.1.0&q=85",
  "https://images.unsplash.com/photo-1775036471945-2893a7236204?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwyfHxkb2clMjB0b3klMjBiYWxsfGVufDB8fHx8MTc3NjcwOTEwNXww&ixlib=rb-4.1.0&q=85",
];

const BENEFIT_ICONS = [Zap, Heart, ShieldCheck, Usb];

const formatPLN = (n) => new Intl.NumberFormat("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n) + " zł";

export const HeroProduct = ({ product }) => {
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart(qty);
    toast.success("Dodano do koszyka!", { description: `${product.name} × ${qty}` });
  };

  const discount = Math.round(((product.old_price - product.price) / product.old_price) * 100);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-start">
        {/* LEFT: Gallery */}
        <div className="lg:sticky lg:top-24">
          <div className="relative rounded-3xl overflow-hidden bg-slate-50 aspect-square shadow-md shadow-slate-200/60 fade-up">
            <img
              src={GALLERY[activeImg]}
              alt="Psia Piłka – elektryczna piłka dla psa"
              className="w-full h-full object-cover"
              data-testid="hero-main-image"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="px-3 py-1 rounded-full bg-orange-500 text-white text-xs font-extrabold tracking-wide shadow-md shadow-orange-500/30">
                -{discount}%
              </span>
              <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur text-blue-600 text-xs font-extrabold">
                BESTSELLER
              </span>
            </div>
          </div>

          {/* Thumbnails */}
          <div className="grid grid-cols-4 gap-3 mt-4">
            {GALLERY.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                data-testid={`gallery-thumb-${i}`}
                className={`rounded-2xl overflow-hidden aspect-square bg-slate-50 transition-all ${
                  activeImg === i ? "ring-2 ring-blue-600 ring-offset-2" : "hover:ring-2 hover:ring-slate-200"
                }`}
              >
                <img src={img} alt={`Podgląd ${i + 1}`} className="w-full h-full object-cover" />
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
            <span className="text-slate-900 font-bold" data-testid="product-rating">
              {product.rating} / 5
            </span>
            <span className="text-slate-400 text-sm">({product.reviews_count} opinii)</span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900" data-testid="product-title">
            {product.name}
          </h1>
          <p className="mt-4 text-lg text-slate-600 leading-relaxed max-w-xl">
            Elektryczna, samojeżdżąca piłka, która zmieni nudne popołudnia Twojego psa w godziny aktywnej zabawy.
          </p>

          {/* Price */}
          <div className="flex items-end gap-4 mt-6">
            <span className="font-heading text-5xl font-black text-slate-900" data-testid="product-price">
              {formatPLN(product.price)}
            </span>
            <span className="text-xl text-slate-400 line-through mb-1">{formatPLN(product.old_price)}</span>
          </div>

          {/* Benefits list */}
          <ul className="mt-8 space-y-3">
            {product.benefits.map((b, i) => {
              const Icon = BENEFIT_ICONS[i] || Check;
              return (
                <li key={i} className="flex items-center gap-3">
                  <span className="h-9 w-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <Icon className="h-5 w-5" strokeWidth={2.5} />
                  </span>
                  <span className="text-slate-700 font-medium">{b}</span>
                </li>
              );
            })}
          </ul>

          <Marquee />

          {/* Quantity + Add to Cart */}
          <div className="flex flex-col sm:flex-row gap-4 items-stretch">
            <div className="flex items-center justify-between gap-4 border-2 border-slate-100 rounded-2xl px-3 py-2 bg-slate-50 w-full sm:w-36">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                data-testid="quantity-decrement"
                className="h-10 w-10 rounded-xl bg-white hover:bg-blue-50 hover:text-blue-600 flex items-center justify-center transition-colors"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="font-heading font-bold text-xl text-slate-900 tabular-nums" data-testid="quantity-value">
                {qty}
              </span>
              <button
                onClick={() => setQty((q) => Math.min(10, q + 1))}
                data-testid="quantity-increment"
                className="h-10 w-10 rounded-xl bg-white hover:bg-blue-50 hover:text-blue-600 flex items-center justify-center transition-colors"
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
          <div className="grid grid-cols-3 gap-3 mt-8 pt-8 border-t border-slate-100">
            <TrustBadge icon={ShieldCheck} label="Bezpieczna płatność" />
            <TrustBadge icon={Truck} label="Szybka dostawa" />
            <TrustBadge icon={RotateCcw} label="Łatwy zwrot" />
          </div>
        </div>
      </div>
    </section>
  );
};

const TrustBadge = ({ icon: Icon, label }) => (
  <div className="flex flex-col items-center text-center gap-2">
    <span className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
      <Icon className="h-5 w-5" strokeWidth={2.5} />
    </span>
    <span className="text-xs sm:text-sm font-semibold text-slate-700">{label}</span>
  </div>
);

export default HeroProduct;
