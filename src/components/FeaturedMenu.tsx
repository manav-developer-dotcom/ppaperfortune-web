"use client";

import { useState } from "react";
import Image from "next/image";
import { MENU_CATEGORIES, MENU_ITEMS } from "@/data/cafe-data";
import { MenuCategoryId } from "@/types/cafe";

interface FeaturedMenuProps {
  onOpenReserve?: () => void;
}

export default function FeaturedMenu({ onOpenReserve }: FeaturedMenuProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>("coffee");

  const currentCategoryMeta = MENU_CATEGORIES.find((c) => c.id === activeCategory);
  const filteredItems = MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="menu"
      aria-label="Offerings and Menu"
      className="py-24 sm:py-32 lg:py-40 bg-[#F3EFEA] text-[#141312] border-y border-[#141312]/8"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="flex items-center space-x-4 mb-4">
            <span className="w-8 h-[1px] bg-[#A87B51]" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#8E8880] font-sans font-medium">
              Curated Harvests & Bakes
            </span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#141312]">
            The Salon Offerings
          </h2>
          <p className="mt-4 text-[#47433F] text-base sm:text-lg font-light leading-relaxed">
            Every cup and bake is an uncompromised dialogue with terroir, slow fermentation, and culinary restraint.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="mt-12 sm:mt-16 flex flex-wrap gap-2 sm:gap-3 border-b border-[#141312]/15 pb-4">
          {MENU_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 text-xs uppercase tracking-[0.22em] font-medium transition-all duration-300 rounded-none cursor-pointer ${
                  isActive
                    ? "bg-[#141312] text-[#FAF8F5] shadow-md"
                    : "bg-[#FAF8F5] text-[#47433F] hover:bg-[#E6DFD5] hover:text-[#141312]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Category Description Banner */}
        {currentCategoryMeta && (
          <div className="mt-6 mb-12 flex items-center justify-between">
            <p className="font-editorial-italic text-lg sm:text-xl text-[#7F5836]">
              {currentCategoryMeta.tagline}
            </p>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#8E8880] hidden sm:inline-block">
              Daily Batch Availability
            </span>
          </div>
        )}

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group relative bg-[#FAF8F5] p-6 sm:p-8 border border-[#141312]/8 flex flex-col justify-between transition-all duration-300 hover:border-[#A87B51]/50 hover:shadow-xl"
            >
              <div>
                {/* Optional Hero Image for Signature Items */}
                {item.imageUrl && (
                  <div className="relative aspect-[16/9] w-full overflow-hidden mb-6 bg-[#E6DFD5]">
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-center filter contrast-[1.03] transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                    {item.tag && (
                      <span className="absolute top-4 left-4 bg-[#141312]/90 backdrop-blur-sm text-white text-[10px] uppercase tracking-[0.22em] px-3 py-1 font-sans">
                        {item.tag}
                      </span>
                    )}
                  </div>
                )}

                {/* Title & Price Header */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    {!item.imageUrl && item.tag && (
                      <span className="inline-block text-[10px] uppercase tracking-[0.24em] font-sans font-medium text-[#A87B51] mb-1">
                        {item.tag}
                      </span>
                    )}
                    <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-[#141312] group-hover:text-[#7F5836] transition-colors leading-snug">
                      {item.name}
                    </h3>
                    {item.subtitle && (
                      <p className="text-xs font-sans uppercase tracking-[0.18em] text-[#8E8880] mt-1">
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                  <span className="font-editorial text-2xl sm:text-3xl font-normal text-[#141312] shrink-0 pl-2">
                    {item.price}
                  </span>
                </div>

                {/* Description */}
                <p className="mt-4 text-[#47433F] text-sm sm:text-base leading-relaxed font-light">
                  {item.description}
                </p>
              </div>

              {/* Tasting Notes Pills */}
              {item.tastingNotes && item.tastingNotes.length > 0 && (
                <div className="mt-6 pt-5 border-t border-[#141312]/8 flex flex-wrap gap-2 items-center">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#8E8880] mr-1">
                    Notes:
                  </span>
                  {item.tastingNotes.map((note) => (
                    <span
                      key={note}
                      className="text-[11px] font-sans tracking-wide px-2.5 py-0.5 rounded-full bg-[#F3EFEA] text-[#2D2A28] border border-[#141312]/10"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Footer Note & Tasting Flight CTA */}
        <div className="mt-16 pt-10 border-t border-[#141312]/15 flex flex-col md:flex-row items-center justify-between gap-6 bg-[#FAF8F5] p-8 border">
          <div>
            <h4 className="font-editorial text-2xl text-[#141312]">
              Private Single-Origin Cupping Flights
            </h4>
            <p className="text-sm text-[#47433F] mt-1 font-light max-w-xl">
              Experience five rare Panamanian and Ethiopian micro-lots guided by our head roaster. Hosted every Thursday evening in the Le Marais Tasting Chamber.
            </p>
          </div>
          {onOpenReserve ? (
            <button
              type="button"
              onClick={onOpenReserve}
              className="px-6 py-3 bg-[#141312] text-[#FAF8F5] text-xs uppercase tracking-[0.22em] font-medium hover:bg-[#A87B51] transition-colors shrink-0"
            >
              Book Tasting Flight
            </button>
          ) : (
            <a
              href="#reserve"
              className="px-6 py-3 bg-[#141312] text-[#FAF8F5] text-xs uppercase tracking-[0.22em] font-medium hover:bg-[#A87B51] transition-colors shrink-0"
            >
              Book Tasting Flight
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

