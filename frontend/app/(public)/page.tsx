import { HeroSection } from "@/components/HeroSection";
import { TechMarquee } from "@/components/TechMarquee";
import { LiveHomeOffersBand } from "@/components/LiveHomeOffers";
import { CategorySection } from "@/components/CategorySection";
import { RefurbishedSection } from "@/components/RefurbishedSection";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { WhatsAppBanner } from "@/components/WhatsAppBanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TechMarquee />
      <LiveHomeOffersBand />
      <CategorySection />
      <RefurbishedSection />
      <WhyChooseUs />
      <WhatsAppBanner />
    </>
  );
}
