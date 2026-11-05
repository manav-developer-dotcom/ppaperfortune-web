"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { BRAND } from "@/data/cafe-data";

interface NavbarProps {
  onOpenReserve?: () => void;
}

export default function Navbar({ onOpenReserve }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when pressing ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: "Concept", href: "#concept" },
    { label: "Offerings", href: "#menu" },
    { label: "The Craft", href: "#story" },
    { label: "Gallery", href: "#gallery" },
    { label: "Salons & Hours", href: "#visit" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? "bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#141312]/8 py-3.5 shadow-sm text-[#141312]"
            : "bg-gradient-to-b from-black/70 via-black/30 to-transparent py-5 text-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Brand Wordmark */}
          <Link
            href="/"
            className="group flex flex-col items-start focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A87B51] rounded-sm"
          >
            <span className="font-editorial text-2xl sm:text-3xl font-medium tracking-[0.22em] uppercase transition-opacity group-hover:opacity-85">
              {BRAND.name}
            </span>
            <span
              className={`text-[9px] sm:text-[10px] tracking-[0.3em] uppercase font-sans transition-colors ${
                isScrolled ? "text-[#8E8880]" : "text-white/70"
              }`}
            >
              Paris · Kyoto · New York
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Main Navigation"
            className="hidden md:flex items-center space-x-8 lg:space-x-10 text-[12px] uppercase tracking-[0.2em] font-medium"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 transition-colors hover:text-[#A87B51] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#A87B51] ${
                  isScrolled ? "text-[#2D2A28]" : "text-white/90"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action / CTA */}
          <div className="hidden sm:flex items-center space-x-5">
            <span
              className={`hidden lg:inline-flex items-center text-[11px] tracking-wider uppercase px-2.5 py-1 rounded-full border transition-colors ${
                isScrolled
                  ? "border-[#141312]/15 text-[#6B705C] bg-[#F3EFEA]"
                  : "border-white/20 text-white/80 bg-black/20"
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-2 animate-pulse" />
              Salon Open · Paris
            </span>

            {onOpenReserve ? (
              <button
                type="button"
                onClick={onOpenReserve}
                className={`text-[11px] uppercase tracking-[0.22em] font-medium px-5 py-2.5 transition-all duration-300 rounded-none border ${
                  isScrolled
                    ? "border-[#141312] bg-[#141312] text-[#FAF8F5] hover:bg-[#A87B51] hover:border-[#A87B51]"
                    : "border-white/80 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-[#141312]"
                }`}
              >
                Reserve a Table
              </button>
            ) : (
              <a
                href="#reserve"
                className={`text-[11px] uppercase tracking-[0.22em] font-medium px-5 py-2.5 transition-all duration-300 rounded-none border ${
                  isScrolled
                    ? "border-[#141312] bg-[#141312] text-[#FAF8F5] hover:bg-[#A87B51] hover:border-[#A87B51]"
                    : "border-white/80 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-[#141312]"
                }`}
              >
                Reserve a Table
              </a>
            )}
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className={`md:hidden p-2 -mr-2 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A87B51] ${
              isScrolled ? "text-[#141312]" : "text-white"
            }`}
          >
            <div className="w-6 h-4 flex flex-col justify-between items-end">
              <span
                className={`h-0.5 bg-current transition-all duration-300 ${
                  mobileMenuOpen ? "w-6 rotate-45 translate-y-1.5" : "w-6"
                }`}
              />
              <span
                className={`h-0.5 bg-current transition-all duration-300 ${
                  mobileMenuOpen ? "opacity-0" : "w-4"
                }`}
              />
              <span
                className={`h-0.5 bg-current transition-all duration-300 ${
                  mobileMenuOpen ? "w-6 -rotate-45 -translate-y-2" : "w-5"
                }`}
              />
            </div>
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-all duration-500 ${
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        />

        {/* Content Panel */}
        <div
          className={`absolute top-0 right-0 w-full max-w-sm h-full bg-[#FAF8F5] text-[#141312] p-8 flex flex-col justify-between transform transition-transform duration-500 ease-out shadow-2xl ${
            mobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-[#141312]/10">
              <span className="font-editorial text-2xl tracking-[0.2em] uppercase">
                {BRAND.name}
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="p-2 text-[#8E8880] hover:text-[#141312]"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav className="mt-8 flex flex-col space-y-5 text-base tracking-[0.18em] uppercase font-medium">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1 text-[#2D2A28] hover:text-[#A87B51] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-6 pt-6 border-t border-[#141312]/10">
            <div className="text-xs text-[#8E8880] space-y-1">
              <p className="font-medium text-[#2D2A28]">Flagship Salon — Paris</p>
              <p>28 Rue des Blancs-Manteaux, 75004 Paris</p>
              <p>Today · 07:30 – 19:30</p>
            </div>

            {onOpenReserve ? (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenReserve();
                }}
                className="w-full py-3.5 bg-[#141312] text-[#FAF8F5] text-xs uppercase tracking-[0.22em] font-medium text-center hover:bg-[#A87B51] transition-colors"
              >
                Reserve a Table
              </button>
            ) : (
              <a
                href="#reserve"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full py-3.5 bg-[#141312] text-[#FAF8F5] text-xs uppercase tracking-[0.22em] font-medium text-center hover:bg-[#A87B51] transition-colors"
              >
                Reserve a Table
              </a>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

