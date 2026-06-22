"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { Calendar, BedDouble, Utensils, Star, ShieldCheck, Flame, ArrowRight } from "lucide-react";
import { formatPrice } from "@/lib/utils";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: "easeOut" } 
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

export default function HomePage() {
  return (
    <div className="relative overflow-hidden bg-[#020202]">
      
      {/* 1. HERO SECTION WITH CINEMATIC ATMOSPHERE */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-10">
        {/* Dark Cinematic Vignette Backdrop */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop"
            alt="Cinematic Culinary Background"
            fill
            priority
            className="object-cover opacity-30 scale-105 motion-safe:animate-[pulse_10s_infinite]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020202] via-transparent to-[#020202]/70" />
          <div className="absolute inset-0 bg-radial-gradient(circle_at_center,_transparent_30%,_#020202_100%)" />
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-royal-charcoal/80 border border-royal-gold/20 backdrop-blur-md text-royal-gold text-xs tracking-widest uppercase font-semibold"
          >
            <Flame className="w-3.5 h-3.5 animate-pulse text-amber-500" />
            The Epitome of Arabic Fine Dining in Mangalore
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-white leading-tight"
          >
            Savor Royal Traditions, <br />
            <span className="text-royal-gold bg-clip-text">Luxuriate in Style</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="max-w-2xl mx-auto text-sm sm:text-base text-gray-400 leading-relaxed font-sans"
          >
            Immerse yourself in authentic Yemeni Mandi inside premium private cabins or relax in our boutique luxury guest suites. Designed exclusively for families and gourmands.
          </motion.p>

          {/* Quick Dual CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Link
              href="/booking"
              className="w-full sm:w-auto bg-gold-gradient text-royal-dark font-bold uppercase tracking-wider text-xs px-8 py-4 rounded shadow-xl gold-glow hover:opacity-90 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" /> Book Luxury Cabin
            </Link>
            <Link
              href="/rooms"
              className="w-full sm:w-auto bg-transparent text-white border border-royal-gold/40 hover:border-royal-gold font-bold uppercase tracking-wider text-xs px-8 py-4 rounded hover:bg-royal-gold/5 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <BedDouble className="w-4 h-4" /> Book Premium Stay
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. LIVE OCCUPANCY WIDGET */}
      <section className="relative z-20 max-w-5xl mx-auto -mt-12 px-4">
        <div className="glass-panel rounded-xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 gold-glow">
          <div className="flex items-center gap-4">
            <div className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-widest font-semibold">Live Dining Cabins Occupancy</p>
              <p className="text-lg font-serif text-white font-bold">14 out of 18 Premium Cabins Available</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-500 font-sans">Ideal for instant private family dining</span>
            <Link href="/booking" className="text-royal-gold hover:text-royal-gold-light text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 transition-colors">
              Reserve Spot <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. SIGNATURE CUISINE HIGHLIGHTS */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-16">
          <span className="text-royal-gold text-xs uppercase tracking-[0.25em] font-bold">The Royal Feast</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-white font-semibold">Our Signature Mandi Dishes</h2>
          <div className="w-16 h-[2px] bg-royal-gold mx-auto mt-2" />
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[
            {
              title: "Royal Mutton Mandi",
              desc: "Aged premium lamb, naturally smoked, slow-cooked for 6 hours, paired with traditional spiced basmati rice.",
              price: 849,
              img: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop",
            },
            {
              title: "Sultani Chicken Mandi",
              desc: "Tender local chicken marinated in rare Yemeni spices, charcoal baked and served with hand-ground spicy salsa.",
              price: 499,
              img: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?q=80&w=600&auto=format&fit=crop",
            },
            {
              title: "Grand Mandi Feast Platter",
              desc: "The royal choice: Lamb shoulders, seasoned chicken, premium falafel, saffron rice, salads, and fresh Arabic flatbreads.",
              price: 2199,
              img: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?q=80&w=600&auto=format&fit=crop",
            },
          ].map((dish, idx) => (
            <motion.div
              key={idx}
              variants={fadeInUp}
              className="glass-panel glass-panel-hover rounded-xl overflow-hidden group flex flex-col justify-between"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={dish.img}
                  alt={dish.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <span className="absolute bottom-4 right-4 bg-royal-charcoal text-royal-gold px-3 py-1 text-sm font-bold font-serif rounded border border-royal-gold/25">
                  {formatPrice(dish.price)}
                </span>
              </div>
              <div className="p-6 space-y-3">
                <h3 className="text-xl font-serif text-white font-semibold group-hover:text-royal-gold transition-colors duration-300">
                  {dish.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {dish.desc}
                </p>
              </div>
              <div className="p-6 pt-0">
                <Link
                  href="/menu"
                  className="w-full block text-center border border-royal-gold/20 group-hover:border-royal-gold/60 text-gray-300 group-hover:text-royal-gold text-xs uppercase tracking-wider py-2.5 rounded transition-colors duration-300 font-semibold"
                >
                  Order Online
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 4. PREMIUM SUITES ADVERTISEMENT */}
      <section className="bg-royal-charcoal/40 border-y border-royal-gold/10 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-royal-gold text-xs uppercase tracking-[0.25em] font-bold">Unwind & Indulge</span>
            <h2 className="text-3xl sm:text-4xl font-serif text-white font-semibold leading-tight">
              Bespoke Luxury Stays In The Heart of Mangalore
            </h2>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Step into elegant sanctuary space with high ceilings, luxurious plush furnishings, private balconies, and dedicated 24-hour service hosts. Perfect for travelers seeking high-end privacy.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="flex items-center gap-2.5 text-gray-300 text-sm">
                <ShieldCheck className="w-5 h-5 text-royal-gold" /> Secure VIP Parking
              </div>
              <div className="flex items-center gap-2.5 text-gray-300 text-sm">
                <Utensils className="w-5 h-5 text-royal-gold" /> 24/7 Room Service Mandi
              </div>
            </div>
            <div className="pt-4">
              <Link
                href="/rooms"
                className="inline-flex items-center gap-2 bg-gold-gradient text-royal-dark font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded shadow-lg hover:opacity-95 transition-opacity"
              >
                Explore Suites <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Visual Previews */}
          <div className="grid grid-cols-2 gap-4">
            <div className="relative h-80 rounded-lg overflow-hidden border border-royal-gold/10">
              <Image
                src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=500&auto=format&fit=crop"
                alt="Luxury Royal Suite"
                fill
                className="object-cover hover:scale-102 transition-transform duration-500"
              />
            </div>
            <div className="relative h-80 rounded-lg overflow-hidden border border-royal-gold/10 mt-6">
              <Image
                src="https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=500&auto=format&fit=crop"
                alt="Executive Suite Bath"
                fill
                className="object-cover hover:scale-102 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. GUEST TESTIMONIAL PREVIEW */}
      <section className="py-24 max-w-4xl mx-auto px-4 text-center space-y-8">
        <div className="flex justify-center space-x-1 text-royal-gold">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-current" />
          ))}
        </div>
        <blockquote className="font-serif text-xl sm:text-2xl text-gray-200 leading-relaxed italic">
          &ldquo;The private cabins are remarkable. Having authentic, steaming Mandi delivered in a pristine space felt incredibly royal. Truly the finest premium hospitality venue in Mangalore!&rdquo;
        </blockquote>
        <div className="space-y-1">
          <p className="text-white font-semibold font-sans">Rajesh K. Kamath</p>
          <p className="text-xs text-royal-gold uppercase tracking-widest font-sans">Google Verified Reviewer</p>
        </div>
      </section>

    </div>
  );
}