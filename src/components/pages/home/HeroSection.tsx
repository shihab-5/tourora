"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  MapPin,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Sparkles,
  ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Background slider images stored in public/
const slides = [
  {
    id: 1,
    image: "/banner1.jpg",
    badge: "New Destination Alert",
    title: "Explore The World With Tourora",
    subtitle: "Find your next adventure with exclusive deals & destinations.",
    ctaText: "Book Your Trip",
    ctaUrl: "/products",
  },
  {
    id: 2,
    image: "/banner2.jpg",
    badge: "Limited Time Offer",
    title: "Discover Uncharted Journeys",
    subtitle: "Unforgettable places, tailored travel experiences just for you.",
    ctaText: "Explore Packages",
    ctaUrl: "/packages",
  },
];

export default function HeroSection() {
  const router = useRouter();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-play slider every 5 seconds, resets on manual navigation
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [currentSlide]);

  const handleNavigation = (url: string) => {
    router.push(url);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative w-full h-[90vh] min-h-[605px] max-h-[750px] overflow-hidden bg-zinc-950 text-white">
      {/* 1. Background Slider with Zoom-Out Animation */}
      <AnimatePresence>
        <motion.div
          key={slides[currentSlide].id}
          initial={{ opacity: 0, scale: 1.15 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1 }}
          transition={{
            opacity: { duration: 1 },
            scale: { duration: 5, ease: "linear" },
          }}
          className="absolute inset-0 z-0 pointer-events-none"
        >
          <Image
            src={slides[currentSlide].image}
            alt={slides[currentSlide].title}
            fill
            priority
            className="object-cover object-center brightness-75"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70" />
        </motion.div>
      </AnimatePresence>

      {/* 2. Hero Animated Center Content */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex flex-col justify-center items-center text-center pt-8 pb-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            {/* Animated Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-medium mb-4 backdrop-blur-md shadow-md"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{slides[currentSlide].badge}</span>
            </motion.div>

            {/* Animated Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight max-w-2xl drop-shadow-lg"
            >
              {slides[currentSlide].title}
            </motion.h1>

            {/* Animated Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mt-3 text-sm md:text-base text-zinc-200 max-w-lg drop-shadow"
            >
              {slides[currentSlide].subtitle}
            </motion.p>

            {/* Animated CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mt-6"
            >
              <Button
                onClick={() => handleNavigation(slides[currentSlide].ctaUrl)}
                className="rounded-full bg-gradient-to-r from-[#7EC8E3] to-[#4CAF7D] hover:from-[#65BBD9] hover:to-[#3E9968] text-white px-7 py-6 text-sm font-semibold shadow-xl hover:shadow-[#4CAF7D]/30 hover:scale-105 transition-all group flex items-center gap-2"
              >
                <span>{slides[currentSlide].ctaText}</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Slider Navigation Controls */}
        <div className="flex items-center gap-3 mt-8">
          <button
            onClick={prevSlide}
            className="p-2 rounded-full bg-black/40 hover:bg-black/60 border border-white/20 text-white transition-all hover:scale-105"
            aria-label="Previous Slide"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`h-2 rounded-full transition-all ${
                  i === currentSlide
                    ? "w-6 bg-emerald-400"
                    : "w-2 bg-white/40"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={nextSlide}
            className="p-2 rounded-full bg-black/40 hover:bg-black/60 border border-white/20 text-white transition-all hover:scale-105"
            aria-label="Next Slide"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* 3. Bottom Search Bar */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 w-full max-w-3xl px-6">
        <div className="bg-white/15 backdrop-blur-md border border-white/20 p-2.5 rounded-full shadow-2xl flex items-center gap-2">
          {/* Destination Select */}
          <div className="flex-1 flex items-center gap-2 px-3 border-r border-white/20">
            <MapPin className="h-4 w-4 text-emerald-400 shrink-0" />
            <Select>
              <SelectTrigger className="border-none bg-transparent text-white focus:ring-0 focus:ring-offset-0 text-xs sm:text-sm h-8 p-0">
                <SelectValue placeholder="Select Destination" />
              </SelectTrigger>
              <SelectContent className="bg-zinc-900 border-zinc-800 text-white">
                <SelectItem value="asia">Asia</SelectItem>
                <SelectItem value="europe">Europe</SelectItem>
                <SelectItem value="america">America</SelectItem>
                <SelectItem value="africa">Africa</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Search Input */}
          <div className="flex-1 flex items-center gap-2 px-3">
            <Input
              type="text"
              placeholder="Where to go?"
              className="border-none bg-transparent text-white placeholder:text-zinc-300 focus-visible:ring-0 focus-visible:ring-offset-0 text-xs sm:text-sm h-8 p-0"
            />
          </div>

          {/* Search Button */}
          <Button className="rounded-full bg-gradient-to-r from-[#7EC8E3] to-[#4CAF7D] hover:from-[#65BBD9] hover:to-[#3E9968] text-white px-7 py-6 text-sm font-semibold shadow-xl hover:shadow-[#4CAF7D]/30 hover:scale-105 transition-all group flex items-center gap-2">
            <Search className="h-4 w-4" />
            <span>Search</span>
          </Button>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <ChevronDown className="h-5 w-5 text-white/50" />
      </div>
    </section>
  );
}