"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Flame, ArrowRight, Star } from "lucide-react";

// Import all subpages to render them sequentially in a continuous scroll layout
import AboutSection from "@/app/about/page";
import MenuSection from "@/app/menu/page";
import RoomsSection from "@/app/rooms/page";
import OffersSection from "@/app/offers/page";
import GallerySection from "@/app/gallery/page";
import EventsSection from "@/app/events/page";
import ContactSection from "@/app/contact/page";

export default function HomePage() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    // Setup intersection observer to detect active section
    const observerOptions = {
      root: null, // viewport
      rootMargin: "-20% 0px -50% 0px", // triggers when section occupies the upper-middle of the screen
      threshold: 0.1,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    const sectionIds = ["hero", "about", "menu", "rooms", "offers", "gallery", "events", "testimonials", "contact"];
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative overflow-hidden bg-[#020202] snap-y snap-mandatory scroll-smooth" style={{ height: "calc(100vh - 80px)", overflowY: "scroll" }}>
      
      {/* 1. HERO SECTION WITH CINEMATIC ATMOSPHERE & LIVE OCCUPANCY WIDGET */}
      {/* ========================= HERO SECTION ========================= */}
      <section 
        id="hero"
        className="snap-start relative min-h-screen overflow-hidden bg-black -mt-20 pt-28 pb-8 flex flex-col justify-between"
      >
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="w-full h-full object-cover"
          >
            <source src="/hero.mp4" type="video/mp4" />
          </video>

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/45" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-12 flex-grow flex items-center">
          <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
            {/* LEFT SIDE */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-400/30 bg-black/40 backdrop-blur-md"
              >
                <Flame className="w-4 h-4 text-amber-400" />
                <span className="uppercase tracking-[0.25em] text-xs text-amber-300 font-semibold">
                  Finest Arabic Dining
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: .2, duration: .8 }}
                className="text-white font-serif font-bold text-5xl md:text-6xl xl:text-7xl leading-tight"
              >
                Royal Mandi House
                <span className="block text-amber-400">
                  Luxuriate in Style
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: .4 }}
                className="max-w-xl text-gray-300 text-lg leading-8"
              >
                Experience authentic Yemeni Mandi served in luxurious
                private cabins, crafted for unforgettable family dining,
                celebrations and premium hospitality.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: .6 }}
                className="flex flex-wrap gap-5"
              >
                <button
                  onClick={() => scrollToSection("contact")}
                  className="bg-gold-gradient text-black font-bold uppercase tracking-wider px-8 py-4 rounded-lg shadow-xl hover:scale-105 transition"
                >
                  Book Now
                </button>
                <button
                  onClick={() => scrollToSection("rooms")}
                  className="border border-amber-400 text-white px-8 py-4 rounded-lg uppercase tracking-wider hover:bg-white/10 transition"
                >
                  Rooms
                </button>
              </motion.div>
            </div>

            {/* RIGHT SIDE */}
            <div className="hidden lg:flex justify-end items-center">
              <div className="relative w-[650px] h-[650px]">
                <div className="absolute inset-0 rounded-full bg-amber-500/20 blur-[120px]" />
                <Image
                  src="/hero-plate.png"
                  alt="Royal Mandi"
                  fill
                  priority
                  className="object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.8)]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* LIVE OCCUPANCY WIDGET (Nested at bottom of Hero for smooth snap flow) */}
        <div className="relative z-20 max-w-5xl mx-auto w-full px-4 mb-2">
          <div className="glass-panel rounded-xl p-5 md:p-6 flex flex-col md:flex-row items-center justify-between gap-4 gold-glow bg-black/40 backdrop-blur-md border border-royal-gold/15">
            <div className="flex items-center gap-4">
              <div className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </div>
              <span className="text-xs text-emerald-400 font-semibold tracking-wider uppercase">Live: Highly Active Dining</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-400 font-sans">Ideal for instant private family dining</span>
              <button onClick={() => scrollToSection("contact")} className="text-royal-gold hover:text-royal-gold-light text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 transition-colors">
                Reserve Spot <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT SECTION */}
      <section id="about" className="snap-start">
        <AboutSection />
      </section>

      {/* 3. MENU SECTION */}
      <section id="menu" className="snap-start">
        <MenuSection />
      </section>

      {/* 4. ROOMS SECTION */}
      <section id="rooms" className="snap-start">
        <RoomsSection />
      </section>

      {/* 5. OFFERS SECTION */}
      <section id="offers" className="snap-start">
        <OffersSection />
      </section>

      {/* 6. GALLERY SECTION */}
      <section id="gallery" className="snap-start">
        <GallerySection />
      </section>

      {/* 7. EVENTS SECTION */}
      <section id="events" className="snap-start">
        <EventsSection />
      </section>

      {/* 8. GUEST TESTIMONIAL PREVIEW */}
      <section 
        id="testimonials"
        className="snap-start min-h-screen flex flex-col justify-center py-24 max-w-4xl mx-auto px-4 text-center space-y-8"
      >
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

      {/* 9. CONTACT SECTION */}
      <section id="contact" className="snap-start">
        <ContactSection />
      </section>

      {/* FLOATING DOT NAVIGATION INDICATOR */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col gap-4">
        {[
          { id: "hero", label: "Welcome" },
          { id: "about", label: "Legacy" },
          { id: "menu", label: "Feast" },
          { id: "rooms", label: "Suites" },
          { id: "offers", label: "Combos" },
          { id: "gallery", label: "Photos" },
          { id: "events", label: "Hosting" },
          { id: "testimonials", label: "Reviews" },
          { id: "contact", label: "Reach Us" }
        ].map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              onClick={() => scrollToSection(sec.id)}
              className="group relative flex items-center justify-end"
              aria-label={`Scroll to ${sec.label}`}
            >
              {/* Tooltip */}
              <span className="absolute right-8 scale-0 group-hover:scale-100 transition-all duration-300 origin-right bg-[#050505]/95 border border-royal-gold/30 text-royal-gold text-xs uppercase tracking-wider py-1 px-3.5 rounded font-semibold font-sans pointer-events-none shadow-2xl backdrop-blur-sm">
                {sec.label}
              </span>
              
              {/* Outer Indicator Ring */}
              <div className={`relative flex items-center justify-center w-6 h-6 rounded-full transition-all duration-500 ${
                isActive ? "border border-royal-gold/80 scale-110" : "border border-transparent hover:border-royal-gold/30"
              }`}>
                {/* Inner Dot */}
                <div className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ${
                  isActive ? "bg-royal-gold shadow-[0_0_12px_#B38E5D]" : "bg-gray-600 hover:bg-gray-400"
                }`} />
              </div>
            </button>
          );
        })}
      </div>

    </div>
  );
}