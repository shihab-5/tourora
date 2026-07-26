"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Compass,
  Globe2,
  ShieldCheck,
  Users,
  Award,
  HeartHandshake,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const STATS = [
  { label: "Happy Travelers", value: "50,000+" },
  { label: "Global Destinations", value: "120+" },
  { label: "Local Tour Guides", value: "350+" },
  { label: "Customer Satisfaction", value: "99.2%" },
];

const VALUES = [
  {
    icon: Globe2,
    title: "Curated Destinations",
    description:
      "We handpick unique, off-the-beaten-path destinations to ensure authentic and unforgettable adventures.",
  },
  {
    icon: ShieldCheck,
    title: "Safe & Seamless",
    description:
      "Your peace of mind is paramount. We provide full trip protection, 24/7 support, and trusted local experts.",
  },
  {
    icon: HeartHandshake,
    title: "Sustainable Travel",
    description:
      "We commit to eco-friendly practices that protect local wildlife and directly benefit indigenous communities.",
  },
  {
    icon: Award,
    title: "Award-Winning Service",
    description:
      "Recognized globally for customer care, custom tour itineraries, and exceptional luxury travel value.",
  },
];

export default function AboutPage() {
  return (
    <div className="w-full bg-zinc-950 min-h-screen text-white pt-36 pb-20 px-4">
      <div className="container max-w-7xl mx-auto space-y-24">
        
        {/* HERO SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-400 px-4 py-1.5 rounded-full border border-emerald-500/20 text-xs font-semibold uppercase tracking-wider">
              <Compass className="h-4 w-4" />
              <span>About Tourora</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
              Crafting Unforgettable <br />
              <span className="bg-gradient-to-r from-sky-400 via-teal-400 to-emerald-400 bg-clip-text text-transparent">
                Global Journeys
              </span>
            </h1>

            <p className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-2xl">
              At <strong className="text-white">Tourora</strong>, we believe travel isn't just about seeing new places—it’s about discovering new perspectives. Founded by passionate explorers, our mission is to make immersive, high-quality travel effortless and accessible to adventurers worldwide.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link href="/products">
                <Button className="rounded-full bg-gradient-to-r from-[#7EC8E3] to-[#4CAF7D] hover:from-[#65BBD9] hover:to-[#3E9968] text-white px-8 py-6 text-sm font-semibold shadow-xl hover:shadow-[#4CAF7D]/30 transition-all">
                  Explore Destinations
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              
              <Link href="/contact">
                <Button variant="outline" className="rounded-full border-zinc-800 bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white px-8 py-6 text-sm font-semibold">
                  Get in Touch
                </Button>
              </Link>
            </div>
          </div>

          {/* Hero Image / Banner */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl">
              <Image
                src="/desbanner1.jpg"
                alt="Tourora Hero Expedition"
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80" />
            </div>

            {/* Overlapping Badge */}
            <div className="absolute -bottom-6 -left-6 bg-zinc-900/90 backdrop-blur-md border border-zinc-800 p-5 rounded-2xl shadow-2xl hidden sm:flex items-center gap-4">
              <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-xl border border-emerald-500/30">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xl font-bold text-white">50k+ Explorers</p>
                <p className="text-xs text-zinc-400">Trusted around the globe</p>
              </div>
            </div>
          </div>
        </div>

        {/* STATS COUNTER BAR */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-zinc-900/60 border border-zinc-800 p-8 rounded-3xl backdrop-blur-md">
          {STATS.map((stat, i) => (
            <div key={i} className="text-center space-y-2">
              <h3 className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-emerald-400">
                {stat.value}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* OUR CORE VALUES */}
        <div className="space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Why Travel With <span className="text-emerald-400">Tourora</span>?
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base">
              We eliminate the stress of travel planning so you can focus entirely on creating lifetime memories.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((val, i) => {
              const Icon = val.icon;
              return (
                <div
                  key={i}
                  className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl space-y-4 hover:border-zinc-700 transition-all group"
                >
                  <div className="h-12 w-12 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center text-emerald-400 group-hover:border-emerald-500/50 transition-colors">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{val.title}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* MISSION STATEMENT BANNER */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-zinc-900 via-zinc-900 to-zinc-950 border border-zinc-800 p-8 sm:p-12 text-center sm:text-left grid sm:grid-cols-12 gap-8 items-center">
          <div className="sm:col-span-8 space-y-4">
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Ready to start your next adventure?
            </h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Browse our hand-selected expeditions or reach out to our travel specialists to create a fully customized itinerary suited to your dream getaway.
            </p>
          </div>

          <div className="sm:col-span-4 flex justify-center sm:justify-end">
            <Link href="/products">
              <Button className="rounded-full bg-gradient-to-r from-[#7EC8E3] to-[#4CAF7D] hover:from-[#65BBD9] hover:to-[#3E9968] text-white px-8 py-6 text-sm font-semibold shadow-xl">
                Book Your Trip Now
              </Button>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}