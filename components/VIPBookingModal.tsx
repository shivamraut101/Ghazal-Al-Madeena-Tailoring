'use client';

import React from 'react';
import { X, Phone, MessageCircle, Navigation, MapPin, Sparkles } from 'lucide-react';

interface VIPBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export default function VIPBookingModal({ isOpen, onClose, initialService }: VIPBookingModalProps) {
  if (!isOpen) return null;

  const serviceTitle = initialService || 'Bespoke Fitting Consultation';
  const whatsappUrl = `https://wa.me/971509296916?text=${encodeURIComponent(
    `Hello Ghazal Al Madeena Tailoring! I would like to inquire & book an appointment for: ${serviceTitle}.`
  )}`;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-charcoal-900/65 backdrop-blur-md overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 border border-charcoal-900/10 shadow-2xl relative overflow-hidden my-auto max-h-[90vh] overflow-y-auto custom-modal-scroll"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-charcoal-500 hover:text-charcoal-900 bg-ivory-100 hover:bg-ivory-200 transition-colors shadow-sm z-20"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 bg-bronze-100 text-bronze-600 rounded-full flex items-center justify-center mx-auto mb-3">
            <Sparkles className="w-6 h-6" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-bronze-600 block">
            Direct Concierge
          </span>
          <h3 className="heading-serif text-2xl font-bold text-charcoal-900 mt-1">
            Connect With Our Master Tailor
          </h3>
          <p className="text-xs text-charcoal-600 mt-1">
            {serviceTitle ? `Inquiring for: ${serviceTitle}` : "Choose your preferred way to contact us in Al Bada, Dubai."}
          </p>
        </div>

        {/* Action Options */}
        <div className="space-y-3.5">
          {/* WhatsApp Direct (Desktop & Mobile) */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="w-full flex items-center justify-between bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all shadow-md group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-white">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div className="text-left">
                <span className="block text-white">Instant WhatsApp Chat</span>
                <span className="block text-[10px] text-emerald-100 font-normal lowercase">+971 50 929 6916</span>
              </div>
            </div>
            <span className="text-xs font-semibold group-hover:translate-x-1 transition-transform">→</span>
          </a>

          {/* VIP Home Visit WhatsApp (Desktop & Mobile) */}
          <a
            href={`https://wa.me/971509296916?text=${encodeURIComponent(
              `Hello Ghazal Al Madeena! I would like to request a VIP Home / Hotel Measurement visit in Dubai for: ${serviceTitle}.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="w-full flex items-center justify-between bg-ivory-100 hover:bg-ivory-200 border border-charcoal-900/10 text-charcoal-900 p-4 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-bronze-100 flex items-center justify-center text-bronze-600">
                <Navigation className="w-5 h-5" />
              </div>
              <div className="text-left">
                <span className="block text-charcoal-900">Request Home Visit</span>
                <span className="block text-[10px] text-charcoal-500 font-normal">Dubai Residences & Hotels</span>
              </div>
            </div>
            <span className="text-xs font-semibold group-hover:translate-x-1 transition-transform text-bronze-600">→</span>
          </a>

          {/* Call Landline (Mobile & Tablet Devices ONLY - Hidden on Desktop) */}
          <a
            href="tel:043415517"
            onClick={onClose}
            className="w-full flex md:hidden items-center justify-between bg-charcoal-900 hover:bg-bronze-600 text-white p-4 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all shadow-md group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white">
                <Phone className="w-5 h-5" />
              </div>
              <div className="text-left">
                <span className="block text-white">Call Showroom Line</span>
                <span className="block text-[10px] text-bronze-300 font-normal">04 341 5517 (Al Bada)</span>
              </div>
            </div>
            <span className="text-xs font-semibold group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>

        {/* Location Footer Note */}
        <div className="mt-6 pt-4 border-t border-charcoal-900/10 text-center">
          <p className="text-[11px] text-charcoal-500 flex items-center justify-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-bronze-500" />
            <span>Showroom: Ghazal Al Madeena Tailoring and Textile LLC, Al Bada - Dubai</span>
          </p>
        </div>
      </div>
    </div>
  );
}
