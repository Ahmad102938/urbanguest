import HeroSection from "@/components/home/HeroSection";
import StatsBar from "@/components/home/StatsBar";
import ServicesOverview from "@/components/home/ServicesOverview";
import RMSTeaser from "@/components/home/RMSTeaser";
import LodgingTeaser from "@/components/home/LodgingTeaser";
import Testimonials from "@/components/home/Testimonials";
import CTABanner from "@/components/home/CTABanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <ServicesOverview />
      <RMSTeaser />
      <LodgingTeaser />
      <Testimonials />
      <CTABanner />
    </>
  );
}
