'use client';

import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { Magnetic } from '@/components/core/magnetic';

export default function FloatingConcierge() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
      {/* Mobile Phone Dial */}
      <a
        href="tel:043415517"
        className="md:hidden w-12 h-12 rounded-full bg-charcoal-900 text-white flex items-center justify-center shadow-lg border border-bronze-300/40"
        aria-label="Call Showroom"
      >
        <Phone className="w-5 h-5 text-bronze-300" />
      </a>

      {/* WhatsApp Direct Concierge */}
      <Magnetic intensity={0.25}>
        <a
          href="https://wa.me/971509296916?text=Hello%20Ghazal%20Al%20Madeena,%20I%20would%20like%20to%20inquire%20about%20custom%20tailoring."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact via WhatsApp"
          className="flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 sm:px-5 sm:py-3.5 rounded-full shadow-2xl border border-emerald-400/30 transition-all text-xs font-bold uppercase tracking-wider group"
        >
          <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
            <MessageCircle className="w-4 h-4" />
          </div>
          <span className="hidden sm:inline">WhatsApp Concierge</span>
          <span className="sm:hidden">WhatsApp</span>
        </a>
      </Magnetic>
    </div>
  );
}
