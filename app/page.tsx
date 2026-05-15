import { HeroSlider } from "@/components/home/HeroSlider";
import { HomeProductsSection } from "@/components/home/HomeProductsSection";
import { HomeAboutSection } from "@/components/home/HomeAboutSection";
import { HomeContactSection } from "@/components/home/HomeContactSection";
import { VendorSpotlight } from "@/components/home/VendorSpotlight";
import { TrustRow } from "@/components/home/TrustRow";
import { Newsletter } from "@/components/home/Newsletter";
import { heroSlides, partnerBanners } from "@/lib/data/banners";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home",
  description:
    "SmartWall — home, products, about, contact, and partner promotions.",
};

export default function HomePage() {
  return (
    <>
      <HeroSlider slides={heroSlides} />
      <HomeProductsSection />
      <HomeAboutSection />
      <HomeContactSection />
      <VendorSpotlight banners={partnerBanners} />
      <TrustRow />
      <Newsletter />
    </>
  );
}
