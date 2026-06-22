"use client";

import { useState } from "react";
import Image from "next/image";
import { BedDouble, ShieldAlert, Star, DollarSign, Sparkles, MapPin, Zap } from "lucide-react";
import { formatPrice } from "@/lib/utils";

const suites = [
  {
    id: "suite-deluxe",
    name: "Classic Deluxe Suite",
    type: "Deluxe Suite",
    price: 3499,
    amenities: ["King Size Bed", "Free Wi-Fi", "HD Smart TV", "Private Workdesk"],
    img: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "suite-royal",
    name: "Royal Golden Suite",
    type: "Royal Suite",
    price: 5499,
    amenities: ["VIP Valet Access", "24/7 Butler Support", "Private Balcony", "Premium Bath tub"],
    img: "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=600&auto=format&fit=crop",
    popular: true,
  },
  {
    id: "suite-sultani",
    name: "Grand Sultani Presidential",
    type: "Sultani Presidential",
    price: 10999,
    amenities: ["Private Majlis Hall", "Free Royal Dining Menu", "Jacuzzi Spa", "VIP Lounge access"],
    img: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=600&auto=format&fit=crop",
  },
];

export default function RoomsPage() {
  const [selectedSuite, setSelectedSuite] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#020202] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-3 mb-16">
          <span className="text-royal-gold text-xs uppercase tracking-[0.25em] font-bold">Premium Sanctuary</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white font-semibold">Luxury Suites & Guest Stays</h1>
          <div className="w-16 h-[2px] bg-royal-gold mx-auto mt-2" />
        </div>

        {/* Dynamic Suites List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {suites.map((suite) => (
            <div
              key={suite.id}
              className="glass-panel glass-panel-hover rounded-xl overflow-hidden flex flex-col justify-between relative"
            >
              {suite.popular && (
                <span className="absolute top-4 right-4 z-10 bg-gold-gradient text-royal-dark text-[9px] px-3 py-1 rounded font-bold uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3 h-3 fill-current" /> Recommended
                </span>
              )}
              
              <div className="relative h-56 w-full">
                <Image
                  src={suite.img}
                  alt={suite.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent" />
                <span className="absolute bottom-4 left-4 text-xs font-bold text-royal-gold bg-royal-charcoal px-2.5 py-1 rounded border border-royal-gold/15 font-sans">
                  {suite.type}
                </span>
              </div>

              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-lg font-serif text-white font-semibold">{suite.name}</h3>
                    <span className="text-royal-gold font-bold text-sm">{formatPrice(suite.price)}<span className="text-[10px] text-gray-500 font-sans">/night</span></span>
                  </div>
                  <ul className="space-y-2 mt-4 mb-6">
                    {suite.amenities.map((amenity, i) => (
                      <li key={i} className="text-xs text-gray-400 flex items-center gap-2">
                        <Zap className="w-3 h-3 text-royal-gold" /> {amenity}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => setSelectedSuite(suite.name)}
                  className="w-full bg-royal-charcoal border border-royal-gold/20 hover:border-royal-gold text-white hover:text-royal-gold text-xs uppercase tracking-wider py-3 rounded transition-colors duration-300 font-bold"
                >
                  Book Suite Stay
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Overlay Confirmation */}
        {selectedSuite && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <div className="glass-panel rounded-xl p-8 max-w-sm w-full text-center space-y-6 border border-royal-gold/30">
              <div className="inline-flex items-center justify-center p-3 bg-royal-gold/10 rounded-full text-royal-gold">
                <BedDouble className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-serif text-white font-bold">Stay Reservation In Progress</h3>
              <p className="text-xs text-gray-400 leading-relaxed font-sans">
                You have selected the **{selectedSuite}**. Our premium guest stays require a personalized verification protocol. Our reservation desk will call you shortly.
              </p>
              <button
                onClick={() => setSelectedSuite(null)}
                className="w-full bg-gold-gradient text-royal-dark font-bold text-xs uppercase tracking-widest py-3 rounded"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
