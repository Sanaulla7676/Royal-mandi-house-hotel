"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { BedDouble } from "lucide-react";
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
  const router = useRouter();

  useEffect(() => {
    router.replace("/#rooms");
  }, [router]);

  const [selectedSuite, setSelectedSuite] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#020202] pt-28 pb-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-3 mb-16">
          <span className="text-royal-gold text-xs uppercase tracking-[0.25em] font-bold">Premium Sanctuary</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white font-semibold">Luxury Suites & Guest Stays</h1>
          <div className="w-16 h-[2px] bg-royal-gold mx-auto mt-2" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {suites.map((suite) => (
            <div key={suite.id} className="glass-panel rounded-xl overflow-hidden flex flex-col justify-between relative">
              <div className="relative h-56 w-full">
                <Image src={suite.img} alt={suite.name} fill className="object-cover" />
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-serif text-white font-semibold mb-2">{suite.name}</h3>
                  <span className="text-royal-gold font-bold text-sm">{formatPrice(suite.price)}/night</span>
                </div>
                <button
                  onClick={() => setSelectedSuite(suite.name)}
                  className="w-full bg-royal-charcoal border border-royal-gold/25 text-white hover:text-royal-gold text-xs uppercase tracking-wider py-3 rounded mt-4"
                >
                  Book Suite Stay
                </button>
              </div>
            </div>
          ))}
        </div>

        {selectedSuite && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="glass-panel rounded-xl p-8 max-w-sm w-full text-center space-y-6">
              <BedDouble className="w-10 h-10 text-royal-gold mx-auto" />
              <h3 className="text-xl font-serif text-white font-bold">Stay Reservation In Progress</h3>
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
