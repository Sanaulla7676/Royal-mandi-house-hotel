"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Sparkles, Gift, Flame } from "lucide-react";
import { formatPrice } from "@/lib/utils";

const comboOffers = [
  {
    title: "Sultani Couple Feast",
    desc: "1 Half Chicken Mandi, 2 Mint Lemonades, 1 Saffron Kunafa dessert. Ideal for couples seeking a royal date.",
    price: 799,
    originalPrice: 949,
    tag: "Most Popular",
  },
  {
    title: "Sovereign Family Platter",
    desc: "1 Full Royal Mutton Mandi, 1 Crispy Falafel Platter, 4 Arabic Mint drinks, 2 Kunafas. Perfect for 4-5 guests.",
    price: 1999,
    originalPrice: 2499,
    tag: "Best Value",
  },
];

export default function OffersPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/#offers");
  }, [router]);

  return (
    <div className="min-h-screen bg-[#020202] pt-28 pb-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <div className="text-center space-y-3 mb-16">
          <span className="text-royal-gold text-xs uppercase tracking-[0.25em] font-bold">Exclusive Deals</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white font-semibold">Sultani Combos & Offers</h1>
          <div className="w-16 h-[2px] bg-royal-gold mx-auto mt-2" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {comboOffers.map((offer, idx) => (
            <div key={idx} className="glass-panel rounded-2xl p-8 relative flex flex-col justify-between shadow-2xl border border-royal-gold/15 hover:border-royal-gold/40 transition-all duration-300">
              {offer.tag && (
                <span className="absolute -top-3.5 right-6 bg-gold-gradient text-royal-dark text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-wider flex items-center gap-1 shadow-lg">
                  <Flame className="w-3 h-3 fill-current" /> {offer.tag}
                </span>
              )}
              <div className="space-y-4">
                <h3 className="text-2xl font-serif font-bold text-white flex items-center gap-2">
                  <Gift className="w-5 h-5 text-royal-gold" /> {offer.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">{offer.desc}</p>
                <div className="flex items-center gap-3 pt-2">
                  <span className="text-royal-gold font-bold text-2xl">{formatPrice(offer.price)}</span>
                  <span className="text-xs text-gray-500 line-through">{formatPrice(offer.originalPrice)}</span>
                </div>
              </div>
              <div className="pt-8">
                <Link href="/menu" className="w-full block text-center bg-gold-gradient text-royal-dark font-bold uppercase tracking-widest text-xs py-4 rounded shadow-xl hover:opacity-95 transition-all duration-300 flex items-center justify-center gap-2">
                  Order Now <Sparkles className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
