import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { LOGO_URL } from "@/lib/brand";

export const Navbar = () => {
  const { totalQuantity, setOpen } = useCart();
  return (
    <header
      className="sticky top-0 z-50 bg-white/85 backdrop-blur-xl border-b border-stone-100"
      data-testid="navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 grid grid-cols-3 items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img
            src={LOGO_URL}
            alt="Psia Piłka logo"
            className="h-11 w-11 sm:h-12 sm:w-12 object-contain"
            data-testid="navbar-logo"
          />
          <span className="hidden sm:inline font-heading font-extrabold text-stone-900 text-lg">
            Psia<span className="text-orange-600">Piłka</span>
          </span>
        </div>

        {/* Center brand */}
        <div className="text-center">
          <span className="font-heading text-lg sm:text-2xl font-black tracking-tight text-stone-900">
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
            {totalQuantity > 0 && (
              <span
                data-testid="navbar-cart-count"
                className="absolute -top-1 -right-1 h-5 min-w-5 px-1 rounded-full bg-orange-500 text-white text-xs font-bold flex items-center justify-center shadow-md shadow-orange-500/30"
              >
                {totalQuantity}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
