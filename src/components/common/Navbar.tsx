"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag, User, Calendar, MapPin, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Menu", href: "/menu" },
  { name: "Rooms & Stay", href: "/rooms" },
  { name: "Offers", href: "/offers" },
  { name: "Gallery", href: "/gallery" },
  { name: "Events", href: "/events" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Track scrolling to toggle solid/translucent appearance
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on route transition
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b",
          scrolled
            ? "bg-royal-charcoal/90 backdrop-blur-md border-royal-gold/15 py-3 shadow-lg"
            : "bg-transparent border-transparent py-5"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo with Arabic Styling feel */}
            <Link href="/" className="flex flex-col">
              <span className="text-xl sm:text-2xl font-serif tracking-wider text-royal-gold font-bold">
                ROYAL MANDI
              </span>
              <span className="text-[9px] tracking-[0.25em] text-gray-400 uppercase font-sans -mt-1">
                House & Premium Stay
              </span>
            </Link>

            {/* Desktop Navigation Link Menu */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="relative text-sm font-medium transition-colors duration-300 text-gray-300 hover:text-royal-gold"
                  >
                    {link.name}
                    {isActive && (
                      <motion.span
                        layoutId="navUnderline"
                        className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-royal-gold"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* CTA & User Profile Controls */}
            <div className="hidden lg:flex items-center space-x-6">
              <Link
                href="/ordering"
                className="text-gray-300 hover:text-royal-gold transition-colors duration-300 relative p-2"
              >
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-royal-gold rounded-full" />
              </Link>
              <Link
                href="/profile"
                className="text-gray-300 hover:text-royal-gold transition-colors duration-300 p-2"
              >
                <User className="w-5 h-5" />
              </Link>
              <Link
                href="/booking"
                className="bg-gold-gradient text-royal-dark font-semibold text-xs uppercase tracking-wider px-5 py-2.5 rounded hover:opacity-90 transition-opacity duration-300 flex items-center gap-2 shadow-md gold-glow"
              >
                <Calendar className="w-4 h-4" />
                Reserve Table
              </Link>
            </div>

            {/* Mobile Actions Button Toggle */}
            <div className="flex lg:hidden items-center space-x-4">
              <Link href="/ordering" className="text-gray-300 p-2">
                <ShoppingBag className="w-5 h-5" />
              </Link>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-300 hover:text-royal-gold focus:outline-none p-2"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Drawer overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-royal-dark/98 backdrop-blur-lg pt-24 px-6 flex flex-col justify-between pb-10 lg:hidden"
          >
            <div className="flex flex-col space-y-6">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "text-xl font-medium tracking-wide border-b border-gray-800/50 pb-2",
                      isActive ? "text-royal-gold" : "text-gray-300"
                    )}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* Bottom Actions for Mobile Drawer */}
            <div className="flex flex-col space-y-4">
              <Link
                href="/booking"
                className="w-full bg-gold-gradient text-royal-dark text-center font-bold text-sm uppercase tracking-widest py-3 rounded shadow-lg"
              >
                Reserve Table
              </Link>
              <div className="flex justify-around text-gray-400 text-xs mt-6">
                <span className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-royal-gold" /> +91 824 244 5566
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-royal-gold" /> Mangalore, IN
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}