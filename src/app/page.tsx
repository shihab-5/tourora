import CategorySection from "@/components/pages/home/CategorySection";
import FAQSection from "@/components/pages/home/FAQSection";
import HeroSection from "@/components/pages/home/HeroSection";
import PopularBlogsSection from "@/components/pages/home/PopularBlogsSection";
import { FeatureDestination } from "@/components/pages/home/ProductsSection";
import ServiceSection from "@/components/pages/home/ServiceSection";
import StatisticsSection from "@/components/pages/home/StatisticsSection";
import SubscribeSection from "@/components/pages/home/SubscribeSection";
import { TestimonialSection } from "@/components/pages/home/TestimonialSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white overflow-hidden">
      <HeroSection />
      <CategorySection />
      <FeatureDestination />
      <StatisticsSection />
      <ServiceSection />
      <TestimonialSection />
      <PopularBlogsSection />
      <FAQSection />
      <SubscribeSection />
    </main>
  );
}