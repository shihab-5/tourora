"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Compass,
  Ticket,
  DollarSign,
  Star,
  Users,
  Loader2,
  RefreshCw,
  Calendar,
  Clock,
  MapPin,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";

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
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [userBookings, setUserBookings] = useState<TBooking[]>([]);
  const [loading, setLoading] = useState(true);

  const isAuthorizedAdmin =
    user?.email?.toLowerCase() === ALLOWED_ADMIN_EMAIL.toLowerCase();

  const currentUserId = user?.userId || user?.email;

  // Security Check: Redirect admin away from customer dashboard to admin portal
  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        router.push("/login?callbackUrl=/dashboard");
      } else if (isAuthorizedAdmin) {
        router.push("/admin");
      }
    }
  }, [user, authLoading, isAuthorizedAdmin, router]);

  // Fetch Bookings for Current Customer User
  const fetchUserBookings = useCallback(async () => {
    if (!currentUserId) return;
    setLoading(true);
    try {
      const res = await fetch(
        `/api/bookings?userId=${encodeURIComponent(currentUserId)}`
      );
      if (res.ok) {
        const data = await res.json();
        setUserBookings(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      console.error("Failed to load user bookings:", err);
    } finally {
      setLoading(false);
    }
  }, [currentUserId]);

  useEffect(() => {
    if (user && !isAuthorizedAdmin) {
      fetchUserBookings();
    }
  }, [user, isAuthorizedAdmin, fetchUserBookings]);

  if (authLoading || (user && isAuthorizedAdmin)) {
    return (
      <div className="w-full bg-zinc-950 min-h-screen text-white flex items-center justify-center pt-24">
        <div className="text-center space-y-3">
          <Loader2 className="h-10 w-10 animate-spin text-emerald-400 mx-auto" />
          <p className="text-zinc-400 text-sm">Loading Traveler Dashboard...</p>
        </div>
      </div>
    );
  }

  // Customer Stats Calculations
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
              Traveler Dashboard
            </h1>
            <p className="text-zinc-400 text-sm mt-1">
              Welcome back,{" "}
              <span className="text-emerald-400 font-semibold">
                {user?.email || "Traveler"}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              onClick={fetchUserBookings}
              className="border-zinc-800 bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white rounded-full"
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </Button>

            <Link href="/products">
              <Button className={BUTTON_GRADIENT_CLASS}>
                <MapPin className="h-4 w-4 mr-2" />
                Browse Destinations
              </Button>
            </Link>
          </div>
        </div>

        {/* Customer Overview Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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

          <Card className="bg-zinc-900 border-zinc-800 text-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                Account Status
              </CardTitle>
              <Users className="h-5 w-5 text-teal-400" />
            </CardHeader>
            <CardContent>
              <div className="text-base font-medium text-emerald-400 truncate">
                Verified Traveler
              </div>
              <p className="text-xs text-zinc-400 mt-1 truncate">
                {user?.email || "N/A"}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* MY BOOKINGS LIST */}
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
      </div>
    </div>
  );
}