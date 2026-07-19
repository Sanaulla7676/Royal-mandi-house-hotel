"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag, User, Calendar, MapPin, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import AnimatedName from "@/components/ui/AnimatedName";

const navLinks = [
  { name: "Home", href: "/#hero" },
  { name: "About", href: "/#about" },
  { name: "Menu", href: "/#menu" },
  { name: "Rooms & Stay", href: "/#rooms" },
  { name: "Offers", href: "/#offers" },
  { name: "Gallery", href: "/#gallery" },
  { name: "Events", href: "/#events" },
  { name: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Track scrolling to toggle translucency and borders
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on route transitions
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b",
          scrolled
            ? "bg-royal-charcoal/90 backdrop-blur-md border-royal-borderGray py-3 shadow-lg"
            : "bg-transparent border-transparent py-5"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo with letter-by-letter Animated Name */}
            <Link href="/" className="flex flex-col group">
              <AnimatedName 
                text="ROYAL MANDI" 
                className="text-xl sm:text-2xl font-serif tracking-wider text-royal-gold font-bold"
                delay={0.15}
              />
              <span className="text-[9px] tracking-[0.25em] text-royal-mutedGray uppercase font-sans -mt-1 group-hover:text-royal-gold transition-colors duration-300">
                House & Premium Stay
              </span>
            </Link>

            {/* Desktop Navigation links */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="relative text-sm font-medium transition-colors duration-300 text-gray-600 hover:text-royal-gold"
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

            {/* Desktop Call to Actions */}
            <div className="hidden lg:flex items-center space-x-6">
              <Link
                href="/menu"
                className="text-gray-500 hover:text-royal-gold transition-colors duration-300 relative p-2"
              >
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-royal-gold rounded-full animate-pulse" />
              </Link>
              <Link
                href="/profile"
                className="text-gray-500 hover:text-royal-gold transition-colors duration-300 p-2"
              >
                <User className="w-5 h-5" />
              </Link>
              <Link
                href="/booking"
                className="bg-gold-gradient text-royal-lightBg font-semibold text-xs uppercase tracking-wider px-5 py-2.5 rounded hover:opacity-90 transition-all duration-300 flex items-center gap-2 shadow-md"
              >
                <Calendar className="w-4 h-4" />
                Reserve Table
              </Link>
            </div>

            {/* Mobile Navigation Toggle */}
            <div className="flex lg:hidden items-center space-x-4">
              <Link href="/menu" className="text-gray-500 p-2">
                <ShoppingBag className="w-5 h-5" />
              </Link>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-500 hover:text-royal-gold focus:outline-none p-2"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-royal-lightBg pt-24 px-6 flex flex-col justify-between pb-10 lg:hidden"
          >
            <div className="flex flex-col space-y-6">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "text-xl font-medium tracking-wide border-b border-royal-borderGray pb-2",
                      isActive ? "text-royal-gold" : "text-gray-500"
                    )}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            <div className="flex flex-col space-y-4">
              <Link
                href="/booking"
                className="w-full bg-gold-gradient text-royal-lightBg text-center font-bold text-sm uppercase tracking-widest py-3.5 rounded shadow-lg"
              >
                Reserve Table
              </Link>
              <div className="flex justify-around text-gray-500 text-xs mt-6 font-sans">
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