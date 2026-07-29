"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import {
  Star,
  Clock,
  MapPin,
  Calendar,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ShieldCheck,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { TTrip } from "@/types/product";
import { useAuth } from "@/hooks/useAuth";

const BUTTON_GRADIENT_CLASS =
  "bg-gradient-to-r from-sky-500 via-teal-500 to-emerald-500 bg-[length:200%_auto] hover:bg-right text-white font-semibold px-6 py-3 rounded-full transition-all duration-500 shadow-md hover:shadow-lg";

const FALLBACK_IMAGE = "/desbanner2.jpg";

export default function TripDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const id = params?.id as string;

  const [trip, setTrip] = useState<TTrip | null>(null);
  const [selectedImage, setSelectedImage] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push(`/login?callbackUrl=/products/${id}`);
    }
  }, [user, authLoading, router, id]);

  useEffect(() => {
    async function fetchTrip() {
      try {
        if (!id) return;
        const res = await fetch(`/api/products/${id}`);

        if (!res.ok) {
          throw new Error("Failed to fetch destination details");
        }

        const data = await res.json();
        setTrip(data);

        // Safely set default active image
        const initialImg =
          Array.isArray(data?.images) && data.images[0]
            ? data.images[0]
            : data?.image || FALLBACK_IMAGE;
        setSelectedImage(initialImg);
      } catch (error) {
        console.error("Error loading trip details:", error);
      } finally {
        setLoading(false);
      }
    }

    if (user) {
      fetchTrip();
    }
  }, [id, user]);

  // Extract media gallery safely
  const galleryImages: string[] =
    Array.isArray(trip?.images) && trip.images.length > 0
      ? trip.images
      : typeof (trip as any)?.image === "string" && (trip as any).image.trim() !== ""
      ? [(trip as any).image]
      : [FALLBACK_IMAGE];

  const mainImageSrc = selectedImage || galleryImages[0] || FALLBACK_IMAGE;
  const rating = Number(trip?.rating) || 5.0;
  const reviewCount = trip?.reviewCount ?? 24;
  const price = trip?.price ?? 0;
  const durationDays = trip?.durationDays ?? 7;
  const description =
    trip?.fullDescription || trip?.shortDescription || (trip as any)?.description || "No description provided.";

  // Handle Booking Action
  const handleBooking = async () => {
    if (!user) {
      alert("Please sign in to book a tour.");
      router.push("/login");
      return;
    }

    if (!trip) return;

    setBookingLoading(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.userId ||  user.email,
          productId: trip._id || id,
          image: mainImageSrc,
          name: trip.title,
          price: price,
          timeInMonth: trip.durationDays ? `${trip.durationDays} Days` : "1 Month",
          rating: rating,
          shortDescription: trip.shortDescription || description.slice(0, 150),
        }),
      });

      if (res.ok) {
        alert("Trip booked successfully!");
      } else {
        const errData = await res.json();
        alert(errData.error || "Failed to complete booking.");
      }
    } catch (error) {
      console.error("Booking error:", error);
      alert("An error occurred while booking. Please try again.");
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center text-white">
        <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-emerald-500 border-r-transparent" />
        <p className="mt-4 text-zinc-400 text-sm">Loading destination details...</p>
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center text-white space-y-4">
        <MapPin className="h-12 w-12 text-emerald-400" />
        <h2 className="text-2xl font-bold">Destination Not Found</h2>
        <p className="text-zinc-400">The destination you are looking for does not exist or has been removed.</p>
      </div>
    );
  }

  return (
    <div className="w-full bg-zinc-950 min-h-screen text-white pb-20 pt-36">
      <main className="container max-w-6xl mx-auto px-4 space-y-12">
        {/* 1. TOP HEADER & GALLERY SECTION */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Image & Thumbnails Gallery */}
          <div className="lg:col-span-7 space-y-4">
            {/* Main Featured Image */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-2xl">
              <Image
                src={mainImageSrc}
                alt={trip.title || "Destination"}
                fill
                priority
                className="object-cover transition-all duration-300"
              />
            </div>

            {/* Thumbnail Gallery Row */}
            {galleryImages.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {galleryImages.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(imgUrl)}
                    className={`relative h-20 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                      mainImageSrc === imgUrl
                        ? "border-emerald-500 scale-105"
                        : "border-zinc-800 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={imgUrl}
                      alt={`Thumbnail ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Overview & Booking Card */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              {/* Region & Location Badge */}
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                <MapPin className="h-4 w-4" />
                <span>
                  {trip.city ? `${trip.city}, ` : ""}
                  {trip.country || "Global"} {trip.region ? `(${trip.region})` : ""}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {trip.title}
              </h1>

              {/* Rating & Reviews */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 bg-amber-400/10 text-amber-400 px-3 py-1 rounded-full border border-amber-400/20 text-xs font-bold">
                  <Star className="h-4 w-4 fill-amber-400" />
                  <span>{rating}</span>
                </div>
                <span className="text-sm text-zinc-400 font-medium">
                  ({reviewCount} customer reviews)
                </span>
              </div>

              {/* Quick Meta Pills */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 p-3 rounded-xl">
                  <Clock className="h-5 w-5 text-sky-400" />
                  <div>
                    <p className="text-[10px] text-zinc-500 uppercase font-semibold">Duration</p>
                    <p className="text-sm font-bold text-zinc-200">{durationDays} Days / {durationDays - 1} Nights</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 p-3 rounded-xl">
                  <ShieldCheck className="h-5 w-5 text-emerald-400" />
                  <div>
                    <p className="text-[10px] text-zinc-500 uppercase font-semibold">Guaranteed</p>
                    <p className="text-sm font-bold text-zinc-200">Instant Booking</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Price & Action Box */}
            <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl space-y-4 shadow-xl">
              <div className="flex items-baseline justify-between">
                <div>
                  <p className="text-xs text-zinc-400 font-medium">Price per person</p>
                  <p className="text-3xl font-extrabold text-emerald-400">${price}</p>
                </div>
                {trip.featured && (
                  <span className="bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold px-3 py-1 rounded-full">
                    Top Choice
                  </span>
                )}
              </div>

              <Button
                onClick={handleBooking}
                disabled={bookingLoading}
                className={`w-full ${BUTTON_GRADIENT_CLASS}`}
              >
                {bookingLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    <span>Booking...</span>
                  </>
                ) : (
                  <>
                    <span>Book This Tour</span>
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>

        <hr className="border-zinc-800" />

        {/* 2. DESCRIPTION & OVERVIEW SECTION */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white">Overview</h2>
          <p className="text-zinc-300 leading-relaxed text-base whitespace-pre-line">
            {description}
          </p>
        </section>

        {/* 3. INCLUDED & EXCLUDED SPECIFICATIONS */}
        {(trip.included?.length || trip.excluded?.length) && (
          <section className="grid md:grid-cols-2 gap-6 bg-zinc-900/60 border border-zinc-800 p-6 rounded-2xl">
            {/* Included */}
            {trip.included && trip.included.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-emerald-400 flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5" /> What&apos;s Included
                </h3>
                <ul className="space-y-2 text-sm text-zinc-300">
                  {trip.included.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-emerald-500 font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Excluded */}
            {trip.excluded && trip.excluded.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-rose-400 flex items-center gap-2">
                  <XCircle className="h-5 w-5" /> What&apos;s Excluded
                </h3>
                <ul className="space-y-2 text-sm text-zinc-300">
                  {trip.excluded.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-rose-500 font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}

        {/* 4. ITINERARY SECTION */}
        {trip.itinerary && trip.itinerary.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Trip Itinerary</h2>
            <div className="space-y-4">
              {trip.itinerary.map((dayItem) => (
                <div
                  key={dayItem.day}
                  className="bg-zinc-900 border border-zinc-800 p-5 rounded-xl space-y-2"
                >
                  <div className="flex items-center gap-3">
                    <span className="bg-emerald-500/10 text-emerald-400 font-bold px-3 py-1 rounded-lg border border-emerald-500/20 text-xs">
                      Day {dayItem.day}
                    </span>
                    <h3 className="text-lg font-semibold text-white">{dayItem.title}</h3>
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed pl-1">
                    {dayItem.details}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 5. AVAILABLE START DATES */}
        {trip.startDates && trip.startDates.length > 0 && (
          <section className="space-y-4 bg-zinc-900/40 border border-zinc-800/80 p-6 rounded-2xl">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Calendar className="h-5 w-5 text-sky-400" /> Upcoming Departure Dates
            </h2>
            <div className="flex flex-wrap gap-3">
              {trip.startDates.map((date, idx) => (
                <span
                  key={idx}
                  className="bg-zinc-800 text-zinc-200 text-xs font-semibold px-4 py-2 rounded-xl border border-zinc-700"
                >
                  {date}
                </span>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}