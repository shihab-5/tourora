"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { ArrowLeft, Compass, Home, MapPinOff, Search } from "lucide-react";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4 relative overflow-hidden">
      {/* Background Decorative Blur Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-slate-300/20 dark:bg-slate-800/20 rounded-full blur-2xl pointer-events-none" />

      <Card className="max-w-md w-full text-center border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm shadow-xl relative z-10">
        <CardHeader className="space-y-4 pb-2">
          {/* Animated/Styled Badge Icon */}
          <div className="mx-auto w-20 h-20 rounded-full bg-primary/10 text-primary flex items-center justify-center animate-pulse">
            <Compass className="w-10 h-10" />
          </div>

          <div className="space-y-1">
            <span className="text-xs font-semibold tracking-wider text-primary uppercase">
              Error 404
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
              Page Not Found
            </h1>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            It looks like you&apos;ve wandered off the beaten path. The page or destination you are looking for doesn&apos;t exist or has been moved.
          </p>

          <div className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800/60 flex items-center justify-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <MapPinOff className="w-4 h-4 text-slate-400" />
            <span>Lost route coordinates: /unknown-destination</span>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col sm:flex-row gap-2 pt-2">
          {/* Go Back Button */}
          <Button
            variant="outline"
            className="w-full gap-2 border-slate-300 dark:border-slate-700"
            onClick={() => router.back()}
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </Button>

          {/* Home Button */}
          <Button asChild className="w-full gap-2">
            <Link href="/">
              <Home className="w-4 h-4" />
              Back to Home
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}