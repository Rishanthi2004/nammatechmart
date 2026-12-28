import { HeroSection } from "@/components/HeroSection";
import { CategorySection } from "@/components/CategorySection";
import {
  LiveHomeOffersBand,
  LiveHomeSpotlightBand,
} from "@/components/LiveHomeOffers";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { LatestArrivals } from "@/components/LatestArrivals";
import { RefurbishedSection } from "@/components/RefurbishedSection";
import { BestValueProducts } from "@/components/BestValueProducts";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { WhatsAppBanner } from "@/components/WhatsAppBanner";
import { getLatestArrivals } from "@/lib/products";

export default function HomePage() {
  const latestProducts = getLatestArrivals(8);

  return (
    <>
      <HeroSection />
      <LiveHomeOffersBand />
      <CategorySection />
      <FeaturedProducts />
      <LiveHomeSpotlightBand />
      <LatestArrivals products={latestProducts} />
      <RefurbishedSection />
      <BestValueProducts />
      <WhyChooseUs />
      <WhatsAppBanner />
    </>
  );
}
