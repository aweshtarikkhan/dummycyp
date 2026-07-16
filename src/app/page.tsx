import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import InsuranceCategories from "@/components/sections/InsuranceCategories";
import PromoBanners from "@/components/sections/PromoBanners";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import PopularCalculators from "@/components/sections/PopularCalculators";
import PBAdvantage from "@/components/sections/PBAdvantage";
import Testimonials from "@/components/sections/Testimonials";
import InsurerLogos from "@/components/sections/InsurerLogos";
import SupportSection from "@/components/sections/SupportSection";
import FAQ from "@/components/sections/FAQ";
import CTABanner from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Compare Insurance Plans Online — Best Premiums",
  description:
    "Compare health, car, term life & investment plans from 20+ top insurers. Get the best insurance premium in 2 minutes. IRDAI licensed.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <InsuranceCategories />
      <PromoBanners />
      <WhyChooseUs />
      <PopularCalculators />
      <PBAdvantage />
      <Testimonials />
      <InsurerLogos />
      <SupportSection />
      <FAQ category="general" title="Frequently Asked Questions" />
      <CTABanner />
    </>
  );
}
