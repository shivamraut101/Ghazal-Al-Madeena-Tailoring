'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { MotionAccordion } from '@/components/core/accordion';
import { InView } from '@/components/core/in-view';
import { Magnetic } from '@/components/core/magnetic';

export default function FaqSection() {
  const faqs = [
    {
      q: 'How long does custom tailoring take for Kanduras and Suits?',
      a: 'Custom Emirati Kanduras take 2 to 3 business days. Executive Italian wool suits take 4 to 6 days. Express turnaround (within 24-48 hours) is available upon request for urgent events.',
    },
    {
      q: 'How does the VIP Home / Hotel measurement service work across Dubai?',
      a: 'Our master tailor comes to your private residence, hotel suite, or office anywhere in Dubai with fabric swatches, collar samples, and precision measurement equipment.',
    },
    {
      q: 'What is the difference between Japanese Toyobo Cotton and Egyptian Giza Cotton?',
      a: 'Japanese Toyobo cotton offers a crisp, silky feel with high wrinkle resistance, making it ideal for daily formal Kanduras. Egyptian Giza cotton is softer and heavier with a natural subtle luster.',
    },
    {
      q: 'Are complimentary fitting alterations included with custom orders?',
      a: 'Yes, 100%! Every custom garment stitched by Ghazal Al Madeena includes complimentary fitting adjustments to guarantee a flawless fit.',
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
                href="https://wa.me/97143415517?text=Hello%20Ghazal%20Al%20Madeena,%20I%20have%20a%20question%20about%20custom%20tailoring."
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
