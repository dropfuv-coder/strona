import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import HeroProduct from "@/components/HeroProduct";
import WhyBuySection from "@/components/WhyBuySection";
import ReviewsSection from "@/components/ReviewsSection";
import GallerySection from "@/components/GallerySection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import { apiClient } from "@/lib/api";

const DEFAULT_PRODUCT = {
  id: "psia-pilka-main",
  name: "Psia Piłka",
  price: 149.99,
  old_price: 229.99,
  currency: "pln",
  rating: 4.9,
  reviews_count: 487,
  benefits: [
    "Automatycznie się porusza",
    "Idealna dla aktywnych psów",
    "Bezpieczna i trwała",
    "Ładowanie USB",
  ],
};

export default function Home() {
  const [product, setProduct] = useState(DEFAULT_PRODUCT);

  useEffect(() => {
    apiClient
      .get("/product")
      .then((r) => setProduct(r.data))
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-white" data-testid="home-page">
      <Navbar />
      <main>
        <HeroProduct product={product} />
        <WhyBuySection />
        <GallerySection />
        <ReviewsSection />
        <FinalCTA product={product} />
      </main>
      <Footer />
      <CartDrawer product={product} />
    </div>
  );
}
