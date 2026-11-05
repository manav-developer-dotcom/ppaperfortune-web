"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Introduction from "@/components/Introduction";
import FeaturedMenu from "@/components/FeaturedMenu";
import BrandStory from "@/components/BrandStory";
import EditorialGallery from "@/components/EditorialGallery";
import ReservationSection from "@/components/ReservationSection";
import LocationHours from "@/components/LocationHours";
import Footer from "@/components/Footer";
import QuickReserveModal from "@/components/QuickReserveModal";

export default function Home() {
  const [quickReserveOpen, setQuickReserveOpen] = useState(false);

  const handleOpenReserve = () => {
    setQuickReserveOpen(true);
  };

  const handleCloseReserve = () => {
    setQuickReserveOpen(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F5] text-[#141312] selection:bg-[#201E1C] selection:text-[#FAF8F5]">
      {/* 1. Navigation */}
      <Navbar onOpenReserve={handleOpenReserve} />

      <main className="flex-1">
        {/* 2. Photographic Hero with headline and CTA */}
        <Hero onOpenReserve={handleOpenReserve} />

        {/* 3. Short Café Introduction & Manifesto */}
        <Introduction />

        {/* 4. Featured Food and Beverages */}
        <FeaturedMenu onOpenReserve={handleOpenReserve} />

        {/* 5. Brand Story & Craft Philosophy */}
        <BrandStory />

        {/* 6. Editorial Photo Gallery */}
        <EditorialGallery />

        {/* 7. Reservation Experience & Booking */}
        <ReservationSection />

        {/* 8. Location & Opening Hours */}
        <LocationHours />
      </main>

      {/* 9. Premium Editorial Footer */}
      <Footer />

      {/* Interactive Quick Reservation Modal */}
      <QuickReserveModal
        isOpen={quickReserveOpen}
        onClose={handleCloseReserve}
      />
    </div>
  );
}
