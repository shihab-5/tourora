"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Quote, CheckCircle2 } from "lucide-react";

const TESTIMONIALS = [
  {
    id: 1,
    name: "Sophia Martinez",
    location: "Madrid, Spain",
    role: "Adventure Enthusiast",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    comment:
      "Tourora organized our entire Bali expedition flawlessly! From local mountain guides to luxury beachside villas, every single detail exceeded our expectations.",
    destination: "Bali Serenity Exploration",
  },
  {
    id: 2,
    name: "Marcus Vance",
    location: "London, UK",
    role: "Solo Traveler",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    comment:
      "As a solo traveler, safety and seamless coordination are vital. The Tourora team was responsive 24/7 and the group trip to Kyoto was a dream come true.",
    destination: "Kyoto Heritage Tour",
  },
  {
    id: 3,
    name: "Elena & David Chen",
    location: "Toronto, Canada",
    role: "Honeymooners",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    comment:
      "We booked our honeymoon cruise package through Tourora. The transparent pricing, custom itinerary support, and verified venues made it totally stress-free!",
    destination: "Mediterranean Coast Cruise",
  },
];

export const TestimonialSection = () => {
  return (
    <section className="py-20 bg-zinc-950 text-white border-t border-zinc-900 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-semibold uppercase tracking-widest">
            Verified Feedback
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            What Our Travelers Say
          </h2>
          <p className="text-zinc-400 text-sm">
            Read real stories and experiences shared by global explorers who traveled with Tourora.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl bg-zinc-900/70 border border-zinc-800/80 flex flex-col justify-between hover:border-emerald-500/40 transition-all duration-300 shadow-xl group relative overflow-hidden"
            >
              <Quote className="absolute top-4 right-4 w-12 h-12 text-zinc-800/60 pointer-events-none group-hover:text-emerald-500/10 transition-colors" />

              <div className="space-y-4 relative z-10">
                {/* Rating */}
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-zinc-300 text-sm italic leading-relaxed">
                  &ldquo;{t.comment}&rdquo;
                </p>

                <div className="inline-flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Booked: {t.destination}
                </div>
              </div>

              {/* Author Footer */}
              <div className="flex items-center gap-3 pt-6 mt-6 border-t border-zinc-800/80 relative z-10">
                <div className="relative w-11 h-11 rounded-full overflow-hidden border border-zinc-700 shrink-0 bg-zinc-800">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm group-hover:text-emerald-400 transition-colors">
                    {t.name}
                  </h4>
                  <p className="text-xs text-zinc-400">
                    {t.location} • <span className="text-zinc-500">{t.role}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
