"use client";

import { useState } from "react";
import Link from "next/link";
import { BRAND } from "@/data/cafe-data";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      aria-label="Site Footer"
      className="bg-[#121110] text-[#FAF8F5] pt-20 pb-12 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Newsletter Editorial Dispatch Block */}
        <div className="pb-16 border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#B88B5D] font-sans font-medium block mb-2">
              The Atelier Gazette
            </span>
            <h3 className="font-editorial text-3xl sm:text-4xl text-white">
              Privileged harvest dispatches & private cupping notices.
            </h3>
            <p className="mt-3 text-white/60 text-sm font-light leading-relaxed max-w-lg font-sans">
              Delivered on the first Sunday of each month. Monographs on rare agricultural micro-lots, architectural notes, and invitations to cellar releases.
            </p>
          </div>

          <div className="lg:col-span-6">
            {subscribed ? (
              <div className="p-4 bg-[#201E1C] border border-[#B88B5D] text-xs text-[#E6DFD5] tracking-wide animate-fadeIn">
                Merci. You have been enrolled in the private salon register.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  aria-label="Email address for dispatch"
                  className="flex-1 bg-[#1A1817] border border-white/20 text-white px-5 py-3.5 text-xs tracking-wider placeholder:text-white/30 focus:outline-none focus:border-[#B88B5D]"
                />
                <button
                  type="submit"
                  className="px-7 py-3.5 bg-[#FAF8F5] text-[#141312] hover:bg-[#B88B5D] hover:text-white transition-colors text-xs uppercase tracking-[0.22em] font-medium shrink-0"
                >
                  Join Salon
                </button>
              </form>
            )}
            <p className="text-[10px] text-white/40 mt-2 tracking-wide font-sans">
              Unsubscribed anytime. We never transmit customer correspondence to third parties.
            </p>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="py-16 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 text-xs">
          {/* Brand Col */}
          <div className="col-span-2 lg:col-span-2 space-y-4">
            <Link href="/" className="inline-block">
              <span className="font-editorial text-3xl tracking-[0.25em] text-white uppercase block">
                {BRAND.name}
              </span>
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#B88B5D] block mt-1">
                Café · Roastery · Culinary Salon
              </span>
            </Link>
            <p className="text-white/60 text-sm font-light max-w-sm leading-relaxed font-sans">
              Founded on the belief that contemplation, craftsmanship, and community require spaces shielded from haste.
            </p>
            <div className="pt-2 text-[11px] text-white/40 space-y-0.5 font-sans">
              <p>28 Rue des Blancs-Manteaux, 75004 Paris</p>
              <p>+33 (0)1 42 68 90 20 · bonjour@atelier-cafe.com</p>
            </div>
          </div>

          {/* Col: Salons */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.26em] text-white/50 mb-4 font-sans font-medium">
              Salons
            </h4>
            <ul className="space-y-2.5 text-white/75 font-sans tracking-wide">
              <li>
                <a href="#visit" className="hover:text-white transition-colors">
                  Paris Le Marais (Flagship)
                </a>
              </li>
              <li>
                <a href="#visit" className="hover:text-white transition-colors">
                  Kyoto Higashiyama
                </a>
              </li>
              <li>
                <a href="#visit" className="hover:text-white transition-colors">
                  New York West Village
                </a>
              </li>
              <li>
                <span className="text-white/40 cursor-not-allowed">
                  Milan Brera (Winter 2027)
                </span>
              </li>
            </ul>
          </div>

          {/* Col: Offerings */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.26em] text-white/50 mb-4 font-sans font-medium">
              Offerings
            </h4>
            <ul className="space-y-2.5 text-white/75 font-sans tracking-wide">
              <li>
                <a href="#menu" className="hover:text-white transition-colors">
                  Couture Pour-Overs
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-white transition-colors">
                  72h Laminated Bakes
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-white transition-colors">
                  Terroir Plates
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-white transition-colors">
                  Private Cupping Flights
                </a>
              </li>
              <li>
                <a href="#reserve" className="hover:text-white transition-colors">
                  Table Reservations
                </a>
              </li>
            </ul>
          </div>

          {/* Col: House */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.26em] text-white/50 mb-4 font-sans font-medium">
              House
            </h4>
            <ul className="space-y-2.5 text-white/75 font-sans tracking-wide">
              <li>
                <a href="#story" className="hover:text-white transition-colors">
                  The Philosophy
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  Visual Anthology
                </a>
              </li>
              <li>
                <a href="#concept" className="hover:text-white transition-colors">
                  Direct Harvest Ledger
                </a>
              </li>
              <li>
                <a href="#visit" className="hover:text-white transition-colors">
                  Press & Monograph
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar & Engine Attributions */}
        <div className="pt-10 mt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-white/50 font-sans">
          <p>© 2026 ATELIER. All rights reserved. Designed for PPAPERFORTUNE Café Engine.</p>
          <div className="flex items-center space-x-6">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Terms of Salon</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="text-[#B88B5D] hover:text-white transition-colors uppercase tracking-[0.2em] font-medium"
            >
              Top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

