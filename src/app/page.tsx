import { HeroSection } from "@/components/home/HeroSection";
import { StatsSection } from "@/components/home/StatsSection";
import { HowItWorksPreview } from "@/components/home/HowItWorksPreview";
import { ShopGrid } from "@/components/home/ShopGrid";
import { SustainabilityCTA } from "@/components/home/SustainabilityCTA";
import { PodcastTeaser } from "@/components/home/PodcastTeaser";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <HowItWorksPreview />
      <ShopGrid />
      <SustainabilityCTA />
      <PodcastTeaser />
    </>
  );
}
