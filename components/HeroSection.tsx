'use client';

import React from 'react';
import Image from 'next/image';
import { Phone, ArrowRight, Sparkles, MessageCircle, Star } from 'lucide-react';
import { AnimatedNumberInView } from '@/components/core/animated-number-in-view';
import { TextRoll } from '@/components/core/text-roll';
import { GlowEffect } from '@/components/core/glow-effect';
import { TextEffect } from '@/components/core/text-effect';
import { InView } from '@/components/core/in-view';
import { Magnetic } from '@/components/core/magnetic';

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export default function HeroSection({ onOpenBooking }: HeroSectionProps) {
  return (
    <section className="relative pt-24 sm:pt-32 pb-16 sm:pb-24 bg-ivory-100 overflow-hidden">
      {/* Background Decorative Accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-radial pointer-events-none opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <InView transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bronze-100/70 border border-bronze-300/40 backdrop-blur-sm text-xs sm:text-sm font-serif">
                <Sparkles className="w-3.5 h-3.5 text-bronze-600 animate-pulse" />
                <TextRoll className="text-charcoal-700 font-medium">Al Bada - Dubai</TextRoll>
                <span className="text-bronze-400">•</span>
                <span className="text-bronze-600 font-semibold">Master Tailors</span>
              </div>
            </InView>

            <div className="space-y-2">
              <h1 className="heading-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-charcoal-900 leading-[1.1]">
                Bespoke Tailoring <br className="hidden sm:inline" />
                <span className="italic text-bronze-600 font-normal">Redefined for Dubai</span>
              </h1>
              <p className="text-base sm:text-lg text-charcoal-600 max-w-2xl font-sans pt-2 leading-relaxed">
                <TextEffect per="word">
                  Ghazal Al Madeena crafts custom Emirati Kanduras, Italian wool executive suits, and haute couture abayas with 30+ years of master hand-stitching in Al Bada, Dubai.
                </TextEffect>
              </p>
            </div>

            {/* CTAs with GlowEffect & Magnetic Motion Primitives */}
            <InView transition={{ duration: 0.6, delay: 0.3 }}>
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                {/* Primary CTA with Glow Effect */}
                <Magnetic intensity={0.2} className="w-full sm:w-auto flex-shrink-0">
                  <div className="relative w-full sm:w-auto">
                    <GlowEffect
                      colors={['#B89243', '#D4AF37', '#E6C575', '#B89243']}
                      mode="colorShift"
                      blur="medium"
                      duration={3.5}
                      scale={0.92}
                    />
                    <button
                      onClick={onOpenBooking}
                      className="relative w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-charcoal-900 hover:bg-bronze-600 text-white font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-full transition-all shadow-luxury-hover group whitespace-nowrap"
                    >
                      <Sparkles className="w-4 h-4 text-bronze-300 group-hover:rotate-12 transition-transform flex-shrink-0" />
                      <span className="whitespace-nowrap">BOOK VIP FITTING CONSULTATION</span>
                      <ArrowRight className="w-4 h-4 text-bronze-300 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                    </button>
                  </div>
                </Magnetic>

                {/* Secondary Direct WhatsApp Action */}
                <Magnetic intensity={0.15} className="w-full sm:w-auto flex-shrink-0">
                  <a
                    href="https://wa.me/971509296916?text=Hello%20Ghazal%20Al%20Madeena,%20I%20would%20like%20to%20inquire%20about%20custom%20tailoring."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider px-7 py-4 rounded-full transition-all shadow-md hover:shadow-lg whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-white flex-shrink-0" />
                    <span className="whitespace-nowrap">WHATSAPP DIRECT CHAT</span>
                  </a>
                </Magnetic>

                {/* Direct Store Call Line (Mobile & Tablet Only - Hidden on Desktop Web) */}
                <a
                  href="tel:043415517"
                  className="w-full sm:w-auto lg:hidden inline-flex items-center justify-center gap-2 text-charcoal-600 hover:text-charcoal-900 font-sans text-xs font-semibold uppercase tracking-wider transition-colors px-3 py-3.5 whitespace-nowrap flex-shrink-0"
                >
                  <Phone className="w-3.5 h-3.5 text-bronze-500 flex-shrink-0" />
                  <span className="whitespace-nowrap">Call Store 04 341 5517</span>
                </a>
              </div>
            </InView>

            {/* Key Trust Stats with AnimatedNumberInView */}
            <InView transition={{ duration: 0.7, delay: 0.4 }}>
              <div className="pt-6 border-t border-charcoal-900/10 grid grid-cols-3 gap-4 sm:gap-6">
                <div>
                  <div className="flex items-baseline gap-0.5 heading-serif text-2xl sm:text-3xl font-bold text-charcoal-900">
                    <AnimatedNumberInView value={30} />
                    <span>+</span>
                  </div>
                  <span className="text-[11px] sm:text-xs text-charcoal-600 font-medium block mt-0.5">Years Craft Heritage</span>
                </div>

                <div>
                  <div className="flex items-baseline gap-0.5 heading-serif text-2xl sm:text-3xl font-bold text-charcoal-900">
                    <AnimatedNumberInView value={15} />
                    <span>k+</span>
                  </div>
                  <span className="text-[11px] sm:text-xs text-charcoal-600 font-medium block mt-0.5">Garments Hand-Fitted</span>
                </div>

                <div>
                  <div className="flex items-baseline gap-0.5 heading-serif text-2xl sm:text-3xl font-bold text-charcoal-900">
                    <AnimatedNumberInView value={100} />
                    <span>%</span>
                  </div>
                  <span className="text-[11px] sm:text-xs text-charcoal-600 font-medium block mt-0.5">Guaranteed Perfect Fit</span>
                </div>
              </div>
            </InView>
          </div>

          {/* Right Editorial Workshop Image Card (5 cols) */}
          <InView transition={{ duration: 0.8, delay: 0.3 }} className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-luxury-hover border-2 border-bronze-300/40 group bg-ivory-200">
                <Image
                  src="/images/hero.webp"
                  alt="Ghazal Al Madeena Master Tailor Hand-Stitching Garment in Dubai Atelier"
                  fill
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  priority
                />

                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/80 via-transparent to-transparent pointer-events-none" />

                {/* Floating Atelier Badge */}
                <div className="absolute bottom-6 left-6 right-6 p-4 sm:p-5 rounded-2xl bg-white/90 backdrop-blur-md border border-white/20 shadow-xl text-left z-10">
                  <div className="flex items-center gap-1.5 text-amber-500 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                    <span className="text-xs font-bold text-charcoal-900 ml-1">5.0 Star Master Tailoring</span>
                  </div>
                  <h3 className="font-serif text-sm sm:text-base font-bold text-charcoal-900">Al Bada Master Craftsmanship</h3>
                  <p className="text-[11px] sm:text-xs text-charcoal-600 mt-0.5">Italian wools, Japanese cottons & bespoke hand embroidery.</p>
                </div>
              </div>

              {/* Decorative Glass Ring Accent */}
              <div className="absolute -bottom-6 -right-6 w-28 h-28 rounded-full border-4 border-bronze-400/30 pointer-events-none hidden sm:block" />
            </div>
          </InView>
        </div>
      </div>
    </section>
  );
}
