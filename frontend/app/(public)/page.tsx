import { HeroSection } from "@/components/HeroSection";
import { TechMarquee } from "@/components/TechMarquee";
import { CategorySection } from "@/components/CategorySection";
import { LiveHomeOffersBand } from "@/components/LiveHomeOffers";
import { RefurbishedSection } from "@/components/RefurbishedSection";
import { EditorialShowcaseStrip } from "@/components/EditorialShowcaseStrip";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { WhatsAppBanner } from "@/components/WhatsAppBanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TechMarquee />
      <CategorySection />
      <LiveHomeOffersBand />
      <RefurbishedSection />
      <EditorialShowcaseStrip />
      <WhyChooseUs />
      <WhatsAppBanner />
    </>
  );
}
