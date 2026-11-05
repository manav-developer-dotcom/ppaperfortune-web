"use client";

import { useState } from "react";
import Image from "next/image";
import { GALLERY_PHOTOS } from "@/data/cafe-data";
import { GalleryPhoto } from "@/types/cafe";

export default function EditorialGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  return (
    <section
      id="gallery"
      aria-label="Atmosphere and Gallery"
      className="py-24 sm:py-32 lg:py-40 bg-[#FAF8F5] text-[#141312] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center space-x-4 mb-4">
              <span className="w-8 h-[1px] bg-[#A87B51]" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#8E8880] font-sans font-medium">
                Visual Monograph
              </span>
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#141312]">
              Moments of Quietude
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#47433F] font-light leading-relaxed">
            A photographic anthology of our Le Marais salon — where light, warm travertine, hand-thrown clay, and slow extraction meet.
          </p>
        </div>

        {/* Asymmetrical Editorial Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {GALLERY_PHOTOS.map((photo, index) => {
            const isWide = photo.span === "wide";
            return (
              <figure
                key={photo.id}
                onClick={() => setSelectedPhoto(photo)}
                className={`group relative overflow-hidden bg-[#E6DFD5] cursor-pointer shadow-md transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 ${
                  isWide ? "sm:col-span-2 aspect-[16/9]" : "aspect-[4/5]"
                }`}
              >
                <Image
                  src={photo.imageUrl}
                  alt={photo.title}
                  fill
                  sizes={isWide ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
                  className="object-cover object-center filter contrast-[1.04] brightness-[0.97] transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Subtle Permanent Dark Scrim at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                {/* Number Badge Top Right */}
                <span className="absolute top-4 right-4 text-[10px] uppercase font-sans tracking-[0.25em] text-white/70 bg-black/40 backdrop-blur-sm px-2.5 py-1">
                  0{index + 1}
                </span>

                {/* Caption / Title Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white transform transition-transform duration-300">
                  <span className="text-[10px] uppercase tracking-[0.26em] text-[#B88B5D] font-sans font-medium block mb-1">
                    {photo.category}
                  </span>
                  <h3 className="font-editorial text-xl sm:text-2xl text-white group-hover:text-[#F3EFEA] transition-colors leading-snug">
                    {photo.title}
                  </h3>
                  <p className="text-xs text-white/70 font-sans mt-2 line-clamp-2 font-light">
                    {photo.caption}
                  </p>
                </div>
              </figure>
            );
          })}
        </div>

        {/* Dispatch Note */}
        <div className="mt-12 text-center">
          <p className="text-xs uppercase tracking-[0.24em] text-[#8E8880] font-sans">
            Curated daily at <span className="text-[#141312] font-medium">@atelier.paris</span> · 35mm Analog Photography
          </p>
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#161514] text-[#FAF8F5] overflow-hidden shadow-2xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close image viewer"
              className="absolute top-4 right-4 z-20 p-2 bg-black/60 text-white hover:text-[#B88B5D] transition-colors"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Modal Image */}
            <div className="relative aspect-[16/10] w-full bg-[#121110]">
              <Image
                src={selectedPhoto.imageUrl}
                alt={selectedPhoto.title}
                fill
                sizes="(max-width: 1024px) 100vw, 90vw"
                className="object-cover object-center"
              />
            </div>

            {/* Modal Caption */}
            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#B88B5D] font-sans block mb-1">
                  {selectedPhoto.category}
                </span>
                <h3 className="font-editorial text-2xl text-white">
                  {selectedPhoto.title}
                </h3>
                <p className="text-sm text-white/70 font-light mt-1">
                  {selectedPhoto.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                className="self-start sm:self-auto px-5 py-2.5 border border-white/30 text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-[#141312] transition-colors"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

