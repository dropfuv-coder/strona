import { useState } from "react";
import { Button } from "@/components/ui/button";
import { apiClient } from "@/lib/api";
import { ArrowRight, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/context/CartContext";

export const FinalCTA = ({ product }) => {
  const [loading, setLoading] = useState(false);
  const { color } = useCart();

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

  return (
    <section className="py-20 sm:py-28 bg-white" data-testid="final-cta-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-orange-600 p-10 sm:p-16 text-center shadow-2xl shadow-orange-600/20">
          {/* Decorative shapes */}
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-orange-500 opacity-50" />
          <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-orange-500/30" />
          <div className="relative">
            <span className="text-xs font-extrabold tracking-[0.3em] uppercase text-orange-200">
              -20% do końca miesiąca
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black text-white mt-4 max-w-3xl mx-auto leading-tight">
              Spraw swojemu psu radość już dziś
            </h2>
            <p className="text-orange-100 text-lg mt-5 max-w-xl mx-auto">
              Dołącz do {(product?.reviews_count || 132847).toLocaleString("pl-PL")}+ zadowolonych właścicieli. Darmowa dostawa już dziś.
            </p>
            <Button
              onClick={buyNow}
              disabled={loading}
              data-testid="final-cta-buy-button"
              className="mt-10 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-heading font-extrabold text-lg px-10 py-7 shadow-xl shadow-orange-500/40 hover:scale-[1.02] transition-transform"
            >
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 mr-2 animate-spin" /> Przekierowuję...
                </>
              ) : (
                <>
                  Kup teraz <ArrowRight className="h-5 w-5 ml-2" />
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
