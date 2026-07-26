"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Compass,
  Plus,
  Trash2,
  Eye,
  MapPin,
  DollarSign,
  Star,
  Users,
  Loader2,
  RefreshCw,
  Ticket,
  Calendar,
  Clock,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";
import { TTrip } from "@/types/product";

const BUTTON_GRADIENT_CLASS =
  "bg-gradient-to-r from-sky-500 via-teal-500 to-emerald-500 bg-[length:200%_auto] hover:bg-right text-white font-semibold px-6 py-3 rounded-full transition-all duration-500 shadow-md hover:shadow-lg";

const ALLOWED_ADMIN_EMAIL = "ibrik@ibrik.com";

export interface TBooking {
  id: string;
  userId: string;
  productId: string;
  image: string;
  name: string;
  price: number;
  timeInMonth: string;
  rating: number;
  shortDescription: string;
  createdAt?: string;
}

export default function DashboardPage() {
  const { user } = useAuth();

  const [trips, setTrips] = useState<TTrip[]>([]);
  const [userBookings, setUserBookings] = useState<TBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Check if current user is authorized admin
  const isAuthorizedAdmin = user?.email?.toLowerCase() === ALLOWED_ADMIN_EMAIL;
  const currentUserId = user?.id || user?._id || user?.email;

  // Fetch Destinations (Admin View)
  const fetchTrips = useCallback(async () => {
    try {
      const res = await fetch("/api/products");
      if (res.ok) {
        const data = await res.json();
        setTrips(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      console.error("Failed to load products:", err);
    }
  }, []);

  // Fetch Bookings for Current User
  const fetchUserBookings = useCallback(async () => {
    if (!currentUserId) return;
    try {
      const res = await fetch(`/api/bookings?userId=${encodeURIComponent(currentUserId)}`);
      if (res.ok) {
        const data = await res.json();
        setUserBookings(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      console.error("Failed to load user bookings:", err);
    }
  }, [currentUserId]);

  // Load initial data
  const loadDashboardData = useCallback(async () => {
    setLoading(true);
    if (isAuthorizedAdmin) {
      await fetchTrips();
    }
    await fetchUserBookings();
    setLoading(false);
  }, [isAuthorizedAdmin, fetchTrips, fetchUserBookings]);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  // Admin: Delete Destination Handler
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this trip destination?")) return;

    setDeletingId(id);
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setTrips((prev) => prev.filter((item) => (item.id || item._id) !== id));
      } else {
        alert("Failed to delete the trip.");
      }
    } catch (error) {
      console.error("Error deleting trip:", error);
    } finally {
      setDeletingId(null);
    }
  };

  // Stats Calculations
  const totalDestinations = trips.length;
  const avgPrice =
    totalDestinations > 0
      ? Math.round(trips.reduce((acc, t) => acc + (t.price || 0), 0) / totalDestinations)
      : 0;
  const featuredCount = trips.filter((t) => t.featured).length;

  const totalUserBookings = userBookings.length;
  const totalSpent = userBookings.reduce((acc, b) => acc + (b.price || 0), 0);

  return (
    <div className="w-full bg-zinc-950 min-h-screen text-white pt-36 pb-20 px-4">
      <div className="container max-w-7xl mx-auto space-y-8">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800/80 pb-6">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight flex items-center gap-2">
              <Compass className="h-8 w-8 text-emerald-400" />
              User Dashboard
            </h1>
            <p className="text-zinc-400 text-sm mt-1">
              Welcome back,{" "}
              <span className="text-emerald-400 font-semibold">
                {user?.name || user?.email || "Traveler"}
              </span>
              {" "} ({user?.email || "No Email Provided"})
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              onClick={loadDashboardData}
              className="border-zinc-800 bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white rounded-full"
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </Button>

            {/* Admin Add Product Button */}
            {isAuthorizedAdmin && (
              <Link href="/products/create">
                <Button className={BUTTON_GRADIENT_CLASS}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Destination
                </Button>
              </Link>
            )}
          </div>
        </div>

        {/* User / Overview Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-zinc-900 border-zinc-800 text-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                My Booked Trips
              </CardTitle>
              <Ticket className="h-5 w-5 text-emerald-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{totalUserBookings}</div>
              <p className="text-xs text-zinc-500 mt-1">Active tour reservations</p>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800 text-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                Total Expenditure
              </CardTitle>
              <DollarSign className="h-5 w-5 text-sky-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">${totalSpent}</div>
              <p className="text-xs text-zinc-500 mt-1">Total value of bookings</p>
            </CardContent>
          </Card>

          {isAuthorizedAdmin ? (
            <>
              <Card className="bg-zinc-900 border-zinc-800 text-white">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                    Total Packages
                  </CardTitle>
                  <MapPin className="h-5 w-5 text-amber-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{totalDestinations}</div>
                  <p className="text-xs text-zinc-500 mt-1">Avg Price: ${avgPrice}</p>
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
            </>
          ) : (
            <Card className="bg-zinc-900 border-zinc-800 text-white col-span-1 sm:col-span-2">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                  Account Details
                </CardTitle>
                <Users className="h-5 w-5 text-teal-400" />
              </CardHeader>
              <CardContent>
                <div className="text-base font-medium text-emerald-400 truncate">
                  {user?.name || "Verified Traveler"}
                </div>
                <p className="text-xs text-zinc-400 mt-1 truncate">
                  Email: {user?.email || "N/A"}
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* SECTION 1: MY BOOKINGS (Available to ALL signed-in users) */}
        <Card className="bg-zinc-900 border-zinc-800 text-white shadow-2xl">
          <CardHeader>
            <CardTitle className="text-xl font-bold flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Ticket className="h-5 w-5 text-emerald-400" />
                My Bookings ({userBookings.length})
              </span>
            </CardTitle>
          </CardHeader>

          <CardContent>
            {loading ? (
              <div className="py-12 text-center">
                <Loader2 className="h-8 w-8 animate-spin text-emerald-400 mx-auto" />
                <p className="mt-3 text-zinc-400 text-sm">Loading your bookings...</p>
              </div>
            ) : userBookings.length === 0 ? (
              <div className="py-12 text-center space-y-3">
                <Ticket className="h-10 w-10 text-zinc-600 mx-auto" />
                <p className="text-zinc-400">You haven&apos;t booked any destinations yet.</p>
                <Link href="/products">
                  <Button className={`${BUTTON_GRADIENT_CLASS} mt-2`}>
                    Explore Destinations
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {userBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="flex flex-col sm:flex-row items-start gap-4 p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 hover:border-zinc-700 transition-all"
                  >
                    <div className="relative h-28 w-full sm:w-28 shrink-0 rounded-lg overflow-hidden border border-zinc-800">
                      <Image
                        src={booking.image || "/desbanner2.jpg"}
                        alt={booking.name || "Trip"}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-1 space-y-1.5 w-full">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-white text-base line-clamp-1">
                          {booking.name}
                        </h3>
                        <span className="text-emerald-400 font-extrabold text-lg">
                          ${booking.price}
                        </span>
                      </div>

                      <p className="text-xs text-zinc-400 line-clamp-2">
                        {booking.shortDescription}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400 pt-1">
                        <span className="flex items-center gap-1 bg-zinc-900 px-2 py-1 rounded-md border border-zinc-800">
                          <Clock className="h-3.5 w-3.5 text-sky-400" />
                          {booking.timeInMonth || "1 Tour"}
                        </span>

                        <span className="flex items-center gap-1 bg-zinc-900 px-2 py-1 rounded-md border border-zinc-800 text-amber-400">
                          <Star className="h-3.5 w-3.5 fill-amber-400" />
                          {booking.rating || 5.0}
                        </span>

                        {booking.createdAt && (
                          <span className="flex items-center gap-1 bg-zinc-900 px-2 py-1 rounded-md border border-zinc-800 text-zinc-400">
                            <Calendar className="h-3.5 w-3.5 text-emerald-400" />
                            {new Date(booking.createdAt).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* SECTION 2: ALL DESTINATIONS MANAGEMENT (Admin Only) */}
        {isAuthorizedAdmin && (
          <Card className="bg-zinc-900 border-zinc-800 text-white shadow-2xl">
            <CardHeader>
              <CardTitle className="text-xl font-bold flex items-center justify-between">
                <span>Manage All Destinations ({trips.length})</span>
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
                        const tripId = trip.id || trip._id || "";
                        const imageSrc =
                          trip.images?.[0] ||
                          trip.image ||
                          "/desbanner2.jpg";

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
                              {trip.country || trip.category || "Global"}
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
        )}
      </div>
    </div>
  );
}