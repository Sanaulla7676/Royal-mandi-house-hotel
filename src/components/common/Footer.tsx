"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] border-t border-royal-gold/15 pt-16 pb-8 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Brand Section */}
        <div className="space-y-4">
          <Link href="/" className="flex flex-col">
            <span className="text-2xl font-serif tracking-wider text-royal-gold font-bold">
              ROYAL MANDI
            </span>
            <span className="text-[9px] tracking-[0.25em] text-gray-400 uppercase font-sans -mt-1">
              House & Premium Stay
            </span>
          </Link>
          <p className="text-sm leading-relaxed text-gray-400">
            Bringing authentic Yemeni and Arabic culinary traditions to Mangalore. Enjoy exquisite dining in our private cabins or a premium stay in our curated rooms.
          </p>
        </div>

        {/* Dynamic Navigation Links */}
        <div>
          <h3 className="text-royal-gold font-serif text-lg font-semibold mb-4 tracking-wide">Explore</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/menu" className="hover:text-royal-gold transition-colors duration-300">Our Premium Menu</Link></li>
            <li><Link href="/booking" className="hover:text-royal-gold transition-colors duration-300">Book Dining Table</Link></li>
            <li><Link href="/rooms" className="hover:text-royal-gold transition-colors duration-300">Luxury Rooms & Suites</Link></li>
            <li><Link href="/offers" className="hover:text-royal-gold transition-colors duration-300">Exclusive Combos</Link></li>
            <li><Link href="/events" className="hover:text-royal-gold transition-colors duration-300">Private Cabin Events</Link></li>
          </ul>
        </div>

        {/* Operating Hours */}
        <div>
          <h3 className="text-royal-gold font-serif text-lg font-semibold mb-4 tracking-wide">Hours</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-royal-gold shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-gray-300">Dining Cabins</p>
                <p className="text-xs text-gray-500">Daily: 11:30 AM - 11:30 PM</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-royal-gold shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-gray-300">Stay & Lodging</p>
                <p className="text-xs text-gray-500">24/7 Front Desk Support</p>
              </div>
            </li>
          </ul>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="text-royal-gold font-serif text-lg font-semibold mb-4 tracking-wide">Contact Us</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-royal-gold shrink-0 mt-0.5" />
              <span>Pumpwell Circle, near National Highway, Mangalore, Karnataka 575002</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-royal-gold shrink-0" />
              <span>+91 824 244 5566</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-royal-gold shrink-0" />
              <span>experience@royalmandi.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Social Links and Copyright Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-gray-900 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-gray-500">
          &copy; {currentYear} Royal Mandi House. All Rights Reserved.
        </p>
        <div className="flex space-x-4">
          
          {/* Custom Luxury Inline Instagram Icon */}
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noreferrer" 
            className="text-gray-500 hover:text-royal-gold transition-colors duration-300"
            aria-label="Instagram link"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
          </a>

          {/* Custom Luxury Inline Facebook Icon */}
          <a 
            href="https://facebook.com" 
            target="_blank" 
            rel="noreferrer" 
            className="text-gray-500 hover:text-royal-gold transition-colors duration-300"
            aria-label="Facebook link"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
            </svg>
          </a>

        </div>
      </div>
    </footer>
  );
}