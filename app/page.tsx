import { FeaturedProductsSection } from "@/features/home/featured-products-section";
import { HeroSection } from "@/features/home/hero-section";
import { ManifestoSection } from "@/features/home/manifesto-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedProductsSection />
      <ManifestoSection />
    </>
  );
}
