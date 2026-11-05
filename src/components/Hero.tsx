import Image from "next/image";
import { BRAND } from "@/data/cafe-data";

interface HeroProps {
  onOpenReserve?: () => void;
}

export default function Hero({ onOpenReserve }: HeroProps) {
  return (
    <section
      aria-label="Welcome to ATELIER"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#121110] text-[#FAF8F5]"
    >
      {/* Background Cinematic Image with Next.js Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=2400&q=85"
          alt="Atmospheric interior of ATELIER café with warm ambient lighting and marble counter"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center filter brightness-[0.72] contrast-[1.08] scale-[1.02] transition-transform duration-[10000ms] ease-out hover:scale-100"
        />
        {/* Editorial Vignette & Warm Charcoal Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#121110] via-black/40 to-black/75" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/25 to-black/60 pointer-events-none" />
      </div>

      {/* Floating Salon Tag - Top Subline */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-28 pb-20 flex flex-col items-center text-center">
        
        {/* Heritage Pill */}
        <div className="inline-flex items-center space-x-3 mb-6 sm:mb-8 px-4 py-1.5 rounded-full border border-white/20 bg-black/35 backdrop-blur-md">
          <span className="w-1.5 h-1.5 rounded-full bg-[#B88B5D]" />
          <span className="text-[11px] sm:text-xs font-sans tracking-[0.28em] uppercase text-white/85">
            {BRAND.est} · Paris Flagship & Micro-Roastery
          </span>
        </div>

        {/* Grand Editorial Headline */}
        <h1 className="max-w-4xl font-editorial text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal leading-[1.08] tracking-tight text-white drop-shadow-sm">
          The Art of the{" "}
          <span className="font-editorial-italic font-light text-[#E6DFD5] underline decoration-[#A87B51]/40 underline-offset-8">
            Slow Pour.
          </span>
        </h1>

        {/* Lead Manifesto Paragraph */}
        <p className="mt-6 sm:mt-8 max-w-2xl text-base sm:text-lg md:text-xl font-light text-white/80 leading-relaxed font-sans tracking-wide">
          Where architectural restraint meets the rare poetry of single-origin harvests, 72-hour laminated Viennoiserie, and contemplative morning calm.
        </p>

        {/* Action CTAs */}
        <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto">
          {onOpenReserve ? (
            <button
              type="button"
              onClick={onOpenReserve}
              className="w-full sm:w-auto px-8 py-4 bg-[#FAF8F5] text-[#141312] hover:bg-[#A87B51] hover:text-[#FAF8F5] transition-all duration-300 text-xs font-medium tracking-[0.24em] uppercase shadow-lg hover:shadow-2xl hover:-translate-y-0.5"
            >
              Reserve a Table
            </button>
          ) : (
            <a
              href="#reserve"
              className="w-full sm:w-auto px-8 py-4 bg-[#FAF8F5] text-[#141312] hover:bg-[#A87B51] hover:text-[#FAF8F5] transition-all duration-300 text-xs font-medium tracking-[0.24em] uppercase shadow-lg hover:shadow-2xl hover:-translate-y-0.5 text-center"
            >
              Reserve a Table
            </a>
          )}

          <a
            href="#menu"
            className="w-full sm:w-auto px-8 py-4 border border-white/40 text-white/90 hover:border-white hover:bg-white/10 backdrop-blur-sm transition-all duration-300 text-xs font-medium tracking-[0.24em] uppercase text-center"
          >
            Explore Offerings
          </a>
        </div>

        {/* Quick Highlights Row */}
        <div className="mt-16 sm:mt-20 pt-8 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 max-w-4xl w-full text-left">
          <div>
            <p className="text-[10px] tracking-[0.24em] uppercase text-white/50">Cupping Score</p>
            <p className="font-editorial text-xl sm:text-2xl text-white mt-1">94+ SCA Reserve</p>
          </div>
          <div>
            <p className="text-[10px] tracking-[0.24em] uppercase text-white/50">Fermentation</p>
            <p className="font-editorial text-xl sm:text-2xl text-white mt-1">72-Hour Tourage</p>
          </div>
          <div>
            <p className="text-[10px] tracking-[0.24em] uppercase text-white/50">Extraction</p>
            <p className="font-editorial text-xl sm:text-2xl text-white mt-1">Bespoke 75ppm</p>
          </div>
          <div>
            <p className="text-[10px] tracking-[0.24em] uppercase text-white/50">Atmosphere</p>
            <p className="font-editorial text-xl sm:text-2xl text-white mt-1">Acoustic Calm</p>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-12 flex flex-col items-center">
          <a
            href="#concept"
            aria-label="Scroll to concept section"
            className="group flex flex-col items-center text-white/60 hover:text-white transition-colors"
          >
            <span className="text-[9px] uppercase tracking-[0.3em] font-sans mb-2">Scroll to discover</span>
            <div className="w-[1px] h-8 bg-white/30 group-hover:bg-[#A87B51] transition-colors relative overflow-hidden">
              <span className="absolute top-0 left-0 w-full h-1/2 bg-white animate-pulse" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}

