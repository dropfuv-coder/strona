import { ShoppingBag, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";
import { apiClient } from "@/lib/api";
import { toast } from "sonner";

const formatPLN = (n) =>
  new Intl.NumberFormat("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n) + " zł";

export const StickyMobileCart = ({ product }) => {
  const { addToCart, color } = useCart();
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 700);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const buyNow = async () => {
    setLoading(true);
    try {
      const { data } = await apiClient.post("/checkout/session", {
        quantity: 1,
        color,
        origin_url: window.location.origin,
      });
      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error("No URL");
      }
    } catch (e) {
      toast.error("Nie udało się uruchomić płatności");
      setLoading(false);
    }
  };

  if (!visible) return null;

  return (
    <div
      data-testid="sticky-mobile-cart"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t-2 border-orange-100 shadow-[0_-8px_30px_-10px_rgba(0,0,0,0.15)] p-3 flex items-center gap-3 animate-in slide-in-from-bottom-5 duration-300"
    >
      <div className="flex flex-col shrink-0">
        <span className="text-xs text-stone-400 line-through leading-none">
          {formatPLN(product?.old_price || 62.49)}
        </span>
        <span className="font-heading font-black text-xl text-stone-900 leading-tight">
          {formatPLN(product?.price || 49.99)}
        </span>
      </div>
      <button
        onClick={buyNow}
        disabled={loading}
        data-testid="sticky-buy-button"
        className="flex-1 h-12 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-heading font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-500/30"
      >
        {loading ? (
          <Loader2 className="h-5 w-5 animate-spin" />
        ) : (
          <>
            <ShoppingBag className="h-4 w-4" />
            Kup teraz — oszczędź 20%
          </>
        )}
      </button>
    </div>
  );
};

export default StickyMobileCart;
