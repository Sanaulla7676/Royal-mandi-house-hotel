"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Phone, Mail } from "lucide-react";

export default function ContactPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/#contact");
  }, [router]);

  return (
    <div className="min-h-screen bg-[#020202] pt-28 pb-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <div className="text-center space-y-3 mb-16">
          <span className="text-royal-gold text-xs uppercase tracking-[0.25em] font-bold">Connect With Us</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white font-semibold">Contact Our Reservation Desk</h1>
          <div className="w-16 h-[2px] bg-royal-gold mx-auto mt-2" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="glass-panel p-8 rounded-xl space-y-4">
            <MapPin className="w-8 h-8 text-royal-gold mx-auto" />
            <h3 className="text-white font-serif font-bold">Location</h3>
            <p className="text-xs text-gray-400 leading-relaxed">Pumpwell Circle, near National Highway, Mangalore, Karnataka 575002</p>
          </div>
          <div className="glass-panel p-8 rounded-xl space-y-4">
            <Phone className="w-8 h-8 text-royal-gold mx-auto" />
            <h3 className="text-white font-serif font-bold">Phone</h3>
            <p className="text-xs text-gray-400">+91 824 244 5566</p>
          </div>
          <div className="glass-panel p-8 rounded-xl space-y-4">
            <Mail className="w-8 h-8 text-royal-gold mx-auto" />
            <h3 className="text-white font-serif font-bold">Email</h3>
            <p className="text-xs text-gray-400">experience@royalmandi.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
