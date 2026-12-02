import LayeredHero from "@/components/home/LayeredHero";
import PinnedStorySection from "@/components/home/PinnedStorySection";
import ExpertiseCarousel from "@/components/home/ExpertiseCarousel";
import BrandIntroAndStats from "@/components/home/BrandIntroAndStats";
import WhyHeloxSection from "@/components/home/WhyHeloxSection";
import HeloxRangePinned from "@/components/home/HeloxRangePinned";
import ProductShowcaseSection from "@/components/home/ProductShowcaseSection";
import ProjectsMapSection from "@/components/home/ProjectsMapSection";
import SupportJourneySection from "@/components/home/SupportJourneySection";
import ReviewsCarouselSection from "@/components/home/ReviewsCarouselSection";
import ClosingSunriseSection from "@/components/home/ClosingSunriseSection";

export default function HomePage() {
  return (
    <>
      <LayeredHero />
      <ExpertiseCarousel />
      <BrandIntroAndStats />
      <WhyHeloxSection />
      <HeloxRangePinned />
      <PinnedStorySection />
      <ProductShowcaseSection />
      <ProjectsMapSection />
      <SupportJourneySection />
      <ReviewsCarouselSection />
      <ClosingSunriseSection />
    </>
  );
}
