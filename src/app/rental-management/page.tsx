import type { Metadata } from "next";
import RMSHero from "@/components/rental-management/RMSHero";
import FeatureGrid from "@/components/rental-management/FeatureGrid";
import HowItWorks from "@/components/rental-management/HowItWorks";
import PricingTeaser from "@/components/rental-management/PricingTeaser";
import CTABanner from "@/components/home/CTABanner";

export const metadata: Metadata = {
  title: "Rental Management System — UrbanGuest",
  description:
    "Automate rent collection, late fees, and tenant management with UrbanGuest RMS. Built for Indian landlords and property managers.",
};

export default function RentalManagementPage() {
  return (
    <>
      <RMSHero />
      <FeatureGrid />
      <HowItWorks />
      <PricingTeaser />
      <CTABanner />
    </>
  );
}
