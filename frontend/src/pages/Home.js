import { useEffect, useState } from "react";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import HeroProduct from "@/components/HeroProduct";
import WhyBuySection from "@/components/WhyBuySection";
import ReviewsSection from "@/components/ReviewsSection";
import GallerySection from "@/components/GallerySection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import PromoMarquee from "@/components/PromoMarquee";
import PackageContents from "@/components/PackageContents";
import ComparisonTable from "@/components/ComparisonTable";
import FAQSection from "@/components/FAQSection";
import StickyMobileCart from "@/components/StickyMobileCart";
import { apiClient } from "@/lib/api";

const DEFAULT_PRODUCT = {
  id: "psia-pilka-main",
  name: "Psia Piłka",
  price: 49.99,
  old_price: 62.49,
  currency: "pln",
  rating: 4.9,
  reviews_count: 132847,
  benefits: [
    "Automatycznie się porusza",
    "Idealna dla aktywnych psów",
    "Bezpieczna i trwała",
    "Ładowanie USB 🔌",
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
    <div className="min-h-screen bg-white pb-20 lg:pb-0" data-testid="home-page">
      <AnnouncementBar />
      <Navbar />
      <main>
        <HeroProduct product={product} />
        <PromoMarquee />
        <WhyBuySection />
        <PackageContents />
        <ComparisonTable />
        <GallerySection />
        <ReviewsSection />
        <FAQSection />
        <FinalCTA product={product} />
      </main>
      <Footer />
      <CartDrawer product={product} />
      <StickyMobileCart product={product} />
    </div>
  );
}
