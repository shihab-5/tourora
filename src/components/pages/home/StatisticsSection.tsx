"use client";

import { motion } from "framer-motion";
import { Users, MapPin, Award, ShieldCheck, HeartHandshake, Globe } from "lucide-react";

const STATS = [
  {
    value: "15,000+",
    label: "Happy Travelers",
    description: "Satisfied globetrotters exploring the world with Tourora.",
    icon: Users,
    gradient: "from-sky-400 to-teal-400",
  },
  {
    value: "500+",
    label: "Tour Destinations",
    description: "Handpicked locations across 6 continents and 40+ countries.",
    icon: MapPin,
    gradient: "from-emerald-400 to-teal-400",
  },
  {
    value: "99.8%",
    label: "Satisfaction Rate",
    description: "Verified 5-star ratings and enthusiastic reviews.",
    icon: Award,
    gradient: "from-amber-400 to-orange-400",
  },
  {
    value: "12+ Years",
    label: "Industry Experience",
    description: "Trusted travel experts and certified local guides.",
    icon: ShieldCheck,
    gradient: "from-purple-400 to-pink-400",
  },
];

export default function StatisticsSection() {
  return (
    <section className="py-20 bg-zinc-900/60 border-t border-zinc-800/80 relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-emerald-500/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-semibold uppercase tracking-widest">
            <Globe className="w-3.5 h-3.5" />
            Our Impact In Numbers
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Why Thousands Choose Tourora
          </h2>
          <p className="text-zinc-400 text-sm">
            We bridge wanderlust with seamlessly organized travel experiences, trusted by adventurous souls worldwide.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 flex flex-col justify-between hover:border-zinc-700 transition-all duration-300 shadow-xl group"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <HeartHandshake className="w-5 h-5 text-zinc-600 group-hover:text-emerald-500/40 transition-colors" />
                </div>

                <div>
                  <div
                    className={`text-3xl sm:text-4xl font-black bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}
                  >
                    {stat.value}
                  </div>
                  <h3 className="text-base font-bold text-white mt-1">
                    {stat.label}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                    {stat.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
