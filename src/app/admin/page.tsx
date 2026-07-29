"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Compass,
  Plus,
  Trash2,
  Eye,
  MapPin,
  Star,
  Users,
  Loader2,
  RefreshCw,
  ShieldCheck,
  Package,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";
import { TTrip } from "@/types/product";

const BUTTON_GRADIENT_CLASS =
  "bg-gradient-to-r from-sky-500 via-teal-500 to-emerald-500 bg-[length:200%_auto] hover:bg-right text-white font-semibold px-6 py-3 rounded-full transition-all duration-500 shadow-md hover:shadow-lg";

const ALLOWED_ADMIN_EMAIL = "ibrik@ibrik.com";

export default function AdminPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [trips, setTrips] = useState<TTrip[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const isAuthorizedAdmin =
    user?.email?.toLowerCase() === ALLOWED_ADMIN_EMAIL.toLowerCase();

  // Redirect non-admin users away from admin dashboard
  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        router.push("/login?callbackUrl=/admin");
      } else if (!isAuthorizedAdmin) {
        router.push("/dashboard");
      }
    }
  }, [user, authLoading, isAuthorizedAdmin, router]);

  // Fetch Destinations for Admin View
  const fetchTrips = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/products");
      if (res.ok) {
        const data = await res.json();
        setTrips(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      console.error("Failed to load products:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAuthorizedAdmin) {
      fetchTrips();
    }
  }, [isAuthorizedAdmin, fetchTrips]);

  // Delete Destination Handler
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this trip destination?")) return;

    setDeletingId(id);
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setTrips((prev) => prev.filter((item) => item._id !== id));
      } else {
        alert("Failed to delete the trip.");
      }
    } catch (error) {
      console.error("Error deleting trip:", error);
    } finally {
      setDeletingId(null);
    }
  };

  if (authLoading || (user && !isAuthorizedAdmin)) {
    return (
      <div className="w-full bg-zinc-950 min-h-screen text-white flex items-center justify-center pt-24">
        <div className="text-center space-y-3">
          <Loader2 className="h-10 w-10 animate-spin text-emerald-400 mx-auto" />
          <p className="text-zinc-400 text-sm">Verifying Admin Permissions...</p>
        </div>
      </div>
    );
  }

  // Stats Calculations
  const totalDestinations = trips.length;
  const avgPrice =
    totalDestinations > 0
      ? Math.round(
          trips.reduce((acc, t) => acc + (t.price || 0), 0) / totalDestinations
        )
      : 0;
  const featuredCount = trips.filter((t) => t.featured).length;

  return (
    <div className="w-full bg-zinc-950 min-h-screen text-white pt-36 pb-20 px-4">
      <div className="container max-w-7xl mx-auto space-y-8">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800/80 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-widest mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              Admin Portal ({ALLOWED_ADMIN_EMAIL})
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight flex items-center gap-2">
              <Compass className="h-8 w-8 text-emerald-400" />
              Tourora Admin Control Panel
            </h1>
            <p className="text-zinc-400 text-sm mt-1">
              Manage tour packages, add new destinations, and oversee catalog metrics.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              onClick={fetchTrips}
              className="border-zinc-800 bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white rounded-full"
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </Button>

            <Link href="/products/create">
              <Button className={BUTTON_GRADIENT_CLASS}>
                <Plus className="h-4 w-4 mr-2" />
                Add New Destination
              </Button>
            </Link>
          </div>
        </div>

        {/* Overview Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="bg-zinc-900 border-zinc-800 text-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                Total Tour Packages
              </CardTitle>
              <MapPin className="h-5 w-5 text-amber-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{totalDestinations}</div>
              <p className="text-xs text-zinc-500 mt-1">Active items in store</p>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800 text-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                Average Package Price
              </CardTitle>
              <Package className="h-5 w-5 text-sky-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">${avgPrice}</div>
              <p className="text-xs text-zinc-500 mt-1">Per traveler booking</p>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800 text-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                Featured Trips
              </CardTitle>
              <Star className="h-5 w-5 text-teal-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{featuredCount}</div>
              <p className="text-xs text-zinc-500 mt-1">Promoted on homepage</p>
            </CardContent>
          </Card>
        </div>

        {/* ALL DESTINATIONS MANAGEMENT TABLE */}
        <Card className="bg-zinc-900 border-zinc-800 text-white shadow-2xl">
          <CardHeader>
            <CardTitle className="text-xl font-bold flex items-center justify-between">
              <span>Manage All Tour Destinations ({trips.length})</span>
            </CardTitle>
          </CardHeader>

          <CardContent>
            {loading ? (
              <div className="py-16 text-center">
                <Loader2 className="h-8 w-8 animate-spin text-emerald-400 mx-auto" />
                <p className="mt-3 text-zinc-400 text-sm">Loading destinations...</p>
              </div>
            ) : trips.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <MapPin className="h-10 w-10 text-zinc-600 mx-auto" />
                <p className="text-zinc-400">No trip destinations found.</p>
                <Link href="/products/create">
                  <Button className={BUTTON_GRADIENT_CLASS}>Create First Trip</Button>
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-zinc-800 text-xs font-semibold uppercase text-zinc-400 bg-zinc-950/50">
                    <tr>
                      <th className="py-3 px-4">Destination</th>
                      <th className="py-3 px-4">Region / Country</th>
                      <th className="py-3 px-4">Price</th>
                      <th className="py-3 px-4">Rating</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800">
                    {trips.map((trip) => {
                      const tripId = trip._id || "";
                      const imageSrc =
                        trip.images?.[0] || "/desbanner2.jpg";

                      return (
                        <tr key={tripId} className="hover:bg-zinc-800/40 transition-colors">
                          {/* Image & Title */}
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <div className="relative h-12 w-12 rounded-lg overflow-hidden shrink-0 border border-zinc-800 bg-zinc-950">
                                <Image
                                  src={imageSrc}
                                  alt={trip.title || "Trip"}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                              <div>
                                <p className="font-semibold text-white line-clamp-1">
                                  {trip.title}
                                </p>
                                <p className="text-xs text-zinc-400">
                                  {trip.durationDays || 7} Days Tour
                                </p>
                              </div>
                            </div>
                          </td>

                          {/* Location */}
                          <td className="py-3 px-4 text-zinc-300">
                            {trip.country || "Global"}
                            {trip.region ? ` (${trip.region})` : ""}
                          </td>

                          {/* Price */}
                          <td className="py-3 px-4 font-bold text-emerald-400">
                            ${trip.price}
                          </td>

                          {/* Rating */}
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-1 text-amber-400">
                              <Star className="h-3.5 w-3.5 fill-amber-400" />
                              <span className="text-xs font-semibold">
                                {trip.rating || 5.0}
                              </span>
                            </div>
                          </td>

                          {/* Actions */}
                          <td className="py-3 px-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Link href={`/products/${tripId}`}>
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  title="View Details"
                                  className="h-8 w-8 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-full"
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                              </Link>

                              <Button
                                size="icon"
                                variant="ghost"
                                title="Delete Trip"
                                disabled={deletingId === tripId}
                                onClick={() => handleDelete(tripId)}
                                className="h-8 w-8 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-full"
                              >
                                {deletingId === tripId ? (
                                  <Loader2 className="h-4 w-4 animate-spin" />
                                ) : (
                                  <Trash2 className="h-4 w-4" />
                                )}
                              </Button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
