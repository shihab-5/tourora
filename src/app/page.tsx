import HeroSection from "@/components/pages/home/HeroSection";
import { ServiceSection } from "@/components/pages/home/ServiceSection";
import { SubscribeSection } from "@/components/pages/home/SubscribeSection";
import { TestimonialSection } from "@/components/pages/home/TestimonialSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <HeroSection />
      <ServiceSection />
      <TestimonialSection />
      <SubscribeSection />
    </main>
  );
}