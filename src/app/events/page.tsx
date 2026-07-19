"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function EventsPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/#events");
  }, [router]);

  return (
    <div className="min-h-screen bg-[#020202] pt-28 pb-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <span className="text-royal-gold text-xs uppercase tracking-[0.25em] font-bold">Bespoke Celebrations</span>
        <h1 className="text-3xl sm:text-5xl font-serif text-white font-semibold leading-tight">Private Events & Gatherings</h1>
        <div className="w-16 h-[2px] bg-royal-gold mx-auto" />
        <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
          Host your corporate lunches, personal celebrations, or family dinners in our beautifully fully-furnished luxury private cabins. We offer complete custom Arabic set menus, dedicated hosting staff, and immersive sensory atmospheres.
        </p>
        <div className="pt-6">
          <Link href="/contact" className="inline-flex items-center gap-2 bg-gold-gradient text-royal-dark font-bold text-xs uppercase tracking-widest px-8 py-4 rounded shadow-xl hover:opacity-95 transition-all">
            Inquire About Private Booking <Sparkles className="w-4 h-4 fill-current" />
          </Link>
        </div>
      </div>
    </div>
  );
}
