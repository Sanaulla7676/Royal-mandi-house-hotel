"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AboutPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/#about");
  }, [router]);

  return (
    <div className="min-h-screen bg-[#020202] pt-28 pb-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-3xl mx-auto text-center space-y-6">
        <span className="text-royal-gold text-xs uppercase tracking-[0.25em] font-bold">Our Legacy</span>
        <h1 className="text-3xl sm:text-5xl font-serif text-white font-semibold leading-tight">The Heritage of Royal Mandi</h1>
        <div className="w-16 h-[2px] bg-royal-gold mx-auto" />
        <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
          Founded in Mangalore, Royal Mandi House brings the true epicurean secrets of Yemeni and Middle Eastern culinary craft to gourmands in Karnataka. Every dish is seasoned with authentic hand-ground spices and naturally wood-smoked for a taste that is genuinely royal.
        </p>
      </div>
    </div>
  );
}
