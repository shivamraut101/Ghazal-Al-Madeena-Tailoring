'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, MapPin, MessageCircle, ArrowUp } from 'lucide-react';

import GazelleLogo from '@/components/GazelleLogo';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-ivory-200 border-t border-charcoal-900/10 pt-16 pb-12 text-charcoal-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-charcoal-900/10">
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="flex items-center gap-3 group">
              <GazelleLogo className="w-10 h-10" size={44} />
              <div>
                <span className="block font-serif text-lg font-bold text-charcoal-900">
                  GHAZAL AL MADEENA
                </span>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-bronze-600 font-semibold">
                  Tailoring & Textile LLC • Dubai
                </span>
              </div>
            </Link>
            <p className="text-xs text-charcoal-600 max-w-sm leading-relaxed">
              Dubai’s house for custom Emirati Kanduras, bespoke executive suits, haute couture abayas, and imported luxury textiles in Al Bada.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="tel:043415517"
                className="text-xs font-semibold text-charcoal-900 hover:text-bronze-600 flex items-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5 text-bronze-500" />
                <span>04 341 5517</span>
              </a>
              <span className="text-charcoal-300">•</span>
              <a
                href="https://wa.me/971509296916"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-emerald-700 hover:underline flex items-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-widest font-bold text-charcoal-900">Bespoke Services</h4>
            <ul className="space-y-2 text-xs text-charcoal-600">
              <li><a href="#studio" className="hover:text-bronze-600 transition-colors">Custom Emirati Kandura</a></li>
              <li><a href="#studio" className="hover:text-bronze-600 transition-colors">Italian Wool Executive Suits</a></li>
              <li><a href="#studio" className="hover:text-bronze-600 transition-colors">Haute Couture Abayas</a></li>
              <li><a href="#collections" className="hover:text-bronze-600 transition-colors">Imported Global Fabrics</a></li>
              <li><a href="#hero" className="hover:text-bronze-600 transition-colors">VIP Home & Hotel Fitting</a></li>
            </ul>
          </div>

          {/* Location & Hours */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs uppercase tracking-widest font-bold text-charcoal-900">Showroom Hours</h4>
            <div className="text-xs text-charcoal-600 space-y-1.5">
              <p className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-bronze-500 flex-shrink-0" />
                <span>Ghazal Al Madeena Tailoring and Textile LLC, Al Bada - Dubai, UAE</span>
              </p>
              <p>Sat – Mon, Wed & Thu: 9:00 AM – 10:30 PM</p>
              <p>Tuesday: 9:00 AM – 10:00 PM</p>
              <p>Friday: 10:00 AM – 10:00 PM</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-charcoal-500">
          <p>&copy; 2026 Ghazal Al Madeena Tailoring and Textile LLC. All Rights Reserved. Al Bada - Dubai.</p>
          <button
            onClick={scrollToTop}
            aria-label="Scroll back to top of page"
            className="flex items-center gap-1.5 hover:text-charcoal-900 transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
