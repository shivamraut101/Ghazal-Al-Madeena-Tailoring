'use client';

import React, { useState } from 'react';
import { Scissors, Layers, Ruler, Clock, CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { AnimatedTabs } from '@/components/core/animated-tabs';
import { SlidingNumber } from '@/components/core/sliding-number';
import { InView } from '@/components/core/in-view';
import { Magnetic } from '@/components/core/magnetic';
import { BorderTrail } from '@/components/core/border-trail';

interface BespokeStudioProps {
  onOpenBookingWithService?: (serviceName: string) => void;
}

export default function BespokeStudio({ onOpenBookingWithService }: BespokeStudioProps) {
  const [selectedGarment, setSelectedGarment] = useState('blazer');
  const [selectedFabric, setSelectedFabric] = useState('japanese_fabric');
  const [selectedFit, setSelectedFit] = useState('classic');

  const garments = [
    { id: 'blazer', label: 'Blazer', sublabel: 'From AED 550', basePrice: 550, turnaround: '3 - 5 Days' },
    { id: 'suit', label: "Men's Suit", sublabel: 'From AED 850', basePrice: 850, turnaround: '4 - 6 Days' },
    { id: 'shirt', label: 'Shirt', sublabel: 'From AED 180', basePrice: 180, turnaround: '2 - 3 Days' },
    { id: 'italian_pant', label: 'Italian Pant', sublabel: 'From AED 220', basePrice: 220, turnaround: '2 - 3 Days' },
    { id: 'emirati_kandura', label: 'Emirati Kandura', sublabel: 'From AED 220', basePrice: 220, turnaround: '2 - 3 Days' },
    { id: 'saudi_kandura', label: 'Saudi Kandura', sublabel: 'From AED 230', basePrice: 230, turnaround: '2 - 3 Days' },
    { id: 'kuwaiti_kandura', label: 'Kuwaiti Kandura', sublabel: 'From AED 240', basePrice: 240, turnaround: '2 - 3 Days' },
    { id: 'shalwar_kameez', label: 'Shalwar Kameez', sublabel: 'From AED 250', basePrice: 250, turnaround: '2 - 3 Days' },
  ];

  const fabrics = [
    { id: 'japanese_fabric', label: 'Japanese Fabric', sublabel: 'Standard Grade', multiplier: 1.0 },
    { id: 'suiting_fabric', label: 'Suiting Fabric', sublabel: '+60% Grade', multiplier: 1.6 },
    { id: 'wash_wear', label: 'Wash & Wear', sublabel: '+20% Grade', multiplier: 1.2 },
    { id: 'giza_cotton', label: 'Giza Cotton', sublabel: '+35% Grade', multiplier: 1.35 },
    { id: 'spanish_cotton', label: 'Spanish Cotton', sublabel: '+45% Grade', multiplier: 1.45 },
    { id: 'indonesian_fabric', label: 'Indonesian Fabric', sublabel: '+15% Grade', multiplier: 1.15 },
  ];

  const fits = [
    { id: 'classic', label: 'Classic Royal' },
    { id: 'slim', label: 'Modern Slim Fit' },
    { id: 'comfort', label: 'Comfort Relaxed' },
  ];

  const activeGarment = garments.find((g) => g.id === selectedGarment) || garments[0];
  const activeFabric = fabrics.find((f) => f.id === selectedFabric) || fabrics[0];

  const estimatedPrice = Math.round(activeGarment.basePrice * activeFabric.multiplier);

  const getWhatsAppUrl = () => {
    const text = `Hello Ghazal Al Madeena! I would like to inquire & book a ${activeGarment.label} using ${activeFabric.label} (Fit: ${selectedFit}). Estimated quote: AED ${estimatedPrice}.`;
    return `https://wa.me/971509296916?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="studio" className="py-24 bg-white border-y border-charcoal-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <InView>
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-bronze-600">
              Interactive Atelier
            </span>
            <h2 className="heading-serif text-3xl sm:text-4xl font-bold text-charcoal-900">
              Bespoke Garment <span className="italic text-bronze-600 font-normal">Architect</span>
            </h2>
            <p className="text-sm sm:text-base text-charcoal-600">
              Configure your garment type, select imported fabric swatches, and choose your fit profile for instant quote estimation.
            </p>
          </div>
        </InView>

        {/* Studio Grid */}
        <InView transition={{ duration: 0.7, delay: 0.2 }}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-ivory-100 p-6 sm:p-10 rounded-3xl border border-charcoal-900/10 shadow-luxury-light">
            {/* Controls (8 cols) */}
            <div className="lg:col-span-8 space-y-8">
              {/* Step 1: Garment */}
              <div>
                <label className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-charcoal-900 mb-4">
                  <Scissors className="w-4 h-4 text-bronze-600" />
                  <span>1. Choose Garment Silhouette</span>
                </label>
                <AnimatedTabs
                  tabs={garments}
                  activeId={selectedGarment}
                  onChange={setSelectedGarment}
                  layoutId="garment-pill"
                />
              </div>

              {/* Step 2: Fabric */}
              <div>
                <label className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-charcoal-900 mb-4">
                  <Layers className="w-4 h-4 text-bronze-600" />
                  <span>2. Select Imported Fabric Grade</span>
                </label>
                <AnimatedTabs
                  tabs={fabrics}
                  activeId={selectedFabric}
                  onChange={setSelectedFabric}
                  layoutId="fabric-pill"
                />
              </div>

              {/* Step 3: Fit Silhouette */}
              <div>
                <label className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-charcoal-900 mb-4">
                  <Ruler className="w-4 h-4 text-bronze-600" />
                  <span>3. Fit Cut Silhouette</span>
                </label>
                <AnimatedTabs
                  tabs={fits}
                  activeId={selectedFit}
                  onChange={setSelectedFit}
                  layoutId="fit-pill"
                />
              </div>
            </div>

            {/* Quote Card with Motion Primitives BorderTrail & SlidingNumber (4 cols) */}
            <div className="lg:col-span-4 bg-white p-7 rounded-2xl border border-bronze-300/40 shadow-luxury-hover flex flex-col justify-between relative overflow-hidden">
              {/* Animated Border Trail Primitive */}
              <BorderTrail
                size={90}
                className="bg-gradient-to-r from-bronze-500 via-gold-400 to-bronze-700 opacity-70"
              />

              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-bronze-600 block">
                  Estimated Quote
                </span>
                <div className="heading-serif text-4xl sm:text-5xl font-bold text-charcoal-900 mt-2 mb-1 flex items-center gap-1.5">
                  <span>AED</span>
                  <SlidingNumber value={estimatedPrice} />
                </div>
                <p className="text-xs text-charcoal-500">
                  Includes hand-cutting, fitting, and complimentary alterations.
                </p>

                <div className="my-6 pt-6 border-t border-charcoal-900/10 space-y-3.5 text-xs text-charcoal-700">
                  <div className="flex items-center justify-between">
                    <span className="text-charcoal-500">Garment:</span>
                    <span className="font-semibold text-charcoal-900">{activeGarment.label}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-charcoal-500">Fabric Grade:</span>
                    <span className="font-semibold text-charcoal-900">{activeFabric.label}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-charcoal-500">Turnaround:</span>
                    <span className="font-semibold text-bronze-600 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {activeGarment.turnaround}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2 text-[12px] text-charcoal-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>Master tailor precision fitting</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>Dubai home / hotel visit available</span>
                  </li>
                </ul>
              </div>

              {/* Direct 1-Click WhatsApp & Call Actions */}
              <div className="mt-8 space-y-2 relative z-10">
                <Magnetic intensity={0.15} className="w-full">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider py-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Book via WhatsApp Chat</span>
                  </a>
                </Magnetic>

                <a
                  href="tel:043415517"
                  className="w-full md:hidden bg-ivory-100 hover:bg-ivory-200 text-charcoal-900 text-[11px] font-semibold uppercase tracking-wider py-2.5 rounded-xl transition-colors flex items-center justify-center gap-1.5 border border-charcoal-900/10"
                >
                  <Phone className="w-3.5 h-3.5 text-bronze-500" />
                  <span>Call Store 04 341 5517</span>
                </a>
              </div>
            </div>
          </div>
        </InView>
      </div>
    </section>
  );
}
