"use client";

import { useEffect, useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Star,
  Users,
  Heart,
  MapPin,
  Search,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TTrip } from "@/types/product";

const BUTTON_GRADIENT_CLASS =
  "bg-gradient-to-r from-sky-500 via-teal-500 to-emerald-500 bg-[length:200%_auto] hover:bg-right text-white font-semibold px-6 py-3 rounded-full transition-all duration-500 shadow-md hover:shadow-lg";

const ITEMS_PER_PAGE = 4;
// Fallback image URL - change to any existing public image if needed
const FALLBACK_IMAGE = "/desbanner2.jpg";

/**
 * Strictly returns a guaranteed non-empty string for Next.js <Image />
 */
const resolveImageSrc = (trip: any): string => {
  if (!trip) return FALLBACK_IMAGE;

  // 1. Check array of images
  if (Array.isArray(trip.images) && trip.images.length > 0) {
    const firstImg = trip.images[0];
    if (typeof firstImg === "string" && firstImg.trim() !== "") {
      return firstImg.trim();
    }
  }

  // 2. Check single image property
  if (typeof trip.image === "string" && trip.image.trim() !== "") {
    return trip.image.trim();
  }

  // 3. Fallback
  return FALLBACK_IMAGE;
};

export const DestinationsSection = () => {
  const [destinations, setDestinations] = useState<TTrip[]>([]);
  const [loading, setLoading] = useState(true);

  // --- Filter & Search & Sort States ---
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [maxPrice, setMaxPrice] = useState<number>(5000);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<string>("featured");

  // --- Pagination State ---
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    async function fetchDestinations() {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        // Ensure data is array and filter out null/undefined entries
        const validData = Array.isArray(data)
          ? data.filter((item) => item && typeof item === "object")
          : [];
        setDestinations(validData);
      } catch (error) {
        console.error("Failed to load destinations:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchDestinations();
  }, []);

  // --- Extract Unique Categories Dynamically ---
  const categories = useMemo(() => {
    const cats = new Set<string>();
    destinations.forEach((item: any) => {
      if (typeof item?.category === "string" && item.category.trim() !== "") {
        cats.add(item.category.trim());
      }
    });
    return Array.from(cats);
  }, [destinations]);

  // --- Filtering & Sorting Logic ---
  const filteredAndSortedDestinations = useMemo(() => {
    return destinations
      .filter((trip: any) => {
        if (!trip) return false;

        const titleStr = typeof trip.title === "string" ? trip.title : "";
        const descStr =
          typeof trip.shortDescription === "string"
            ? trip.shortDescription
            : typeof trip.fullDescription === "string"
            ? trip.fullDescription
            : typeof trip.description === "string"
            ? trip.description
            : "";

        const titleMatch = titleStr
          .toLowerCase()
          .includes(searchQuery.toLowerCase());
        const descMatch = descStr
          .toLowerCase()
          .includes(searchQuery.toLowerCase());
        const matchesSearch = titleMatch || descMatch;

        const matchesCategory =
          selectedCategory === "all" || trip.category === selectedCategory;

        const tripPrice = Number(trip.price) || 0;
        const matchesPrice = tripPrice <= maxPrice;

        const tripRating = Number(trip.rating) || 5.0;
        const matchesRating = tripRating >= minRating;

        return matchesSearch && matchesCategory && matchesPrice && matchesRating;
      })
      .sort((a: any, b: any) => {
        const priceA = Number(a?.price) || 0;
        const priceB = Number(b?.price) || 0;
        const ratingA = Number(a?.rating) || 0;
        const ratingB = Number(b?.rating) || 0;

        if (sortBy === "price-asc") return priceA - priceB;
        if (sortBy === "price-desc") return priceB - priceA;
        if (sortBy === "rating-desc") return ratingB - ratingA;
        return 0;
      });
  }, [destinations, searchQuery, selectedCategory, maxPrice, minRating, sortBy]);

  // --- Reset Pagination when filters change ---
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, maxPrice, minRating, sortBy]);

  // --- Pagination Calculation ---
  const totalPages = Math.max(
    1,
    Math.ceil(filteredAndSortedDestinations.length / ITEMS_PER_PAGE)
  );

  const paginatedDestinations = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredAndSortedDestinations.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredAndSortedDestinations, currentPage]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setMaxPrice(5000);
    setMinRating(0);
    setSortBy("featured");
    setCurrentPage(1);
  };

  return (
    <div className="w-full bg-zinc-950 min-h-screen text-white pb-20">
      {/* 1. HERO BANNER SECTION */}
      <section className="relative w-full h-[380px] sm:h-[450px] flex items-center justify-center text-center overflow-hidden">
        <Image
          src="/desbanner2.jpg"
          alt="Destinations Banner"
          fill
          priority
          className="object-cover object-center brightness-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-zinc-950" />

        <div className="relative z-10 max-w-4xl px-4 space-y-3">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white drop-shadow-md">
            Destinations List
          </h1>
          <p className="text-base sm:text-xl font-serif italic text-zinc-200 tracking-wide drop-shadow">
            Redefine your journey with curated travel and tour experiences.
          </p>

          <div className="pt-4 flex justify-center">
            {/* <Link href="/products/create">
              <Button className={BUTTON_GRADIENT_CLASS}>
                <span>Create New Destination</span>
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link> */}
          </div>
        </div>
      </section>

      {/* 2. EXPLORE, SEARCH & FILTER CONTROL PANEL */}
      <main className="container max-w-6xl mx-auto px-4 mt-8">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 md:p-6 mb-10 shadow-xl space-y-5">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
              <Input
                type="text"
                placeholder="Search by location or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-zinc-950 border-zinc-800 text-white placeholder:text-zinc-500 focus-visible:ring-emerald-500 h-11 rounded-xl"
              />
            </div>

            <div className="w-full md:w-56 shrink-0">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 text-zinc-200 text-sm rounded-xl px-3.5 h-11 focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
              >
                <option value="featured">Sort by: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Rating: Highest First</option>
              </select>
            </div>
          </div>

          <hr className="border-zinc-800" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-400">Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 text-zinc-200 text-sm rounded-xl px-3 h-10 focus:outline-none focus:border-emerald-500 cursor-pointer"
              >
                <option value="all">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-zinc-400 font-medium">
                <span>Max Price</span>
                <span className="text-emerald-400 font-semibold">${maxPrice}</span>
              </div>
              <input
                type="range"
                min="100"
                max="5000"
                step="100"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-emerald-500 bg-zinc-950 cursor-pointer h-2 rounded-lg"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-400">Minimum Rating</label>
              <select
                value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
                className="w-full bg-zinc-950 border border-zinc-800 text-zinc-200 text-sm rounded-xl px-3 h-10 focus:outline-none focus:border-emerald-500 cursor-pointer"
              >
                <option value={0}>Any Rating</option>
                <option value={4.0}>4.0+ Stars</option>
                <option value={4.5}>4.5+ Stars</option>
                <option value={4.8}>4.8+ Stars</option>
              </select>
            </div>

            <div>
              <Button
                variant="outline"
                onClick={handleResetFilters}
                className="w-full border-zinc-800 bg-zinc-950 hover:bg-zinc-800 text-zinc-300 hover:text-white h-10 rounded-xl flex items-center justify-center gap-2 text-xs"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Filters</span>
              </Button>
            </div>
          </div>
        </div>

        {/* 3. DESTINATIONS LIST DISPLAY */}
        {loading ? (
          <div className="py-20 text-center">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-emerald-500 border-r-transparent" />
            <p className="mt-4 text-zinc-400 text-sm">Loading destinations...</p>
          </div>
        ) : filteredAndSortedDestinations.length === 0 ? (
          <div className="text-center py-20 bg-zinc-900/50 rounded-2xl border border-zinc-800 space-y-3">
            <MapPin className="h-10 w-10 mx-auto text-emerald-400" />
            <p className="text-zinc-300 font-medium text-lg">No matching destinations found.</p>
            <p className="text-zinc-500 text-sm">Try adjusting your search criteria or reset filters.</p>
            <Button
              onClick={handleResetFilters}
              variant="link"
              className="text-emerald-400 hover:underline"
            >
              Clear all filters
            </Button>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="grid gap-8 grid-cols-1">
              {paginatedDestinations.map((trip: any, index: number) => {
                // Guaranteed string image extraction
                const imageSrc = resolveImageSrc(trip);

                const title =
                  typeof trip?.title === "string" && trip.title.trim() !== ""
                    ? trip.title
                    : "Untitled Destination";

                const rating = Number(trip?.rating) || 5.0;
                const description =
                  trip?.shortDescription ||
                  trip?.fullDescription ||
                  trip?.description ||
                  "No description provided.";
                const price = Number(trip?.price) || 0;
                const durationDays = Number(trip?.durationDays) || 7;

                // Guaranteed non-empty Link destination URL
                const rawId = trip?._id || trip?.id || index;
                const targetHref = `/products/${encodeURIComponent(String(rawId))}`;

                return (
                  <div
                    key={`trip-${rawId}-${index}`}
                    className="group flex flex-col md:flex-row bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-700 transition-all shadow-xl"
                  >
                    {/* Left Image */}
                    <div className="relative w-full md:w-5/12 h-64 md:h-auto min-h-[260px] overflow-hidden shrink-0">
                      <Image
                        src={imageSrc}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Right Content */}
                    <div className="flex-1 p-6 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <h3 className="text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                            {title}
                          </h3>
                          <div className="flex items-center gap-1 bg-amber-400/10 text-amber-400 px-2.5 py-1 rounded-full border border-amber-400/20 text-xs font-semibold shrink-0">
                            <Star className="h-3.5 w-3.5 fill-amber-400" />
                            <span>{rating} Superb</span>
                          </div>
                        </div>

                        <p className="mt-3 text-sm text-zinc-400 line-clamp-3 leading-relaxed">
                          {description}
                        </p>
                      </div>

                      <div className="space-y-4 pt-2 border-t border-zinc-800">
                        <div className="flex items-baseline gap-1">
                          <span className="text-2xl font-extrabold text-emerald-400">
                            ${price}
                          </span>
                          <span className="text-xs text-zinc-400 font-medium">
                            / per person
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-zinc-300 bg-zinc-800/60 p-3 rounded-lg border border-zinc-700/50">
                          <div className="flex items-center gap-1.5">
                            <Clock className="h-4 w-4 text-sky-400" />
                            <span>{durationDays} Days</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Users className="h-4 w-4 text-emerald-400" />
                            <span>Small Groups</span>
                          </div>
                          {trip?.featured && (
                            <div className="flex items-center gap-1.5 text-rose-400 ml-auto">
                              <Heart className="h-4 w-4 fill-rose-400" />
                              <span>Popular</span>
                            </div>
                          )}
                        </div>

                        {/* Safe Link Tag */}
                        <Link href={targetHref} className="block pt-1">
                          <Button className={`w-full ${BUTTON_GRADIENT_CLASS}`}>
                            <span>View Details</span>
                            <ArrowRight className="h-4 w-4 ml-2" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 4. PAGINATION CONTROLS */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 pt-6">
                <Button
                  variant="outline"
                  size="icon"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((prev) => prev - 1)}
                  className="border-zinc-800 bg-zinc-900 text-white disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <Button
                    key={`page-${pageNum}`}
                    onClick={() => setCurrentPage(pageNum)}
                    className={
                      pageNum === currentPage
                        ? BUTTON_GRADIENT_CLASS + " !px-4 !py-2 h-10 min-w-10"
                        : "bg-zinc-900 border border-zinc-800 text-zinc-300 hover:bg-zinc-800 hover:text-white h-10 min-w-10 rounded-full"
                    }
                  >
                    {pageNum}
                  </Button>
                ))}

                <Button
                  variant="outline"
                  size="icon"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((prev) => prev + 1)}
                  className="border-zinc-800 bg-zinc-900 text-white disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default DestinationsSection;