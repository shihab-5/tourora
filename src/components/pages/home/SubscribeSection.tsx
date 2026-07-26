"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send } from "lucide-react";

export default function SubscribeSection() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    alert(`Subscribed with: ${email}`);
    setEmail("");
  };

  return (
    <section className="w-full max-w-6xl mx-auto p-4 grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Left Promo Card - isolate creates a isolated stacking context */}
      <div className="relative isolate rounded-2xl overflow-hidden min-h-[320px] sm:min-h-[360px] flex flex-col justify-between p-8 text-white shadow-md">
        {/* Background Image - set to z-0 so it stays inside card */}
        <Image
          src="https://images.unsplash.com/photo-1484910292437-025e5d13ce87?q=80&w=1214&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Discover Special Deals"
          fill
          className="object-cover object-center z-0"
          priority
        />
        
        {/* Gradient Overlay - set to z-10 above image, below text */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10 pointer-events-none" />

        {/* Content Top - set to z-20 above overlay */}
        <div className="space-y-3 max-w-md relative z-20">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-serif">
            Discover Special Deals!
          </h2>
          <p className="text-sm sm:text-base text-slate-200 font-medium">
            Make sure to check out these special promotions
          </p>
        </div>

        {/* Action Button Bottom - set to z-20 above overlay */}
        <div className="pt-6 relative z-20">
          <Button
            asChild
            className="bg-white/20 hover:bg-white/30 text-white font-semibold border border-white/30 backdrop-blur-md px-7 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-sm active:scale-95"
          >
            <Link href="/trips">See Tours</Link>
          </Button>
        </div>
      </div>

      {/* Right Newsletter Card */}
      <div className="bg-slate-100 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800 rounded-2xl min-h-[320px] sm:min-h-[360px] flex flex-col justify-center p-8 sm:p-10 shadow-sm">
        <div className="space-y-3 max-w-md">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight font-serif">
            Don&apos;t miss a thing
          </h2>
          <div className="space-y-1 text-slate-500 dark:text-slate-400 text-sm sm:text-base">
            <p>Get update to special deals and exclusive offers.</p>
            <p className="font-medium text-slate-600 dark:text-slate-300">
              Sign up to our newsletter!
            </p>
          </div>
        </div>

        {/* Subscription Form Input */}
        <form onSubmit={handleSubscribe} className="mt-8 relative w-full">
          <div className="relative flex items-center bg-white dark:bg-slate-950 rounded-full shadow-sm p-1.5 border border-slate-200 dark:border-slate-800 focus-within:ring-2 focus-within:ring-blue-500/20">
            <div className="pl-4 pr-2 text-slate-400">
              <Send className="w-4 h-4 -rotate-45" />
            </div>
            <Input
              type="email"
              placeholder="Your Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="border-none shadow-none bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 h-10 px-0"
            />
            <Button
              type="submit"
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold uppercase text-xs tracking-wider px-7 py-5 rounded-full shadow-md hover:shadow-blue-500/20 transition-all duration-300 shrink-0 ml-2 hover:scale-105 active:scale-95"
            >
              Subscribe
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}