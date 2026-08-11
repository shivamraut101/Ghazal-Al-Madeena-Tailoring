'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Phone, Calendar, Menu, X, MessageCircle } from 'lucide-react';
import { GlowEffect } from '@/components/core/glow-effect';

interface NavbarProps {
  onOpenBooking: () => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-charcoal-900/10 shadow-sm py-2.5 sm:py-3'
          : 'bg-ivory-100/80 backdrop-blur-sm py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3.5 group flex-shrink-0">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gold-gradient flex items-center justify-center text-white font-serif font-bold text-base sm:text-xl shadow-gold-glow group-hover:scale-105 transition-transform">
              G
            </div>
            <div>
              <span className="block font-serif text-sm sm:text-lg font-bold tracking-tight text-charcoal-900 group-hover:text-bronze-600 transition-colors leading-tight">
                GHAZAL AL MADEENA
              </span>
              <span className="block text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-bronze-600 font-semibold">
                Tailoring & Textile LLC • Dubai
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-7">
            <a href="#hero" className="text-xs uppercase tracking-widest font-medium text-charcoal-700 hover:text-bronze-600 transition-colors">
              Home
            </a>
            <a href="#studio" className="text-xs uppercase tracking-widest font-medium text-charcoal-700 hover:text-bronze-600 transition-colors">
              Bespoke Studio
            </a>
            <a href="#collections" className="text-xs uppercase tracking-widest font-medium text-charcoal-700 hover:text-bronze-600 transition-colors">
              Collections
            </a>
            <a href="#craft" className="text-xs uppercase tracking-widest font-medium text-charcoal-700 hover:text-bronze-600 transition-colors">
              Craftsmanship
            </a>
            <a href="#location" className="text-xs uppercase tracking-widest font-medium text-charcoal-700 hover:text-bronze-600 transition-colors">
              Showroom
            </a>
          </nav>

          {/* Contact Actions with GlowEffect Motion Primitive */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Mobile/Tablet Call Button */}
            <a
              href="tel:043415517"
              className="flex md:hidden items-center gap-2 text-xs font-semibold text-charcoal-900 bg-white border border-charcoal-900/15 hover:border-bronze-500 hover:text-bronze-600 px-3.5 py-2 rounded-full transition-all shadow-sm"
            >
              <Phone className="w-3.5 h-3.5 text-bronze-500" />
              <span>04 341 5517</span>
            </a>

            {/* Desktop WhatsApp Direct */}
            <a
              href="https://wa.me/97143415517?text=Hello%20Ghazal%20Al%20Madeena,%20I%20would%20like%20to%20inquire%20about%20bespoke%20tailoring."
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-600/20 hover:bg-emerald-600 hover:text-white px-4 py-2 rounded-full transition-all shadow-sm"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp Chat</span>
            </a>

            {/* GlowEffect Button Wrapper */}
            <div className="relative">
              <GlowEffect
                colors={['#B89243', '#D4AF37', '#E6C575', '#B89243']}
                mode="colorShift"
                blur="soft"
                duration={3}
                scale={0.9}
              />
              <button
                onClick={onOpenBooking}
                className="relative flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-charcoal-900 text-white px-4 sm:px-5 py-2.5 rounded-full hover:bg-bronze-600 transition-all shadow-md"
              >
                <Calendar className="w-3.5 h-3.5 text-bronze-300" />
                <span>Book Fitting</span>
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={onOpenBooking}
              className="sm:hidden flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider bg-charcoal-900 text-white px-3 py-1.5 rounded-full"
            >
              <Calendar className="w-3 h-3 text-bronze-300" />
              <span>Book</span>
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1.5 sm:p-2 text-charcoal-900"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-charcoal-900/10 px-6 py-6 space-y-4 shadow-xl">
          <a
            href="#hero"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block text-xs uppercase tracking-widest text-charcoal-800 font-medium"
          >
            Home
          </a>
          <a
            href="#studio"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block text-xs uppercase tracking-widest text-charcoal-800 font-medium"
          >
            Bespoke Studio
          </a>
          <a
            href="#collections"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block text-xs uppercase tracking-widest text-charcoal-800 font-medium"
          >
            Collections
          </a>
          <a
            href="#craft"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block text-xs uppercase tracking-widest text-charcoal-800 font-medium"
          >
            Craftsmanship
          </a>
          <a
            href="#location"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block text-xs uppercase tracking-widest text-charcoal-800 font-medium"
          >
            Showroom
          </a>
          <div className="pt-4 border-t border-charcoal-900/10 flex flex-col gap-2.5">
            <a
              href="tel:043415517"
              className="flex md:hidden items-center justify-center gap-2 text-xs font-semibold text-charcoal-900 border border-charcoal-900/20 py-2.5 rounded-full"
            >
              <Phone className="w-4 h-4 text-bronze-500" />
              <span>Call 04 341 5517</span>
            </a>
            <a
              href="https://wa.me/97143415517"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-600/20 py-2.5 rounded-full"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Chat (+971 4 341 5517)</span>
            </a>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full text-xs font-bold uppercase tracking-wider bg-charcoal-900 text-white py-3 rounded-full"
            >
              Book Fitting
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
