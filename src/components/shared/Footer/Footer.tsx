import Image from "next/image";
import Link from "next/link";
import { Plane, Compass, Award, Phone, Mail, MapPin } from "lucide-react";
import { Separator } from "@/components/ui/separator";

// Custom or standard Lucide icons for social links
import {
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
const topDestinations = [
  {
    title: "Africa",
    // href: "/footer/daniela-kokina-hOhlYhAiizc-unsplash.jpg",
    image: "/footer/daniela-kokina-hOhlYhAiizc-unsplash.jpg",
  },
  {
    title: "America",
    // href: "/destinations/america",
    image: "/footer/urban-vintage-78A265wPiO4-unsplash.jpg",
  },
  {
    title: "Asia",
    // href: "/destinations/asia",
    image: "/footer/johannes-plenio-RwHv7LgeC7s-unsplash.jpg",
  },
  {
    title: "Eastern Europe",
    // href: "/destinations/eastern-europe",
    image: "/footer/jairph-1XLyzi17Z2M-unsplash.jpg",
  },
  {
    title: "Europe",
    // href: "/destinations/europe",
    image: "/footer/jack-ward-rknrvCrfS1k-unsplash.jpg",
  },
  {
    title: "South America",
    // href: "/destinations/south-america",
    image: "/footer/ian-dooley-hpTH5b6mo2s-unsplash.jpg",
  },
];

const socialLinks = [
  { icon: FaFacebookF, href: "#", label: "Facebook" },
  { icon: FaTwitter, href: "#", label: "Twitter" },
  { icon: FaLinkedinIn, href: "#", label: "LinkedIn" },
  { icon: FaYoutube, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-zinc-900 text-zinc-300 dark">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {/* Column 1: Brand & Tagline */}
          <div className="space-y-6">
            <Link
              href="/"
              className="flex items-center gap-2 text-2xl font-bold tracking-wider text-white hover:opacity-90 transition-opacity"
            >
               <div className="relative h-20 w-44 sm:h-20 sm:w-52">
                            <Image
                              src="/Gemini_Generated_Image_u1ya2pu1ya2pu1ya (1).png"
                              alt="Tourora Logo"
                              fill
                              className="object-contain"
                              priority
                            />
                          </div>
            </Link>

            <p className="text-zinc-400 text-sm leading-relaxed max-w-sm">
              Discover extraordinary journeys around the world with Tourora.
              We curate unforgettable travel experiences tailored to your dream destinations.
            </p>

            {/* Awards / Badges */}
            <div className="flex items-center gap-6 pt-2">
              <div className="flex items-center gap-2 border border-zinc-700/60 bg-zinc-800/40 rounded-lg p-2.5">
                <Award className="h-8 w-8 text-amber-400" />
                <div className="text-xs">
                  <span className="block font-semibold text-white">TRAVVY AWARD</span>
                  <span className="text-zinc-400">WINNER</span>
                </div>
              </div>

              <div className="flex items-center gap-2 border border-zinc-700/60 bg-zinc-800/40 rounded-lg p-2.5">
                <Compass className="h-8 w-8 text-emerald-400" />
                <div className="text-xs">
                  <span className="block font-semibold text-white">BRITISH TRAVEL</span>
                  <span className="text-zinc-400">AWARDS 2026</span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Top Destinations Grid */}
         <div>
            <h3 className="text-white font-semibold tracking-wider text-sm uppercase mb-6">
              Top Destinations
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {topDestinations.map(({ title, image }) => (
                <button
                  key={title}
                  // href={href}
                  className="group relative aspect-square rounded-md overflow-hidden bg-zinc-800 border border-zinc-800 hover:border-zinc-500 transition-all block"
                >
                  {/* Local image rendered using Next.js Image fill layout */}
                  <Image
                    src={image}
                    alt={title}
                    fill
                    sizes="(max-width: 768px) 33vw, 15vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />

                  {/* Dark Overlay */}
                  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-colors" />

                  {/* Centered Text */}
                  <span className="absolute inset-0 flex items-center justify-center text-center text-xs font-bold text-white px-1 leading-tight drop-shadow-md z-10">
                    {title}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Column 3: Contact Info & Socials */}
          <div className="space-y-6">
            <h3 className="text-white font-semibold tracking-wider text-sm uppercase mb-6">
              Contact Info
            </h3>

            <ul className="space-y-4 text-sm text-zinc-400">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-zinc-300 shrink-0 mt-0.5" />
                <span>Address : 12 Main Street Pt. London</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-zinc-300 shrink-0" />
                <span>Phone : +44 3656 4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-zinc-300 shrink-0" />
                <a
                  href="mailto:contact@tourora.com"
                  className="hover:text-white transition-colors"
                >
                  contact@tourora.com
                </a>
              </li>
            </ul>

            {/* Social Icons */}
            <div className="flex items-center gap-4 pt-2">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="p-2 rounded-full bg-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-700 transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-zinc-800" />

      {/* Bottom Bar / Copyright */}
      <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <p className="text-xs text-zinc-500 uppercase tracking-widest text-center w-full">
          Copyright &copy; {new Date().getFullYear()} Tourora. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}