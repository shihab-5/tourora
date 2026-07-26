import HeroSection from "@/components/pages/home/HeroSection";
import PopularBlogsSection from "@/components/pages/home/PopularBlogsSection";
import { FeatureDestination } from "@/components/pages/home/ProductsSection";
import ServiceSection from "@/components/pages/home/ServiceSection";
import SubscribeSection from "@/components/pages/home/SubscribeSection";
export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <HeroSection />
      <FeatureDestination />
      <ServiceSection/>
      <PopularBlogsSection/>
      <SubscribeSection />
    </main>
  );
}