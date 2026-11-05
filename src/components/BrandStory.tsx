import Image from "next/image";
import { BRAND_PILLARS } from "@/data/cafe-data";

export default function BrandStory() {
  return (
    <section
      id="story"
      aria-label="Brand Story and Philosophy"
      className="py-24 sm:py-32 lg:py-40 bg-[#161514] text-[#FAF8F5] relative overflow-hidden"
    >
      {/* Subtle Ambient Grain & Light Gradient */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#A87B51]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#7F5836]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Section Pre-title */}
        <div className="flex items-center space-x-4 mb-6">
          <span className="w-8 h-[1px] bg-[#B88B5D]" />
          <span className="text-[11px] uppercase tracking-[0.28em] text-[#B88B5D] font-sans font-medium">
            The Craft & Genesis
          </span>
        </div>

        {/* Section Title */}
        <div className="max-w-4xl">
          <h2 className="font-editorial text-4xl sm:text-5xl lg:text-7xl font-normal leading-[1.1] text-white">
            Where architectural rigor meets the poetry of rare harvest.
          </h2>
          <p className="mt-6 text-white/70 text-base sm:text-xl font-light leading-relaxed max-w-2xl font-sans">
            We conceived ATELIER as an antidote to disposable coffee culture. Every detail, from the
            porosity of our hand-thrown ceramics to the flame curve of our roaster, is guided by unwavering precision.
          </p>
        </div>

        {/* Layered Visual Storytelling Grid */}
        <div className="mt-16 sm:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Main Visual: Roaster & Sourcing */}
          <div className="lg:col-span-7 relative">
            <div className="relative aspect-[16/11] w-full overflow-hidden shadow-2xl bg-[#242220]">
              <Image
                src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1600&q=85"
                alt="Close-up of freshly roasted specialty coffee beans and artisan roasting craft"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover object-center filter brightness-90 contrast-110 transition-transform duration-1000 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
                <div>
                  <span className="text-[10px] tracking-[0.25em] uppercase text-[#B88B5D] block mb-1">
                    The Roastery Lab
                  </span>
                  <p className="font-editorial text-xl sm:text-2xl text-white">
                    Custom cast-iron Probat drum roasting at 180°C.
                  </p>
                </div>
                <span className="text-[11px] font-sans tracking-widest text-white/60">
                  BATCH NO. 412
                </span>
              </div>
            </div>

            {/* Overlapping Detail Vignette */}
            <div className="hidden md:block absolute -bottom-10 -right-8 w-60 aspect-square overflow-hidden border-4 border-[#161514] shadow-2xl bg-[#2D2A28]">
              <Image
                src="https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?auto=format&fit=crop&w=800&q=85"
                alt="Architectural travertine stone counter and minimalist café ambiance"
                fill
                sizes="240px"
                className="object-cover object-center filter contrast-105"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>
          </div>

          {/* Right Column: Founder Narrative */}
          <div className="lg:col-span-5 space-y-6 lg:pl-6">
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/50 block font-sans">
              Curatorial Ethos
            </span>
            <p className="font-editorial text-2xl sm:text-3xl text-[#FAF8F5] leading-snug">
              “Specialty coffee should not feel intimidating. It should feel like stepping into a gallery where the medium happens to be origin, temperature, and light.”
            </p>
            <p className="text-white/70 text-sm sm:text-base font-light leading-relaxed font-sans">
              Each month, we receive microlots directly from smallholder biodynamic growers in Boquete,
              Yirgacheffe, and Huila. We cup without distraction, publish open harvest ledgers, and roast
              only what will be consumed in its peak seven to twenty-one day window.
            </p>
            <div className="pt-4 border-t border-white/10 flex items-center space-x-4">
              <div className="w-10 h-10 rounded-full border border-[#B88B5D] flex items-center justify-center font-editorial text-lg text-[#B88B5D]">
                A
              </div>
              <div>
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-white">
                  Paris Roasting Guild
                </p>
                <p className="text-[11px] text-white/50 font-sans">
                  Certified SCA Q-Grader Standard · Direct Trade
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Pillars Grid */}
        <div className="mt-24 sm:mt-32 pt-16 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {BRAND_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="group p-8 bg-[#201E1C] border border-white/8 hover:border-[#B88B5D]/40 transition-all duration-300 relative"
            >
              <span className="font-editorial text-4xl text-[#B88B5D] block mb-4 font-light">
                {pillar.number}
              </span>
              <h3 className="font-editorial text-2xl text-white group-hover:text-[#E6DFD5] transition-colors">
                {pillar.title}
              </h3>
              <p className="text-xs uppercase tracking-[0.2em] text-white/50 mt-1 mb-4 font-sans">
                {pillar.subtitle}
              </p>
              <p className="text-sm text-white/70 leading-relaxed font-light font-sans">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
