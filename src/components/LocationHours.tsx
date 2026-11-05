import { FLAGSHIP_LOCATION, SATELLITE_SALONS } from "@/data/cafe-data";

export default function LocationHours() {
  return (
    <section
      id="visit"
      aria-label="Location and Opening Hours"
      className="py-24 sm:py-32 lg:py-40 bg-[#FAF8F5] text-[#141312] border-t border-[#141312]/8"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center space-x-4 mb-4">
            <span className="w-8 h-[1px] bg-[#A87B51]" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#8E8880] font-sans font-medium">
              Flagship & Global Salons
            </span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#141312]">
            Visit the Salon
          </h2>
          <p className="mt-4 text-[#47433F] text-base sm:text-lg font-light leading-relaxed">
            Located in the historic 4th arrondissement of Paris, situated within a restored 17th-century stone townhouse.
          </p>
        </div>

        {/* 2-Column Split: Details & Architectural Map Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Hours & Address */}
          <div className="lg:col-span-7 space-y-10">
            {/* Hours Block */}
            <div className="bg-[#F3EFEA] p-8 sm:p-10 border border-[#141312]/8">
              <span className="text-[10px] uppercase tracking-[0.26em] text-[#A87B51] font-sans font-semibold block mb-4">
                Salon Hours — Paris Flagship
              </span>
              <dl className="space-y-4 divide-y divide-[#141312]/10">
                <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between text-sm">
                  <dt className="font-medium text-[#141312] uppercase tracking-wider text-xs">
                    Monday to Friday
                  </dt>
                  <dd className="font-editorial text-xl sm:text-2xl text-[#2D2A28] mt-1 sm:mt-0">
                    07:30 — 19:30
                  </dd>
                </div>
                <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between text-sm">
                  <dt className="font-medium text-[#141312] uppercase tracking-wider text-xs">
                    Saturday & Sunday
                  </dt>
                  <dd className="font-editorial text-xl sm:text-2xl text-[#2D2A28] mt-1 sm:mt-0">
                    08:30 — 20:00
                  </dd>
                </div>
                <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between text-sm">
                  <dt className="font-medium text-[#7F5836] uppercase tracking-wider text-xs">
                    Thursday Private Cupping
                  </dt>
                  <dd className="font-editorial text-xl sm:text-2xl text-[#7F5836] mt-1 sm:mt-0">
                    18:30 — 21:00 (RSVP)
                  </dd>
                </div>
              </dl>
            </div>

            {/* Address & Transit Block */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
              <div>
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#8E8880] block mb-2 font-sans font-medium">
                  Flagship Address
                </span>
                <p className="font-editorial text-2xl text-[#141312]">
                  {FLAGSHIP_LOCATION.address.line1}
                </p>
                <p className="text-sm text-[#47433F] mt-1">
                  {FLAGSHIP_LOCATION.address.line2}, {FLAGSHIP_LOCATION.address.country}
                </p>
                <div className="mt-4 pt-3 border-t border-[#141312]/10 text-xs text-[#8E8880] space-y-1 font-sans">
                  <p>Transit: {FLAGSHIP_LOCATION.metroTransit}</p>
                </div>
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#8E8880] block mb-2 font-sans font-medium">
                  Direct Inquiries
                </span>
                <p className="font-sans text-sm text-[#141312]">
                  <a
                    href={`tel:${FLAGSHIP_LOCATION.phone.replace(/[\s()]/g, "")}`}
                    className="hover:text-[#A87B51] transition-colors"
                  >
                    {FLAGSHIP_LOCATION.phone}
                  </a>
                </p>
                <p className="font-sans text-sm text-[#141312] mt-1">
                  <a
                    href={`mailto:${FLAGSHIP_LOCATION.email}`}
                    className="hover:text-[#A87B51] transition-colors"
                  >
                    {FLAGSHIP_LOCATION.email}
                  </a>
                </p>
                <div className="mt-4 pt-3 border-t border-[#141312]/10 text-xs text-[#8E8880] font-sans">
                  <p>Concierge available daily from 08:00 to 18:00 CET.</p>
                </div>
              </div>
            </div>

            {/* Satellite Salons Grid */}
            <div className="pt-6 border-t border-[#141312]/10">
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#8E8880] block mb-4 font-sans font-medium">
                Satellite Ateliers & Roasteries
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SATELLITE_SALONS.map((sat) => (
                  <div key={sat.city} className="p-4 bg-white border border-[#141312]/8">
                    <p className="font-editorial text-lg text-[#141312]">
                      ATELIER {sat.city}
                    </p>
                    <p className="text-xs text-[#8E8880] mt-0.5">{sat.district}</p>
                    <p className="text-xs text-[#47433F] mt-2 font-light">{sat.address}</p>
                    <p className="text-[11px] text-[#A87B51] mt-1">{sat.hours}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Architectural Map & Coordinates Card */}
          <div className="lg:col-span-5 bg-[#141312] text-[#FAF8F5] p-8 sm:p-10 border border-[#141312] shadow-2xl relative">
            {/* Top Subline */}
            <div className="flex items-center justify-between pb-6 border-b border-white/15">
              <div>
                <span className="text-[9px] uppercase tracking-[0.28em] text-[#B88B5D] block">
                  Geographic Coordinates
                </span>
                <p className="font-mono text-sm tracking-wider text-white mt-1">
                  {FLAGSHIP_LOCATION.coordinates.label}
                </p>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-[#B88B5D] animate-ping" />
            </div>

            {/* Stylized Architectural Minimalist Map Rendering */}
            <div className="my-8 aspect-square relative bg-[#1c1a18] border border-white/10 flex flex-col justify-between p-6 overflow-hidden">
              {/* Architectural Grid Lines */}
              <div
                className="absolute inset-0 opacity-15"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #FAF8F5 1px, transparent 1px), linear-gradient(to bottom, #FAF8F5 1px, transparent 1px)",
                  backgroundSize: "28px 28px",
                }}
              />

              {/* Decorative Street Vectors */}
              <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 300 300" fill="none">
                <path d="M 0 90 L 300 90" stroke="#FAF8F5" strokeWidth="1.5" />
                <path d="M 0 170 L 300 170" stroke="#FAF8F5" strokeWidth="1" strokeDasharray="4 4" />
                <path d="M 80 0 L 80 300" stroke="#FAF8F5" strokeWidth="1" />
                <path d="M 210 0 L 210 300" stroke="#FAF8F5" strokeWidth="1.5" />
                <path d="M 30 260 L 270 40" stroke="#FAF8F5" strokeWidth="0.75" />
                <circle cx="210" cy="90" r="14" fill="#B88B5D" fillOpacity="0.25" stroke="#B88B5D" strokeWidth="1.5" />
                <circle cx="210" cy="90" r="4" fill="#FAF8F5" />
              </svg>

              <div className="relative z-10 text-[10px] uppercase tracking-[0.24em] text-white/50">
                IV. ARRONDISSEMENT
              </div>

              <div className="relative z-10 p-3 bg-black/80 backdrop-blur-sm border border-white/15 max-w-[200px] self-end">
                <p className="font-editorial text-sm text-white">ATELIER Le Marais</p>
                <p className="text-[10px] text-white/60">Rue des Blancs-Manteaux</p>
              </div>

              <div className="relative z-10 text-[9px] uppercase tracking-[0.2em] text-white/40">
                Scale 1:2000 · Elevation 34m
              </div>
            </div>

            {/* Directions Action */}
            <a
              href="https://maps.google.com/?q=28+Rue+des+Blancs-Manteaux+75004+Paris"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-4 text-center bg-[#FAF8F5] text-[#141312] text-xs uppercase tracking-[0.24em] font-medium hover:bg-[#B88B5D] hover:text-white transition-all duration-300"
            >
              Open in Maps & Navigation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

