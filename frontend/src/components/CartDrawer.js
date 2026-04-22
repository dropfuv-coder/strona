import { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { Minus, Plus, Trash2, Loader2, ShoppingBag } from "lucide-react";
import { apiClient } from "@/lib/api";
import { toast } from "sonner";
import { VARIANT_IMAGES, COLOR_META } from "@/lib/variants";

const formatPLN = (n) => new Intl.NumberFormat("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n) + " zł";

export const CartDrawer = ({ product }) => {
  const { quantity, open, setOpen, updateQuantity, removeItem, color } = useCart();
  const [loading, setLoading] = useState(false);

  const subtotal = quantity * (product?.price || 49.99);

  const checkout = async () => {
    if (quantity < 1) return;
    setLoading(true);
    try {
      const { data } = await apiClient.post("/checkout/session", {
        quantity,
        color,
        origin_url: window.location.origin,
      });
      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error("No URL");
      }
    } catch (e) {
      toast.error("Błąd płatności. Spróbuj ponownie.");
      setLoading(false);
    }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        className="w-full sm:max-w-md bg-white rounded-l-3xl p-0 flex flex-col"
        data-testid="cart-drawer"
      >
        <SheetHeader className="px-6 py-5 border-b border-stone-100">
          <SheetTitle className="font-heading text-2xl font-black flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-orange-600" /> Twój koszyk
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {quantity === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-20" data-testid="cart-empty">
              <div className="h-20 w-20 rounded-full bg-stone-50 flex items-center justify-center mb-5">
                <ShoppingBag className="h-9 w-9 text-stone-300" />
              </div>
              <p className="font-heading text-xl font-bold text-stone-900">Koszyk jest pusty</p>
              <p className="text-stone-500 text-sm mt-2">Dodaj produkt, aby kontynuować</p>
              <Button
                onClick={() => setOpen(false)}
                className="mt-6 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-bold"
              >
                Kontynuuj zakupy
              </Button>
            </div>
          ) : (
            <div className="space-y-4" data-testid="cart-items">
              <div className={`flex gap-4 p-4 rounded-2xl border-2 ${color === "blue" ? "bg-blue-50/40 border-blue-200" : "bg-orange-50/60 border-orange-200"}`}>
                <div className="relative shrink-0">
                  <img
                    src={VARIANT_IMAGES[color]?.[0] || VARIANT_IMAGES.orange[0]}
                    alt="Psia Piłka"
                    className="h-24 w-24 rounded-xl object-contain bg-white p-1 ring-1 ring-stone-100"
                  />
                  <span
                    className="absolute -bottom-1.5 -right-1.5 h-7 w-7 rounded-full ring-2 ring-white shadow-sm"
                    style={{ backgroundColor: COLOR_META[color]?.hex || "#F97316" }}
                    title={COLOR_META[color]?.label}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-heading font-extrabold text-stone-900 leading-tight">{product?.name || "Elektryczna piłka dla psa"}</div>
                  <div className="mt-1 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white ring-1 ring-stone-100">
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: COLOR_META[color]?.hex || "#F97316" }}
                    />
                    <span className="text-xs font-bold text-stone-700">{COLOR_META[color]?.label || "Pomarańczowy"}</span>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2 bg-white rounded-xl border border-stone-100 px-2 py-1">
                      <button
                        onClick={() => updateQuantity(quantity - 1)}
                        data-testid="cart-qty-decrement"
                        className="h-7 w-7 rounded-lg hover:bg-orange-50 hover:text-orange-600 flex items-center justify-center"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="font-bold text-sm w-5 text-center" data-testid="cart-qty-value">{quantity}</span>
                      <button
                        onClick={() => updateQuantity(quantity + 1)}
                        data-testid="cart-qty-increment"
                        className="h-7 w-7 rounded-lg hover:bg-orange-50 hover:text-orange-600 flex items-center justify-center"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <span className="font-heading font-extrabold text-stone-900">
                      {formatPLN(quantity * (product?.price || 49.99))}
                    </span>
                  </div>
                </div>
                <button
                  onClick={removeItem}
                  data-testid="cart-remove-item"
                  aria-label="Usuń"
                  className="h-9 w-9 rounded-xl hover:bg-red-50 hover:text-red-500 text-stone-400 flex items-center justify-center transition-colors shrink-0"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {quantity > 0 && (
          <div className="border-t border-stone-100 p-6 space-y-4 bg-white">
            <div className="flex items-center justify-between">
              <span className="text-stone-500 text-sm">Dostawa</span>
              <span className="font-semibold text-emerald-600 text-sm">Darmowa</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-heading font-bold text-lg text-stone-900">Razem</span>
              <span className="font-heading font-black text-2xl text-stone-900" data-testid="cart-subtotal">
                {formatPLN(subtotal)}
              </span>
            </div>
            <Button
              onClick={checkout}
              disabled={loading}
              data-testid="cart-drawer-checkout"
              className="w-full h-14 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-heading font-extrabold text-base shadow-lg shadow-orange-500/30 hover:scale-[1.01] transition-transform"
            >
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 mr-2 animate-spin" /> Przekierowuję...
                </>
              ) : (
                "Przejdź do płatności"
              )}
            </Button>
            <p className="text-center text-xs text-stone-400">
              Bezpieczna płatność obsługiwana przez Stripe
            </p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default CartDrawer;
