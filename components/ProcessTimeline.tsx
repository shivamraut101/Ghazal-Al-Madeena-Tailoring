'use client';

import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { InView } from '@/components/core/in-view';
import { Magnetic } from '@/components/core/magnetic';
import { Spotlight } from '@/components/core/spotlight';

export default function ProcessTimeline() {
  const steps = [
    {
      num: '01',
      title: 'Fabric Selection',
      desc: 'Consult with our master textile experts to select fabric weight, weave texture, and breathability appropriate for Dubai’s seasons.',
    },
    {
      num: '02',
      title: 'Anatomical Measurement',
      desc: 'Capture over 25 precise anatomical metrics at our Al Bada’ showroom or during a VIP home measurement visit.',
    },
    {
      num: '03',
      title: 'Master Hand-Stitching',
      desc: 'Artisans hand-cut and stitch each garment with reinforced collar canvasing, precise seam alignment, and custom detailing.',
    },
    {
      num: '04',
      title: 'Final Fitting & Delivery',
      desc: 'Final fitting inspection to verify drape, shoulder pitch, and armhole movement before white-glove delivery.',
    },
  ];

  return (
    <section id="craft" className="py-24 bg-white border-b border-charcoal-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <InView>
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-bronze-600">
              Heritage Craft
            </span>
            <h2 className="heading-serif text-3xl sm:text-4xl font-bold text-charcoal-900">
              The 4-Step <span className="italic text-bronze-600 font-normal">Bespoke Journey</span>
            </h2>
            <p className="text-sm sm:text-base text-charcoal-600">
              How we translate your measurements into a comfortable, flawlessly fitted garment.
            </p>
          </div>
        </InView>

        {/* Timeline Grid with Motion Primitives SpotlightBorder Pattern */}
        <InView transition={{ duration: 0.7, delay: 0.2 }}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="relative overflow-hidden rounded-2xl bg-charcoal-900/10 hover:bg-bronze-500/40 p-[1px] transition-colors duration-500 group shadow-sm hover:shadow-luxury-hover"
              >
                {/* Spotlight Cursor-Tracking Border Glow */}
                <Spotlight
                  size={160}
                  className="from-bronze-500 via-gold-400 to-bronze-600 blur-xl"
                />

                {/* Inner Card Content */}
                <div className="relative h-full w-full rounded-[15px] bg-ivory-100 p-7 group-hover:bg-white transition-colors duration-300 flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-full bg-bronze-100 border border-bronze-300 text-bronze-700 font-serif text-lg font-bold flex items-center justify-center mb-6 group-hover:bg-charcoal-900 group-hover:text-white transition-colors">
                      {step.num}
                    </div>
                    <h3 className="heading-serif text-lg font-bold text-charcoal-900 mb-3">
                      {step.title}
                    </h3>
                    <p className="text-xs text-charcoal-600 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </InView>

        {/* Direct 1-Click WhatsApp & Call Banner */}
        <InView transition={{ duration: 0.6, delay: 0.3 }}>
          <div className="mt-16 relative overflow-hidden rounded-3xl bg-charcoal-900/10 hover:bg-bronze-500/40 p-[1px] transition-colors max-w-3xl mx-auto shadow-sm">
            <Spotlight size={280} className="from-bronze-500 via-gold-400 to-bronze-600 blur-xl" />

            <div className="relative h-full w-full rounded-[23px] bg-ivory-100 p-6 sm:p-8 text-center flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="text-left">
                <h4 className="heading-serif text-xl font-bold text-charcoal-900">Ready to Start Your Custom Fitting?</h4>
                <p className="text-xs text-charcoal-600 mt-1">Connect with our master tailor via WhatsApp right now.</p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                <Magnetic intensity={0.2} className="w-full sm:w-auto">
                  <a
                    href="https://wa.me/97143415517?text=Hello%20Ghazal%20Al%20Madeena,%20I%20would%20like%20to%20start%20my%20custom%20bespoke%20fitting."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-full transition-all shadow-md"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Chat</span>
                  </a>
                </Magnetic>

                <a
                  href="tel:043415517"
                  className="w-full sm:w-auto md:hidden inline-flex items-center justify-center gap-2 bg-charcoal-900 hover:bg-bronze-600 text-white font-semibold text-xs uppercase tracking-wider px-6 py-3.5 rounded-full transition-all"
                >
                  <Phone className="w-3.5 h-3.5 text-bronze-300" />
                  <span>Call 04 341 5517</span>
                </a>
              </div>
            </div>
          </div>
        </InView>
      </div>
    </section>
  );
}
