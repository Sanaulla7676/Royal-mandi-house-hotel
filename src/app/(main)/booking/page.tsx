"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar as CalendarIcon, Users, Clock, MessageSquare, CheckCircle, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const diningSlots = [
  { id: "slot-1", time: "11:30 AM" },
  { id: "slot-2", time: "1:00 PM" },
  { id: "slot-3", time: "2:30 PM" },
  { id: "slot-4", time: "7:00 PM" },
  { id: "slot-5", time: "8:30 PM" },
  { id: "slot-6", time: "10:00 PM" },
];

const cabinTypes = [
  { id: "cabin-standard", name: "Classic Majlis Cabin", capacity: "2-4 guests", price: 0 },
  { id: "cabin-royal", name: "Royal VIP Cabin", capacity: "4-8 guests", price: 500, highlight: true },
  { id: "cabin-sultani", name: "Grand Sultani Diwan", capacity: "8-16 guests", price: 1000 },
];

export default function BookingPage() {
  const [date, setDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [selectedCabin, setSelectedCabin] = useState("cabin-standard");
  const [guests, setGuests] = useState(4);
  const [requests, setRequests] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !selectedSlot) return;
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#020202] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center space-y-3 mb-12">
          <span className="text-royal-gold text-xs uppercase tracking-[0.25em] font-bold">Private Reserve</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white font-semibold">Reserve Your Private Cabin</h1>
          <div className="w-16 h-[2px] bg-royal-gold mx-auto mt-2" />
        </div>

        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.form
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              onSubmit={handleSubmit}
              className="glass-panel rounded-2xl p-6 sm:p-10 space-y-8 shadow-2xl gold-glow"
            >
              {/* DATE & GUESTS SELECTION */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs text-gray-400 uppercase tracking-wider font-semibold flex items-center gap-2">
                    <CalendarIcon className="w-4 h-4 text-royal-gold" /> Date of Dining
                  </label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split("T")[0]}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-royal-charcoal/80 border border-royal-gold/20 focus:border-royal-gold rounded-lg p-3 text-white text-sm outline-none transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs text-gray-400 uppercase tracking-wider font-semibold flex items-center gap-2">
                    <Users className="w-4 h-4 text-royal-gold" /> Number of Guests ({guests})
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="16"
                    value={guests}
                    onChange={(e) => setGuests(parseInt(e.target.value))}
                    className="w-full accent-royal-gold"
                  />
                  <div className="flex justify-between text-[10px] text-gray-500">
                    <span>1 Guest</span>
                    <span>8 Guests</span>
                    <span>16 Guests</span>
                  </div>
                </div>
              </div>

              {/* TIMING SLOTS SELECTION */}
              <div className="space-y-3">
                <label className="text-xs text-gray-400 uppercase tracking-wider font-semibold flex items-center gap-2">
                  <Clock className="w-4 h-4 text-royal-gold" /> Select Session Time Slot
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {diningSlots.map((slot) => {
                    const active = selectedSlot === slot.id;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setSelectedSlot(slot.id)}
                        className={cn(
                          "p-3 rounded-lg text-xs font-semibold uppercase tracking-wider border transition-all duration-300",
                          active
                            ? "bg-gold-gradient text-royal-dark border-transparent shadow-lg"
                            : "bg-royal-charcoal/50 border-royal-gold/10 text-gray-300 hover:border-royal-gold/35"
                        )}
                      >
                        {slot.time}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* CABIN TYPES SELECTION */}
              <div className="space-y-3">
                <label className="text-xs text-gray-400 uppercase tracking-wider font-semibold">
                  Choose Cabin Type
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {cabinTypes.map((cabin) => {
                    const active = selectedCabin === cabin.id;
                    return (
                      <button
                        key={cabin.id}
                        type="button"
                        onClick={() => setSelectedCabin(cabin.id)}
                        className={cn(
                          "p-5 rounded-xl border text-left flex flex-col justify-between transition-all duration-300",
                          active
                            ? "bg-royal-charcoal border-royal-gold gold-glow"
                            : "bg-royal-charcoal/40 border-royal-gold/10"
                        )}
                      >
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <span className={cn("text-sm font-serif font-bold", active ? "text-royal-gold" : "text-white")}>
                              {cabin.name}
                            </span>
                            {cabin.highlight && (
                              <span className="bg-royal-gold/15 text-royal-gold text-[9px] px-2 py-0.5 rounded font-sans font-semibold uppercase tracking-wider">
                                Popular
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] text-gray-500 font-sans block mb-3">{cabin.capacity}</span>
                        </div>
                        <span className="text-xs font-semibold text-gray-400 mt-2">
                          {cabin.price === 0 ? "No Cabin Charge" : `+ ?${cabin.price} Cabin Fee`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* SPECIAL REQUESTS */}
              <div className="space-y-2">
                <label className="text-xs text-gray-400 uppercase tracking-wider font-semibold flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-royal-gold" /> Special Requests (Optional)
                </label>
                <textarea
                  rows={3}
                  value={requests}
                  onChange={(e) => setRequests(e.target.value)}
                  placeholder="e.g., Birthday setup, infant seats, wheelchair assistance..."
                  className="w-full bg-royal-charcoal/80 border border-royal-gold/20 focus:border-royal-gold rounded-lg p-3 text-white text-sm outline-none transition-colors placeholder:text-gray-600 resize-none"
                />
              </div>

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="w-full bg-gold-gradient text-royal-dark font-bold uppercase tracking-widest text-xs py-4 rounded-lg shadow-xl hover:opacity-95 transition-opacity duration-300"
              >
                Confirm Luxury Reservation
              </button>
            </motion.form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-panel rounded-2xl p-8 sm:p-12 text-center space-y-6 shadow-2xl gold-glow"
            >
              <div className="inline-flex items-center justify-center p-4 bg-royal-gold/10 rounded-full text-royal-gold">
                <CheckCircle className="w-12 h-12" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif text-white font-bold">Reservation Confirmed!</h2>
              <p className="max-w-md mx-auto text-sm text-gray-400 leading-relaxed font-sans">
                Your private dining space has been reserved for **{date}** at **{diningSlots.find(s => s.id === selectedSlot)?.time}**. A digital confirmation copy has been sent to your registered phone number.
              </p>
              <div className="pt-6">
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="border border-royal-gold text-royal-gold hover:bg-royal-gold/10 text-xs uppercase tracking-widest font-bold px-8 py-3 rounded"
                >
                  Book Another Table
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
