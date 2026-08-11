'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { MotionAccordion } from '@/components/core/accordion';
import { InView } from '@/components/core/in-view';
import { Magnetic } from '@/components/core/magnetic';

export default function FaqSection() {
  const faqs = [
    {
      q: 'What are the main style differences between Emirati, Saudi, and Kuwaiti Kanduras?',
      a: 'Emirati Kanduras feature a clean collarless neckline with traditional hand embroidery (tardaz) and a loose tarboosh tassel. Saudi Kanduras feature a structured high collar, rigid front placket press, and double-button cuffs. Kuwaiti Kanduras feature a collarless, modern slim-fit silhouette designed for a sleek, fluid drape.',
    },
    {
      q: 'Do you stitch custom Safari Suits and Pakistani Dress (Shalwar Kameez & Waistcoat)?',
      a: 'Yes, absolutely! We specialize in bespoke tropical 4-pocket Safari Suits in breathable French linen/cotton blends, as well as classic Pakistani Shalwar Kameez, Kurta Pajamas, and velvet/silk embroidered Waistcoats (Waskit).',
    },
    {
      q: 'How fast can you perform Shirt and Pant Alterations in Dubai?',
      a: 'We offer express same-day or 24-hour alteration services for shirt sleeve shortening, waist resizing, trouser tapering, hem adjustments, and suit jacket recuts at our Al Bada Satwa atelier.',
    },
    {
      q: 'How long does custom tailoring take for Kanduras and Bespoke Suits?',
      a: 'Custom Emirati, Saudi, and Kuwaiti Kanduras take 2 to 3 business days. Executive Italian wool suits and blazers take 4 to 6 days. Express 24-hour turnaround is available upon request for urgent events.',
    },
    {
      q: 'How does the VIP Home / Hotel measurement service work across Dubai?',
      a: 'Our master tailor brings fabric swatches, collar samples, and measurement tools directly to your home, office, or hotel anywhere in Dubai for private fitting.',
    },
    {
      q: 'Are complimentary fitting adjustments included with custom orders?',
      a: 'Yes, 100%! Every custom Kandura, suit, blazer, safari suit, or Pakistani dress stitched by Ghazal Al Madeena includes complimentary post-stitching fitting adjustments.',
    },
  ];

  return (
    <section className="py-24 bg-ivory-100 border-b border-charcoal-900/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <InView>
          <div className="text-center mb-16 space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-bronze-600">
              Client Guidance
            </span>
            <h2 className="heading-serif text-3xl sm:text-4xl font-bold text-charcoal-900">
              Frequently Asked <span className="italic text-bronze-600 font-normal">Questions</span>
            </h2>
            <p className="text-sm sm:text-base text-charcoal-600">
              Everything you need to know about bespoke fitting, turnaround times, and fabric selection.
            </p>
          </div>
        </InView>

        {/* Motion Primitive Accordion */}
        <InView transition={{ duration: 0.7, delay: 0.2 }}>
          <MotionAccordion items={faqs} />

          {/* Quick WhatsApp Question */}
          <div className="mt-12 text-center p-6 bg-white rounded-2xl border border-bronze-300/40 shadow-sm max-w-lg mx-auto">
            <p className="text-xs font-semibold text-charcoal-900 mb-3">Have a specific custom request or fabric question?</p>
            <Magnetic intensity={0.2} className="inline-block">
              <a
                href="https://wa.me/971509296916?text=Hello%20Ghazal%20Al%20Madeena,%20I%20have%20a%20question%20about%20custom%20tailoring."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-full transition-all shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Ask Master Tailor on WhatsApp</span>
              </a>
            </Magnetic>
          </div>
        </InView>
      </div>
    </section>
  );
}
