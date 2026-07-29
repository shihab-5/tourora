"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, LogOut, LogIn, Menu, LayoutDashboard } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useAuth } from "@/hooks/useAuth";

export default function Navbar() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Navigation Links
  const menuItems = [
    { title: "Home", url: "/" },
    { title: "Destination", url: "/products" },
    { title: "Blog", url: "/blog" },
    { title: "About", url: "/about" },
  ];

  // Dynamically include Dashboard / Admin Panel depending on logged in role
  const isAdmin = user?.email?.toLowerCase() === "ibrik@ibrik.com";
  const dashboardLink = isAdmin
    ? { title: "Admin Panel", url: "/admin" }
    : { title: "Dashboard", url: "/dashboard" };

  const navLinks = user ? [...menuItems, dashboardLink] : menuItems;

  const handleNavigation = (url: string) => {
    router.push(url);
    setMobileOpen(false);
  };

  const handleLogoutClick = () => {
    setMobileOpen(false);
    logout();
  };

  return (
    <header className="fixed top-6 left-0 right-0 z-50 px-4 max-w-7xl mx-auto">
      <nav className="flex items-center justify-between px-6 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl text-white">
        {/* Left: Image Logo */}
        <button
          onClick={() => handleNavigation("/")}
          className="flex items-center gap-2 hover:opacity-90 transition-opacity focus:outline-none"
        >
          <div className="relative h-20 w-32 sm:h-20 sm:w-40">
            <Image
              src="/Gemini_Generated_Image_u1ya2pu1ya2pu1ya (1).png"
              alt="Tourora Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
        </button>

        {/* Center: Desktop Links */}
        <div className="hidden md:flex items-center gap-6 text-xs font-semibold uppercase tracking-wider">
          {navLinks.map((item) => (
            <Link href={item.url} key={item.url}>
              <span className="hover:text-emerald-400 transition-colors cursor-pointer flex items-center gap-1.5">
                {(item.title === "Dashboard" || item.title === "Admin Panel") && (
                  <LayoutDashboard className="h-3.5 w-3.5 text-emerald-400" />
                )}
                {item.title}
              </span>
            </Link>
          ))}
        </div>

        {/* Right: Auth Logic */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-white/15 px-3 py-1.5 rounded-full border border-white/20 text-xs">
                <User className="h-4 w-4 text-emerald-400" />
                <span className="font-medium text-white">
                  {user.email}
                </span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleLogoutClick}
                title="Sign Out"
                className="rounded-full text-white hover:bg-white/20 hover:text-white h-8 w-8"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                onClick={() => handleNavigation("/login")}
                size="sm"
                className="rounded-full text-white hover:bg-white/20 hover:text-white text-xs px-4"
              >
                <LogIn className="h-3.5 w-3.5 mr-1" />
                Sign In
              </Button>
              <Button
                onClick={() => handleNavigation("/signup")}
                size="sm"
                className="rounded-full bg-gradient-to-r from-[#7EC8E3] to-[#4CAF7D] hover:from-[#65BBD9] hover:to-[#3E9968] text-white px-7 py-6 text-sm font-semibold shadow-xl hover:shadow-[#4CAF7D]/30 hover:scale-105 transition-all group flex items-center gap-2"
              >
                Sign Up
              </Button>
            </div>
          )}
        </div>

        {/* Mobile Sheet Trigger */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20 rounded-full"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-80 bg-zinc-900 border-zinc-800 text-white"
          >
            <SheetHeader>
              <SheetTitle className="flex items-center gap-2 text-white">
                <div className="relative h-8 w-28">
                  <Image
                    src="/Gemini_Generated_Image_u1ya2pu1ya2pu1ya (1).png"
                    alt="Tourora Logo"
                    fill
                    className="object-contain"
                  />
                </div>
              </SheetTitle>
            </SheetHeader>

            <div className="flex flex-col gap-6 mt-8">
              {/* Mobile Links */}
              <nav className="flex flex-col gap-2">
                {navLinks.map((item) => (
                  <button
                    key={item.url}
                    onClick={() => handleNavigation(item.url)}
                    className="text-left px-3 py-2 text-sm rounded-md hover:bg-zinc-800 transition-colors flex items-center gap-2"
                  >
                    {(item.title === "Dashboard" || item.title === "Admin Panel") && (
                      <LayoutDashboard className="h-4 w-4 text-emerald-400" />
                    )}
                    {item.title}
                  </button>
                ))}
              </nav>

              {/* Mobile Auth */}
              <div className="flex flex-col gap-3 pt-4 border-t border-zinc-800">
                {user ? (
                  <>
                    <div className="px-3 py-1 text-sm text-zinc-400 flex items-center gap-2">
                      <User className="h-4 w-4 text-emerald-400" />
                      <span className="truncate">
                        {user.email}
                      </span>
                    </div>
                    <Button
                      onClick={handleLogoutClick}
                      variant="outline"
                      className="w-full border-zinc-700 text-white hover:bg-zinc-800"
                    >
                      Sign Out
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      onClick={() => handleNavigation("/login")}
                      variant="outline"
                      className="w-full border-zinc-700 text-white hover:bg-zinc-800"
                    >
                      Sign In
                    </Button>
                    <Button
                      onClick={() => handleNavigation("/signup")}
                      className="rounded-full bg-gradient-to-r from-[#7EC8E3] to-[#4CAF7D] hover:from-[#65BBD9] hover:to-[#3E9968] text-white px-7 py-6 text-sm font-semibold shadow-xl hover:shadow-[#4CAF7D]/30 hover:scale-105 transition-all group flex items-center gap-2"
                    >
                      Sign Up
                    </Button>
                  </>
                )}
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}