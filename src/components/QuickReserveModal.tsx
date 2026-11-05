"use client";

import { useEffect, useState } from "react";

interface QuickReserveModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QuickReserveModal({ isOpen, onClose }: QuickReserveModalProps) {
  const [salon, setSalon] = useState("Main Travertine Salon");
  const [guests, setGuests] = useState("2 Guests");
  const [date, setDate] = useState("Tomorrow");
  const [time, setTime] = useState("10:00 AM");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    setConfirmed(true);
  };

  const handleReset = () => {
    setConfirmed(false);
    setName("");
    setEmail("");
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Reserve a Table at ATELIER"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative max-w-lg w-full bg-[#181716] text-[#FAF8F5] p-6 sm:p-10 border border-[#B88B5D]/40 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close reservation modal"
          className="absolute top-5 right-5 text-white/60 hover:text-white transition-colors"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {confirmed ? (
          <div className="text-center py-6 animate-fadeIn">
            <div className="w-14 h-14 rounded-full border border-[#B88B5D] text-[#B88B5D] flex items-center justify-center mx-auto mb-4 text-xl font-editorial">
              ✓
            </div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#B88B5D] block mb-1">
              Table Reserved
            </span>
            <h3 className="font-editorial text-2xl text-white mb-2">
              Merci, {name}.
            </h3>
            <p className="text-xs text-white/70 leading-relaxed font-light mb-6">
              Your table for {guests} at the {salon} on {date} ({time}) has been noted. We look forward to welcoming you.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="px-6 py-2.5 bg-[#FAF8F5] text-[#141312] text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#B88B5D] hover:text-white transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <span className="text-[10px] uppercase tracking-[0.26em] text-[#B88B5D] block mb-1 font-sans">
                Quick Table Booking
              </span>
              <h3 className="font-editorial text-3xl text-white">
                Reserve at ATELIER
              </h3>
              <p className="text-xs text-white/60 font-light mt-1">
                Le Marais Flagship · 28 Rue des Blancs-Manteaux
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.18em] text-white/70 mb-1">
                  Salon Room
                </label>
                <select
                  value={salon}
                  onChange={(e) => setSalon(e.target.value)}
                  className="w-full bg-[#121110] border border-white/15 text-white px-3 py-2.5 text-xs focus:outline-none focus:border-[#B88B5D]"
                >
                  <option value="Main Travertine Salon">Main Travertine Salon</option>
                  <option value="Private Roastery Chamber">Private Roastery Chamber</option>
                  <option value="Courtyard Limestone Garden">Courtyard Limestone Garden</option>
                </select>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-white/70 mb-1">
                    Party
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full bg-[#121110] border border-white/15 text-white px-2.5 py-2.5 text-xs focus:outline-none focus:border-[#B88B5D]"
                  >
                    <option value="1 Guest">1 Guest</option>
                    <option value="2 Guests">2 Guests</option>
                    <option value="3 Guests">3 Guests</option>
                    <option value="4 Guests">4 Guests</option>
                    <option value="5-6 Guests">5-6</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-white/70 mb-1">
                    Date
                  </label>
                  <select
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-[#121110] border border-white/15 text-white px-2.5 py-2.5 text-xs focus:outline-none focus:border-[#B88B5D]"
                  >
                    <option value="Today">Today</option>
                    <option value="Tomorrow">Tomorrow</option>
                    <option value="Friday">Friday</option>
                    <option value="Saturday">Saturday</option>
                    <option value="Sunday">Sunday</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-white/70 mb-1">
                    Timing
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-[#121110] border border-white/15 text-white px-2.5 py-2.5 text-xs focus:outline-none focus:border-[#B88B5D]"
                  >
                    <option value="08:30 AM">08:30 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="12:00 PM">12:00 PM</option>
                    <option value="02:30 PM">02:30 PM</option>
                    <option value="04:30 PM">04:30 PM</option>
                    <option value="06:00 PM">06:00 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.18em] text-white/70 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full bg-[#121110] border border-white/15 text-white px-3 py-2.5 text-xs focus:outline-none focus:border-[#B88B5D]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.18em] text-white/70 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@domain.com"
                  className="w-full bg-[#121110] border border-white/15 text-white px-3 py-2.5 text-xs focus:outline-none focus:border-[#B88B5D]"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 bg-[#FAF8F5] text-[#141312] text-xs uppercase tracking-[0.24em] font-medium hover:bg-[#B88B5D] hover:text-white transition-colors"
              >
                Confirm Table
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
