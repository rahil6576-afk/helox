import LayeredHero from "@/components/home/LayeredHero";
import ParticleOverlayCanvas from "@/components/home/ParticleOverlayCanvas";
import TrustedMarqueeSection from "@/components/home/TrustedMarqueeSection";
import PinnedStorySection from "@/components/home/PinnedStorySection";
import ExpertiseCarousel from "@/components/home/ExpertiseCarousel";
import BrandIntroAndStats from "@/components/home/BrandIntroAndStats";
import WhyHeloxSection from "@/components/home/WhyHeloxSection";
import HeloxRangePinned from "@/components/home/HeloxRangePinned";
import ProductShowcaseSection from "@/components/home/ProductShowcaseSection";
import ProjectsMapSection from "@/components/home/ProjectsMapSection";
import ReviewsCarouselSection from "@/components/home/ReviewsCarouselSection";
import FaqSection from "@/components/home/FaqSection";

export default function HomePage() {
  return (
    <>
      <ParticleOverlayCanvas />
      <LayeredHero />
      <TrustedMarqueeSection />
      <ExpertiseCarousel />
      <BrandIntroAndStats />
      <WhyHeloxSection />
      <HeloxRangePinned />
      <PinnedStorySection />
      <ProductShowcaseSection />
      <ProjectsMapSection />
      <ReviewsCarouselSection />
      <FaqSection />
    </>
  );
}
