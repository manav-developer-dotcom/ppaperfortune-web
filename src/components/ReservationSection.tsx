"use client";

import { useState } from "react";

export default function ReservationSection() {
  const [salon, setSalon] = useState("Main Travertine Salon");
  const [guests, setGuests] = useState("2 Guests");
  const [date, setDate] = useState("Tomorrow");
  const [timeSlot, setTimeSlot] = useState("10:00 AM — Morning Quietude");
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [specialNotes, setSpecialNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmationCode, setConfirmationCode] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestEmail) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      // Generate luxury reservation reference code
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      setConfirmationCode(`ATL-PARIS-${randomNum}`);
    }, 600);
  };

  const handleReset = () => {
    setConfirmationCode(null);
    setGuestName("");
    setGuestEmail("");
    setSpecialNotes("");
  };

  return (
    <section
      id="reserve"
      aria-label="Table Reservations and Tasting Bookings"
      className="py-24 sm:py-32 lg:py-40 bg-[#161514] text-[#FAF8F5] relative overflow-hidden"
    >
      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#A87B51]/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center space-x-3 mb-4">
            <span className="w-8 h-[1px] bg-[#B88B5D]" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#B88B5D] font-sans font-medium">
              Private Seating & Tastings
            </span>
            <span className="w-8 h-[1px] bg-[#B88B5D]" />
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white">
            Reserve Your Experience
          </h2>
          <p className="mt-4 text-white/70 text-base sm:text-lg font-light leading-relaxed font-sans">
            To preserve tranquility and unhurried service, table reservations are recommended. Walk-ins are warmly accommodated at our Travertine bar as capacity allows.
          </p>
        </div>

        {confirmationCode ? (
          /* Confirmation Success State */
          <div className="max-w-2xl mx-auto bg-[#201E1C] border border-[#B88B5D]/40 p-8 sm:p-12 shadow-2xl text-center animate-fadeIn">
            <div className="w-16 h-16 rounded-full border border-[#B88B5D] text-[#B88B5D] flex items-center justify-center mx-auto mb-6 text-2xl font-editorial">
              ✓
            </div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#B88B5D] font-sans block mb-2">
              Reservation Confirmed
            </span>
            <h3 className="font-editorial text-3xl sm:text-4xl text-white mb-4">
              We look forward to welcoming you.
            </h3>
            <p className="text-sm text-white/75 font-light font-sans max-w-md mx-auto leading-relaxed">
              A private tasting confirmation and invitation pass has been sent to{" "}
              <span className="text-white font-medium">{guestEmail}</span>.
            </p>

            <div className="mt-8 p-6 bg-[#161514] border border-white/10 text-left grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-white/50 block uppercase tracking-wider text-[10px]">Reference</span>
                <span className="font-mono text-white text-sm font-semibold tracking-wider text-[#B88B5D]">
                  {confirmationCode}
                </span>
              </div>
              <div>
                <span className="text-white/50 block uppercase tracking-wider text-[10px]">Salon</span>
                <span className="text-white font-medium">{salon}</span>
              </div>
              <div>
                <span className="text-white/50 block uppercase tracking-wider text-[10px]">Party & Timing</span>
                <span className="text-white font-medium">{guests} · {date}</span>
              </div>
              <div>
                <span className="text-white/50 block uppercase tracking-wider text-[10px]">Experience Slot</span>
                <span className="text-white font-medium">{timeSlot.split("—")[0]}</span>
              </div>
            </div>

            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={handleReset}
                className="px-8 py-3 bg-[#FAF8F5] text-[#141312] text-xs uppercase tracking-[0.22em] font-medium hover:bg-[#B88B5D] hover:text-white transition-colors"
              >
                Make Another Reservation
              </button>
            </div>
          </div>
        ) : (
          /* Interactive Reservation Form */
          <form
            onSubmit={handleSubmit}
            className="max-w-4xl mx-auto bg-[#201E1C] border border-white/10 p-8 sm:p-12 shadow-2xl"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Salon Environment Selection */}
              <div>
                <label className="block text-xs uppercase tracking-[0.22em] text-[#B88B5D] font-medium mb-3">
                  01. Choose Salon Environment
                </label>
                <div className="space-y-3">
                  {[
                    "Main Travertine Salon",
                    "Private Roastery Chamber",
                    "Courtyard Limestone Garden",
                  ].map((s) => (
                    <label
                      key={s}
                      className={`flex items-center justify-between p-3.5 border cursor-pointer transition-all duration-200 text-xs tracking-wider ${
                        salon === s
                          ? "border-[#B88B5D] bg-[#161514] text-white"
                          : "border-white/10 text-white/70 hover:border-white/30"
                      }`}
                    >
                      <span>{s}</span>
                      <input
                        type="radio"
                        name="salon"
                        value={s}
                        checked={salon === s}
                        onChange={(e) => setSalon(e.target.value)}
                        className="accent-[#B88B5D]"
                      />
                    </label>
                  ))}
                </div>
              </div>

              {/* Party Size & Date */}
              <div>
                <label className="block text-xs uppercase tracking-[0.22em] text-[#B88B5D] font-medium mb-3">
                  02. Guests & Date
                </label>
                <div className="space-y-4">
                  <div>
                    <span className="text-[11px] text-white/60 block mb-1">Party Size</span>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full bg-[#161514] border border-white/15 text-white px-4 py-3 text-xs tracking-wide focus:outline-none focus:border-[#B88B5D]"
                    >
                      <option value="1 Guest">1 Guest — Solo Contemplation</option>
                      <option value="2 Guests">2 Guests — Table for Two</option>
                      <option value="3 Guests">3 Guests — Small Party</option>
                      <option value="4 Guests">4 Guests — Salon Seating</option>
                      <option value="5-6 Guests">5 to 6 Guests — Private Chamber</option>
                    </select>
                  </div>

                  <div>
                    <span className="text-[11px] text-white/60 block mb-1">Selected Date</span>
                    <select
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-[#161514] border border-white/15 text-white px-4 py-3 text-xs tracking-wide focus:outline-none focus:border-[#B88B5D]"
                    >
                      <option value="Today">Today (Same-day check)</option>
                      <option value="Tomorrow">Tomorrow</option>
                      <option value="This Friday">This Friday</option>
                      <option value="This Saturday">This Saturday</option>
                      <option value="This Sunday">This Sunday</option>
                      <option value="Next Week">Next Week (Custom Request)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Experience / Timing */}
              <div className="md:col-span-2">
                <label className="block text-xs uppercase tracking-[0.22em] text-[#B88B5D] font-medium mb-3">
                  03. Select Experience Slot
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {[
                    "08:30 AM — Morning Quietude",
                    "11:00 AM — Viennoiserie Service",
                    "02:30 PM — Midday Salon & Teas",
                    "05:30 PM — Twilight Cupping Flight",
                  ].map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setTimeSlot(time)}
                      className={`p-3 text-left border text-xs tracking-wide transition-all ${
                        timeSlot === time
                          ? "border-[#B88B5D] bg-[#B88B5D]/20 text-white"
                          : "border-white/10 text-white/70 hover:border-white/30"
                      }`}
                    >
                      <span className="font-semibold block">{time.split("—")[0].trim()}</span>
                      <span className="text-[10px] text-white/60 block mt-0.5">
                        {time.split("—")[1]?.trim()}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Guest Details */}
              <div className="md:col-span-2 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name-input" className="block text-xs uppercase tracking-[0.2em] text-white/80 mb-2">
                    Guest Full Name *
                  </label>
                  <input
                    id="name-input"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g. Charlotte de Montalivet"
                    className="w-full bg-[#161514] border border-white/15 text-white px-4 py-3 text-xs tracking-wide placeholder:text-white/30 focus:outline-none focus:border-[#B88B5D]"
                  />
                </div>

                <div>
                  <label htmlFor="email-input" className="block text-xs uppercase tracking-[0.2em] text-white/80 mb-2">
                    Email Address *
                  </label>
                  <input
                    id="email-input"
                    type="email"
                    required
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    placeholder="e.g. charlotte@domain.com"
                    className="w-full bg-[#161514] border border-white/15 text-white px-4 py-3 text-xs tracking-wide placeholder:text-white/30 focus:outline-none focus:border-[#B88B5D]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="notes-input" className="block text-xs uppercase tracking-[0.2em] text-white/80 mb-2">
                    Special Requests or Dietary Preferences (Optional)
                  </label>
                  <input
                    id="notes-input"
                    type="text"
                    value={specialNotes}
                    onChange={(e) => setSpecialNotes(e.target.value)}
                    placeholder="e.g. Oat milk preference, allergy to hazelnuts, quiet table corner..."
                    className="w-full bg-[#161514] border border-white/15 text-white px-4 py-3 text-xs tracking-wide placeholder:text-white/30 focus:outline-none focus:border-[#B88B5D]"
                  />
                </div>
              </div>
            </div>

            {/* Submission Action */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-[11px] text-white/50 font-light">
                * We hold reserved tables for 15 minutes. No cancellation fee requested.
              </p>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-10 py-4 bg-[#FAF8F5] text-[#141312] text-xs uppercase tracking-[0.24em] font-medium hover:bg-[#B88B5D] hover:text-white transition-all duration-300 disabled:opacity-50"
              >
                {isSubmitting ? "Confirming Table..." : "Complete Reservation"}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

