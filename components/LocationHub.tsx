'use client';

import React, { useState } from 'react';
import { MapPin, Phone, MessageCircle, Clock, Copy, Check, Navigation } from 'lucide-react';
import { InView } from '@/components/core/in-view';
import { Magnetic } from '@/components/core/magnetic';

interface LocationHubProps {
  onOpenBooking: () => void;
}

export default function LocationHub({ onOpenBooking }: LocationHubProps) {
  const [copiedAddress, setCopiedAddress] = useState(false);

  const addressText = "Ghazal Al Madeena Tailoring and Textile LLC, Al Satwa Road, Al Bada' - Dubai, UAE";

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(addressText);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2500);
  };

  return (
    <section id="location" className="py-24 bg-ivory-200/60 border-t border-charcoal-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <InView>
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-bronze-600">
              Showroom Location
            </span>
            <h2 className="heading-serif text-3xl sm:text-4xl font-bold text-charcoal-900">
              Visit Our Atelier in <span className="italic text-bronze-600 font-normal">Al Bada'</span>
            </h2>
            <p className="text-sm sm:text-base text-charcoal-600">
              Situated in Dubai’s famous heritage tailoring district. Stop by our showroom or call for direct concierge assistance.
            </p>
          </div>
        </InView>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Information Card (5 cols) */}
          <InView transition={{ duration: 0.7, delay: 0.2 }} className="lg:col-span-5 flex">
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-charcoal-900/10 shadow-luxury-light flex flex-col justify-between space-y-6 w-full">
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <h3 className="heading-serif text-2xl font-bold text-charcoal-900">
                    Store Details
                  </h3>

                  {/* Live Status Badge */}
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold border border-emerald-600/20">
                    <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                    <span>Open Today</span>
                  </span>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-bronze-100 flex items-center justify-center text-bronze-600 flex-shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs uppercase tracking-wider font-bold text-charcoal-900">Showroom Address</h4>
                        <p className="text-xs sm:text-sm text-charcoal-600 mt-1 leading-relaxed">
                          Ghazal Al Madeena Tailoring and Textile LLC<br />
                          Al Satwa Road, Al Bada' - Dubai, UAE
                        </p>
                      </div>
                    </div>

                    {/* Copy Address Micro Action Button */}
                    <button
                      onClick={handleCopyAddress}
                      className="p-2 rounded-full bg-ivory-100 hover:bg-bronze-100 text-charcoal-700 hover:text-bronze-700 transition-colors flex-shrink-0"
                      title="Copy Address to Clipboard"
                    >
                      {copiedAddress ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-bronze-100 flex items-center justify-center text-bronze-600 flex-shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs uppercase tracking-wider font-bold text-charcoal-900">Phone Contact</h4>
                      <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
                        <a href="tel:043415517" className="font-bold text-charcoal-900 hover:text-bronze-600">
                          04 341 5517
                        </a>{' '}
                        <span className="text-charcoal-400">(Landline Store Line)</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs uppercase tracking-wider font-bold text-charcoal-900">WhatsApp Direct</h4>
                      <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
                        <a
                          href="https://wa.me/97143415517"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-emerald-700 hover:underline"
                        >
                          +971 4 341 5517 (Click to Chat)
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-bronze-100 flex items-center justify-center text-bronze-600 flex-shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs uppercase tracking-wider font-bold text-charcoal-900">Operating Hours</h4>
                      <p className="text-xs text-charcoal-600 mt-1">
                        Saturday – Thursday: 9:00 AM – 10:00 PM<br />
                        Friday: 4:00 PM – 10:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct 1-Click WhatsApp Action */}
              <div className="pt-2">
                <Magnetic intensity={0.15} className="w-full">
                  <a
                    href="https://wa.me/97143415517?text=Hello%20Ghazal%20Al%20Madeena,%20I%20would%20like%20to%20schedule%20an%20atelier%20fitting%20in%20Al%20Bada'."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider py-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </Magnetic>
              </div>
            </div>
          </InView>

          {/* Map Container (7 cols) */}
          <InView transition={{ duration: 0.7, delay: 0.3 }} className="lg:col-span-7 flex">
            <div className="bg-white p-3 rounded-3xl border border-charcoal-900/10 shadow-luxury-light min-h-[420px] overflow-hidden w-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14436.425123985172!2d55.2678!3d25.2155!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f429177a64115%3A0xb7f5f9e7bb3e2a2c!2sAl%20Bada&#39;%20-%20Dubai!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae"
                className="w-full h-full min-h-[400px] rounded-2xl border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ghazal Al Madeena Tailoring Al Bada Dubai Location"
              />
            </div>
          </InView>
        </div>
      </div>
    </section>
  );
}
