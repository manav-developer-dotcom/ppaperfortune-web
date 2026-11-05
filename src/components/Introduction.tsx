import Image from "next/image";
import { BRAND } from "@/data/cafe-data";

export default function Introduction() {
  return (
    <section
      id="concept"
      aria-label="About ATELIER"
      className="py-24 sm:py-32 lg:py-40 bg-[#FAF8F5] text-[#141312] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Pre-title */}
        <div className="flex items-center space-x-4 mb-8">
          <span className="w-8 h-[1px] bg-[#A87B51]" />
          <span className="text-[11px] uppercase tracking-[0.28em] text-[#8E8880] font-sans font-medium">
            The Concept & Philosophy
          </span>
        </div>

        {/* Main Grid: Manifesto & Imagery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Big Editorial Statement */}
          <div className="lg:col-span-7 space-y-8">
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal leading-[1.15] text-[#141312]">
              A sanctuary from modern velocity — where coffee is elevated to an{" "}
              <span className="font-editorial-italic text-[#7F5836]">haute couture</span> ritual.
            </h2>

            <div className="space-y-6 text-[#47433F] text-base sm:text-lg leading-relaxed font-light">
              <p>
                Founded in Paris by architectural designer Julien Mercer and Q-Grader Saki Takahashi,
                ATELIER operates at the intersection of spatial quietude and botanical precision.
                We believe the modern café has surrendered too much to haste.
              </p>
              <p>
                Within our walls, every variable is calculated with curatorial rigor: water mineralized
                to an exact 75 ppm, milk sourced exclusively from a single biodynamic Guernsey herd,
                and rare micro-lot beans roasted in small 12-kilogram batches beneath the watchful eyes of
                our roasting guild.
              </p>
            </div>

            {/* Founder Quote Card */}
            <blockquote className="pt-6 border-l-2 border-[#A87B51] pl-6 my-8">
              <p className="font-editorial-italic text-xl sm:text-2xl text-[#2D2A28] leading-snug">
                “{BRAND.founderQuote}”
              </p>
              <footer className="mt-3 text-xs tracking-[0.18em] uppercase text-[#8E8880] font-sans">
                {BRAND.founderTitle}
              </footer>
            </blockquote>

            {/* Micro Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#141312]/10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#141312]">
                  Direct Provenance
                </p>
                <p className="text-xs text-[#8E8880] mt-1.5 leading-normal">
                  Seven biodynamic estate partnerships across Colombia, Ethiopia, and Panama.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#141312]">
                  72h Fermentation
                </p>
                <p className="text-xs text-[#8E8880] mt-1.5 leading-normal">
                  Three days of cold bulk fermentation for our signature laminated Viennoiserie.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#141312]">
                  Spatial Calm
                </p>
                <p className="text-xs text-[#8E8880] mt-1.5 leading-normal">
                  Analog acoustics, natural daylighting, and zero electronic order chimes.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Visual Composition */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            {/* Primary Portrait Card */}
            <div className="relative aspect-[4/5] w-full overflow-hidden shadow-2xl bg-[#E6DFD5]">
              <Image
                src="https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=1200&q=85"
                alt="Minimalist handcrafted coffee cup on a natural stone surface with warm morning light"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center filter contrast-[1.05] brightness-[0.98] transition-transform duration-1000 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-[10px] tracking-[0.25em] uppercase text-white/80 font-sans block mb-1">
                  Object 01
                </span>
                <p className="font-editorial text-lg text-white">
                  Hand-thrown Shigaraki stoneware vessel designed for thermal resonance.
                </p>
              </div>
            </div>

            {/* Overlapping Floating Detail Card */}
            <div className="hidden sm:block absolute -bottom-10 -left-10 w-64 bg-[#141312] text-[#FAF8F5] p-6 shadow-2xl border border-white/10">
              <span className="text-[9px] uppercase tracking-[0.28em] text-[#A87B51] font-sans font-medium block mb-2">
                Daily Calibration
              </span>
              <p className="font-editorial text-xl leading-tight">
                Refractometer extraction yield maintained at 20.8% TDS.
              </p>
              <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between text-[10px] text-white/60 tracking-wider">
                <span>PARIS SALON</span>
                <span>BAR 01</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

