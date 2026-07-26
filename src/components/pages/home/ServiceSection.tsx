"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Flag, Plane, Star } from "lucide-react";

export default function ServiceSection() {
  return (
    <div className="w-full max-w-6xl mx-auto p-4 grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
      {/* Left Promo Banner */}
<div className="md:col-span-5 relative rounded-xl overflow-hidden min-h-[280px] flex flex-col justify-between p-8 text-white shadow-md group">        {/* Background Image with Overlay */}
        <Image
          src="https://images.unsplash.com/photo-1741089143242-b4580be36d17?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Travel Promo Background"
          fill
className="object-cover transition-transform duration-500 group-hover:scale-105"          
priority/>

        {/* Banner Content */}
        <div className="relative z-10 space-y-2">
          <p className="font-serif italic text-lg sm:text-xl tracking-wide text-blue-100">
            Savings worldwide
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-blue-700/60 inline-block px-3 py-1 rounded">
      20% Off
    </h2>

    <div>
      <span className="text-xl sm:text-2xl font-bold tracking-wide bg-blue-800/80 px-3 py-1 rounded inline-block mt-1">
        Discover Great Deal
      </span>
    </div>
        </div>

        {/* Banner Button */}
        <div className="relative z-10 pt-4">
          <Button
            asChild
            className="bg-emerald-500 hover:bg-emerald-600 text-white font-medium px-6 py-2 rounded-md shadow-sm transition-all"
          >
            <Link href="/trips/bali">View This Trip</Link>
          </Button>
        </div>
      </div>

      {/* Right Package Card */}
      <Card className="md:col-span-7 flex flex-col sm:flex-row overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm bg-white dark:bg-slate-900 rounded-xl">
        {/* Package Image */}
        <div className="relative sm:w-2/5 min-h-[220px] sm:min-h-full">
          <Image
            src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Serenity Exploration Trip"
            fill
            className="object-cover"
          />
          {/* Popular Badge */}
          <div className="absolute top-3 left-3 z-10">
            <Badge className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1 font-medium text-xs rounded-r-full rounded-l-sm shadow-sm border-none">
              Popular
            </Badge>
          </div>
        </div>

        {/* Package Details */}
        <div className="sm:w-3/5 p-5 sm:p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            {/* Rating Stars */}
            <div className="flex items-center gap-1 text-slate-300">
              {[...Array(5)].map((_, index) => (
                <Star key={index} className="w-3.5 h-3.5 fill-current" />
              ))}
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium ml-1">
                (0)
              </span>
            </div>

            {/* Title */}
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50 leading-snug">
              Discover Serenity, Exploration, And Enlightenment.
            </h3>

            {/* Meta Info Icons */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs font-medium text-slate-500 dark:text-slate-400 pt-1">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>1 Week</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>4 Location</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Flag className="w-3.5 h-3.5 text-slate-400" />
                <span>1 Countries</span>
              </div>
            </div>
          </div>

          <hr className="border-slate-100 dark:border-slate-800" />

          {/* Pricing and Action */}
          <div className="flex items-end justify-between gap-2 pt-1">
            <div className="flex flex-col">
              <span className="text-[11px] text-slate-400 font-medium">
                Starting From:
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-emerald-600 dark:text-emerald-500">
                  $340
                </span>
                <span className="text-sm font-medium text-slate-400 line-through">
                  $450
                </span>
              </div>
            </div>

            {/* CTA Button */}
            <Button
              asChild
              className="bg-emerald-500 hover:bg-emerald-600 text-white gap-2 px-2 py-6 font-medium text-center text-xs sm:text-sm rounded-md shadow-sm"
            >
              <Link href="/products">
                <span>View All Package</span>
                <Plane className="w-4 h-4 rotate-45" />
              </Link>
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}