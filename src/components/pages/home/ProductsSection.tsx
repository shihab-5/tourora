"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star, MapPin, Eye, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TTrip } from "@/types/product";

const FALLBACK_IMAGE = "/desbanner2.jpg";

export const FeatureDestination = () => {
  const [destinations, setDestinations] = useState<TTrip[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDestinations() {
      try {
        const res = await fetch("/api/products");
        if (!res.ok) throw new Error("Failed to fetch destinations");
        const data = await res.json();
        setDestinations(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching destinations:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchDestinations();
  }, []);

  if (loading) {
    return (
      <section className="container mx-auto py-20 flex flex-col items-center justify-center text-zinc-400">
        <Loader2 className="h-8 w-8 animate-spin text-emerald-400 mb-2" />
        <p className="text-sm font-medium">Loading featured destinations...</p>
      </section>
    );
  }

  return (
    <section className="container mx-auto px-4 py-20">
      {/* Header Bar */}
      <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/20 text-xs font-semibold uppercase tracking-wider mb-2">
            <MapPin className="h-3.5 w-3.5" />
            <span>Popular Escapes</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Featured Destinations
          </h2>
          <p className="mt-2 text-zinc-400 text-sm sm:text-base">
            Discover our most sought-after experiences and curated travel packages.
          </p>
        </div>

        <Link href="/products">
          <Button
            variant="outline"
            className="border-zinc-800 bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white rounded-full px-6"
          >
            <span>View All</span>
            <ArrowRight className="ml-2 h-4 w-4 text-emerald-400" />
          </Button>
        </Link>
      </div>

      {/* Destinations Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {destinations.slice(0, 6).map((product) => {
          // Unique ID resolution
          const productId = product.id || product._id;

          // Safe image fallback check
          const imageSrc =
            Array.isArray(product.images) && product.images[0]
              ? product.images[0]
              : product.image || FALLBACK_IMAGE;

          // Location badge text
          const locationText =
            product.country || product.region || product.city || "Global Tour";

          // Safe fallback description
          const descriptionText =
            product.shortDescription ||
            product.fullDescription ||
            "Experience an unforgettable trip filled with rich culture and stunning landscapes.";

          const rating = Number(product.rating) || 5.0;

          return (
            <div
              key={productId}
              className="group overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900 shadow-xl transition-all duration-300 hover:border-zinc-700 hover:shadow-2xl flex flex-col justify-between"
            >
              {/* Image Container with Top Badge */}
              <div className="relative aspect-[4/3] overflow-hidden bg-zinc-950">
                <Image
                  src={imageSrc}
                  alt={product.title || "Destination"}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Dark Gradient Overlay for Badges */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-black/30" />

                {/* Rating Badge (Top Left) */}
                <div className="absolute top-4 left-4 flex items-center gap-1 bg-zinc-900/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-zinc-700/50 text-xs font-bold text-amber-400 shadow-md">
                  <Star className="h-3.5 w-3.5 fill-amber-400" />
                  <span>{rating.toFixed(1)}</span>
                </div>

                {/* Price Tag (Top Right) */}
                <div className="absolute top-4 right-4 bg-emerald-500 text-zinc-950 font-extrabold text-xs px-3 py-1 rounded-full shadow-lg">
                  ${product.price}
                </div>
              </div>

              {/* Card Body */}
              <div className="space-y-4 p-6 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold uppercase tracking-wider">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{locationText}</span>
                  </div>

                  <h3 className="line-clamp-1 text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {product.title}
                  </h3>

                  <p className="line-clamp-2 text-xs text-zinc-400 leading-relaxed">
                    {descriptionText}
                  </p>
                </div>

                {/* Action Button */}
                <div className="pt-2">
                  <Link href={`/products/${productId}`}>
                    <Button className="w-full rounded-full bg-gradient-to-r from-sky-500 via-teal-500 to-emerald-500 bg-[length:200%_auto] hover:bg-right text-white font-semibold shadow-md transition-all duration-500">
                      <Eye className="mr-2 h-4 w-4" />
                      View Details
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};