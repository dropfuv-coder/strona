import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export const Navbar = () => {
  const { quantity, setOpen } = useCart();
  return (
    <header
      className="sticky top-0 z-50 bg-white/85 backdrop-blur-xl border-b border-stone-100"
      data-testid="navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 grid grid-cols-3 items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-2xl bg-orange-600 flex items-center justify-center shadow-md shadow-orange-600/20">
            <DogBallIcon className="h-6 w-6 text-white" />
          </div>
          <span className="hidden sm:inline font-heading font-extrabold text-stone-900 text-lg">
            Psia<span className="text-orange-600">Piłka</span>
          </span>
        </div>

        {/* Center brand */}
        <div className="text-center">
          <span className="font-heading text-xl sm:text-2xl font-black tracking-tight text-stone-900">
            Psia Piłka
          </span>
        </div>

        {/* Cart */}
        <div className="flex justify-end">
          <button
            onClick={() => setOpen(true)}
            data-testid="navbar-cart-button"
            aria-label="Otwórz koszyk"
            className="relative group h-11 w-11 rounded-2xl bg-stone-50 hover:bg-orange-50 border border-stone-100 flex items-center justify-center transition-colors"
          >
            <ShoppingBag className="h-5 w-5 text-stone-700 group-hover:text-orange-600 transition-colors" />
            {quantity > 0 && (
              <span
                data-testid="navbar-cart-count"
                className="absolute -top-1 -right-1 h-5 min-w-5 px-1 rounded-full bg-orange-500 text-white text-xs font-bold flex items-center justify-center shadow-md shadow-orange-500/30"
              >
                {quantity}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

const DogBallIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 6c0-1.5-1-3-2-3S4 4.5 4 6c0 1.2.8 2 2 2" />
    <path d="M16 6c0-1.5 1-3 2-3s2 1.5 2 3c0 1.2-.8 2-2 2" />
    <path d="M6 8c-1 2-1 4-1 6 0 3 2 6 7 6s7-3 7-6c0-2 0-4-1-6" />
    <circle cx="9.5" cy="12" r="0.8" fill="currentColor" />
    <circle cx="14.5" cy="12" r="0.8" fill="currentColor" />
    <path d="M10.5 15.5c.5.5 1 .7 1.5.7s1-.2 1.5-.7" />
  </svg>
);

export default Navbar;
