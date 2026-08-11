'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import {
  ImageComparison,
  ImageComparisonImage,
  ImageComparisonSlider,
} from '@/components/core/image-comparison';
import { InView } from '@/components/core/in-view';
import { Magnetic } from '@/components/core/magnetic';

export default function CraftComparisonShowcase() {
  return (
    <section className="py-20 sm:py-24 bg-ivory-100 border-b border-charcoal-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <InView>
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-bronze-600">
              Interactive Transformation
            </span>
            <h2 className="heading-serif text-3xl sm:text-4xl font-bold text-charcoal-900">
              Raw Textile to <span className="italic text-bronze-600 font-normal">Hand-Stitched Royal Kandura</span>
            </h2>
            <p className="text-sm sm:text-base text-charcoal-600">
              Drag or hover the interactive slider to compare raw un-cut Japanese cotton bolt vs. the finished handcrafted Emirati Kandura.
            </p>
          </div>
        </InView>

        <InView transition={{ duration: 0.8, delay: 0.2 }}>
          <div className="max-w-5xl mx-auto">
            {/* Interactive ImageComparison Container */}
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-charcoal-900/10 bg-white">
              <ImageComparison
                className="aspect-[4/3] sm:aspect-[16/9] w-full"
                enableHover={true}
              >
                {/* Left Image: Raw Uncut Fabric Bolt */}
                <ImageComparisonImage
                  src="/images/compare_before.webp"
                  alt="Raw Un-cut Japanese Cotton Textile Bolt"
                  position="left"
                />

                {/* Right Image: Finished Handcrafted Garment */}
                <ImageComparisonImage
                  src="/images/compare_after.webp"
                  alt="Finished Handcrafted Emirati Kandura Masterpiece"
                  position="right"
                />

                {/* Metallic Bronze Slider Line & Knob */}
                <ImageComparisonSlider className="bg-bronze-400" />
              </ImageComparison>

              {/* Responsive Non-Overlapping Badges */}
              <div className="absolute top-3 left-3 z-20 pointer-events-none bg-charcoal-900/85 backdrop-blur-md text-white text-[9px] sm:text-xs font-bold uppercase tracking-wider px-2.5 sm:px-3 py-1.5 rounded-full shadow-md border border-white/10 max-w-[46%] truncate">
                <span className="sm:hidden">← Raw Cotton</span>
                <span className="hidden sm:inline">← Raw Japanese Cotton Bolt</span>
              </div>
              
              <div className="absolute top-3 right-3 z-20 pointer-events-none bg-bronze-600/95 backdrop-blur-md text-white text-[9px] sm:text-xs font-bold uppercase tracking-wider px-2.5 sm:px-3 py-1.5 rounded-full shadow-md border border-white/10 max-w-[46%] truncate">
                <span className="sm:hidden">Finished Kandura →</span>
                <span className="hidden sm:inline">Hand-Stitched Kandura Masterpiece →</span>
              </div>
            </div>

            {/* Direct WhatsApp Callout */}
            <div className="mt-6 sm:mt-8 text-center flex flex-col sm:flex-row items-center justify-between gap-4 p-5 sm:p-6 bg-white rounded-2xl border border-bronze-300/40 shadow-sm">
              <div className="text-left">
                <span className="text-xs font-bold uppercase tracking-wider text-charcoal-900 block">Experience Artisanal Precision</span>
                <span className="text-xs text-charcoal-600">Select your fabric bolt in our Al Bada showroom or request a home visit.</span>
              </div>

              <Magnetic intensity={0.2} className="w-full sm:w-auto">
                <a
                  href="https://wa.me/971509296916?text=Hello%20Ghazal%20Al%20Madeena,%20I%20saw%20your%20bespoke%20craftsmanship%20comparison%20and%20would%20like%20to%20book%20a%20fitting."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-full transition-all shadow-md"
                >
                  <MessageCircle className="w-4 h-4 flex-shrink-0" />
                  <span>Book Atelier Consultation</span>
                </a>
              </Magnetic>
            </div>
          </div>
        </InView>
      </div>
    </section>
  );
}
