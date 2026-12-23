import { Hero } from "@/components/home/Hero";
import { BrandStrip } from "@/components/home/BrandStrip";
import { CategoryShowcase } from "@/components/home/CategoryShowcase";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ContactCTA } from "@/components/common/ContactCTA";
import { Seo } from "@/components/common/Seo";
import { siteConfig } from "@/config/site";

export default function Home() {
  return (
    <>
      <Seo title={`${siteConfig.name} — Plywood, Hardware & Building Essentials`} description={siteConfig.description} />
      <Hero />
      <BrandStrip />
      <CategoryShowcase />
      <FeaturedProducts />
      <WhyChooseUs />
      <AboutPreview />
      <ContactCTA />
    </>
  );
}
