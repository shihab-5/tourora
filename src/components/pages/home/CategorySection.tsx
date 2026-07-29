"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Palmtree,
  Mountain,
  Landmark,
  Trees,
  Ship,
  Compass,
  ArrowUpRight,
} from "lucide-react";

const CATEGORIES = [
  {
    id: "beach",
    title: "Beach & Tropical",
    count: "45+ Packages",
    description: "Sun-drenched coasts, turquoise waters, and pristine white sandy beaches.",
    icon: Palmtree,
    color: "from-sky-500/20 to-teal-500/20",
    borderColor: "border-sky-500/30",
    iconColor: "text-sky-400",
  },
  {
    id: "mountain",
    title: "Mountain Trekking",
    count: "38+ Packages",
    description: "Majestic peaks, scenic alpine trails, and summit expedition adventures.",
    icon: Mountain,
    color: "from-emerald-500/20 to-teal-500/20",
    borderColor: "border-emerald-500/30",
    iconColor: "text-emerald-400",
  },
  {
    id: "cultural",
    title: "Cultural & Heritage",
    count: "52+ Packages",
    description: "Ancient monuments, historic cities, local traditions, and rich heritage.",
    icon: Landmark,
    color: "from-amber-500/20 to-orange-500/20",
    borderColor: "border-amber-500/30",
    iconColor: "text-amber-400",
  },
  {
    id: "wildlife",
    title: "Wildlife & Safari",
    count: "29+ Packages",
    description: "Thrilling game drives, national parks, and wild habitat encounters.",
    icon: Trees,
    color: "from-green-500/20 to-emerald-500/20",
    borderColor: "border-green-500/30",
    iconColor: "text-green-400",
  },
  {
    id: "cruise",
    title: "Luxury Cruises",
    count: "24+ Packages",
    description: "Ocean liner voyages, island hopping, and luxury maritime travel.",
    icon: Ship,
    color: "from-cyan-500/20 to-blue-500/20",
    borderColor: "border-cyan-500/30",
    iconColor: "text-cyan-400",
  },
  {
    id: "expedition",
    title: "Desert & Oasis",
    count: "18+ Packages",
    description: "Golden dunes, starlit desert camps, and mystical oasis journeys.",
    icon: Compass,
    color: "from-purple-500/20 to-pink-500/20",
    borderColor: "border-purple-500/30",
    iconColor: "text-purple-400",
  },
];

export default function CategorySection() {
  return (
    <section className="py-20 bg-zinc-950 text-white border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-widest mb-3">
              Explore By Style
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Popular Travel Categories
            </h2>
          </div>
          <p className="text-zinc-400 text-sm max-w-md">
            Whether you seek high-altitude mountain treks, serene tropical beaches, or rich historic landmarks, choose your ideal style of journey.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <Link
                  href={`/products`}
                  className={`group relative block p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 hover:border-emerald-500/50 hover:bg-zinc-900 transition-all duration-300 shadow-lg hover:shadow-emerald-500/5 overflow-hidden`}
                >
                  {/* Subtle Background Glow */}
                  <div
                    className={`absolute -right-10 -bottom-10 w-36 h-36 rounded-full bg-gradient-to-br ${cat.color} blur-2xl group-hover:scale-150 transition-transform duration-500 opacity-60`}
                  />

                  <div className="relative z-10 flex flex-col h-full justify-between space-y-4">
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-12 h-12 rounded-xl bg-zinc-950 border ${cat.borderColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                      >
                        <Icon className={`w-6 h-6 ${cat.iconColor}`} />
                      </div>
                      <span className="text-xs font-medium text-zinc-400 bg-zinc-950/80 px-2.5 py-1 rounded-full border border-zinc-800">
                        {cat.count}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                        {cat.title}
                        <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300 text-emerald-400" />
                      </h3>
                      <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                        {cat.description}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
