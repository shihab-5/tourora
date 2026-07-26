"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Loader2 } from "lucide-react";
import { TTrip } from "@/types/product";

interface TBlogItem {
  id: string;
  title: string;
  slug: string;
  image: string;
  gridClass: string;
}

// Layout preset spans for the 10 grid slots to create the seamless visual variety
const GRID_SPANS = [
  "col-span-12 sm:col-span-6 lg:col-span-4 row-span-2 h-[420px]",
  "col-span-12 sm:col-span-6 lg:col-span-4 h-[210px]",
  "col-span-12 sm:col-span-6 lg:col-span-4 row-span-2 h-[420px]",
  "col-span-12 sm:col-span-6 lg:col-span-4 h-[210px]",
  "col-span-12 sm:col-span-6 lg:col-span-3 h-[280px]",
  "col-span-12 sm:col-span-6 lg:col-span-3 h-[280px]",
  "col-span-12 sm:col-span-6 lg:col-span-6 h-[280px]",
  "col-span-12 sm:col-span-6 lg:col-span-4 h-[300px]",
  "col-span-12 sm:col-span-6 lg:col-span-4 h-[300px]",
  "col-span-12 sm:col-span-6 lg:col-span-4 h-[300px]",
];

const FALLBACK_IMAGE = "/desbanner2.jpg";

export default function PopularBlogsSection() {
  const [blogs, setBlogs] = useState<TBlogItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchPreviousData() {
      try {
        // Fetch existing destination/trip data from your database API
        const res = await fetch("/api/products");
        if (!res.ok) throw new Error("Failed to fetch destination data");
        
        const data: TTrip[] = await res.json();
        
        if (Array.isArray(data) && data.length > 0) {
          // Map up to 10 items using real product images & titles
          const mappedBlogs: TBlogItem[] = data.slice(0, 10).map((item, index) => {
            const itemId = item.id || item._id || `blog-${index}`;
            const imageSrc =
              Array.isArray(item.images) && item.images[0]
                ? item.images[0]
                : item.image || FALLBACK_IMAGE;

            return {
              id: itemId,
              title: item.title ? `Valuable Talks: ${item.title}` : "Visual Journal & Expedition Insights",
              slug: itemId,
              image: imageSrc,
              gridClass: GRID_SPANS[index] || "col-span-12 sm:col-span-6 lg:col-span-4 h-[250px]",
            };
          });

          setBlogs(mappedBlogs);
        }
      } catch (error) {
        console.error("Error loading blog images from API:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchPreviousData();
  }, []);

  if (loading) {
    return (
      <div className="w-full bg-zinc-950 py-20 flex flex-col items-center justify-center text-zinc-400">
        <Loader2 className="h-8 w-8 animate-spin text-emerald-400 mb-2" />
        <p className="text-sm">Loading travel stories...</p>
      </div>
    );
  }

  return (
    <section className="w-full bg-zinc-950 py-16">
      {/* Header Bar */}
      <div className="container max-w-7xl mx-auto px-4 mb-10 text-center space-y-3">
        <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
          <BookOpen className="h-3.5 w-3.5" />
          <span>Travel Dialogues & Insights</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
Dispatches & Conversations        </h2>
        <p className="text-zinc-400 text-sm sm:text-base max-w-2xl mx-auto">
          Immerse yourself in visual stories, field notes, and perspective-shifting journeys around the globe.
        </p>
      </div>

      {/* Full Width Grid with No Gaps (gap-0) */}
      <div className="w-full grid grid-cols-12 gap-0 overflow-hidden border-y border-zinc-800">
        {blogs.map((blog) => (
          <Link
            key={blog.id}
            href={`/products/${blog.slug}`}
            className={`group relative overflow-hidden bg-zinc-900 border-[0.5px] border-zinc-800/50 block cursor-pointer ${blog.gridClass}`}
          >
            {/* Real fetched image from DB */}
            <Image
              src={blog.image}
              alt={blog.title}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />

            {/* Dark Overlay (Appears on Hover) */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out z-10" />

            {/* Hidden Title & Icon (Fades in & shifts up on Hover) */}
            <div className="absolute inset-0 z-20 p-6 flex flex-col justify-end text-white opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out translate-y-4 group-hover:translate-y-0">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-bold text-base sm:text-lg lg:text-xl line-clamp-2 leading-snug drop-shadow-lg text-zinc-100 group-hover:text-emerald-400 transition-colors">
                  {blog.title}
                </h3>
                <div className="h-9 w-9 rounded-full bg-emerald-500 text-zinc-950 flex items-center justify-center shrink-0 shadow-lg transform group-hover:rotate-45 transition-transform duration-300">
                  <ArrowUpRight className="h-5 w-5 stroke-[2.5]" />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}