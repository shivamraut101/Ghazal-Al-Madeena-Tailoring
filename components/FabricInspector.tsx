'use client';

import React, { useState } from 'react';
import { Sparkles, MessageCircle, Copy, Check } from 'lucide-react';
import { AnimatedTabs } from '@/components/core/animated-tabs';
import { InView } from '@/components/core/in-view';
import { Magnetic } from '@/components/core/magnetic';
import { TransitionPanel } from '@/components/core/transition-panel';

export default function FabricInspector() {
  const [selectedFabric, setSelectedFabric] = useState('toyobo');
  const [copiedCode, setCopiedCode] = useState(false);

  const fabricTabs = [
    { id: 'toyobo', label: 'Japanese Toyobo Cotton', sublabel: 'Osaka, Japan' },
    { id: 'giza', label: 'Egyptian Giza 87 Cotton', sublabel: 'Nile Delta, Egypt' },
    { id: 'wool', label: 'Super 150s Italian Wool', sublabel: 'Biella, Italy' },
    { id: 'cashmere', label: 'Loro Piana Cashmere', sublabel: 'Quarona, Italy' },
  ];

  const fabricsList = [
    {
      id: 'toyobo',
      name: 'Japanese Toyobo Cotton',
      code: 'SWATCH-JPN-TOYOBO-120',
      type: 'Emirati Kandura Essential',
      origin: 'Osaka, Japan',
      weight: '120g / m²',
      season: 'Dubai Summer & All Year',
      desc: 'Silky smooth feel with natural wrinkle resistance. The gold standard for royal Emirati Kanduras in the UAE.',
      image: '/images/kandura.webp',
    },
    {
      id: 'giza',
      name: 'Egyptian Giza 87 Cotton',
      code: 'SWATCH-EGY-GIZA-140',
      type: 'Bespoke Shirts & Kanduras',
      origin: 'Nile Delta, Egypt',
      weight: '140g / m²',
      season: 'All-Year Comfort',
      desc: 'Extra-long staple cotton fibers woven for luminous sheen, extreme durability, and soft hand-feel.',
      image: '/images/textiles.webp',
    },
    {
      id: 'wool',
      name: 'Super 150s Italian Wool',
      code: 'SWATCH-ITA-WOOL-150',
      type: 'Executive Business Suits',
      origin: 'Biella, Italy',
      weight: '240g / m²',
      season: 'Autumn / Winter / Air-Con',
      desc: 'Lightweight worsted wool with high twist count. Drapes naturally and resists creasing during executive travel.',
      image: '/images/suit.webp',
    },
    {
      id: 'cashmere',
      name: 'Loro Piana Cashmere',
      code: 'SWATCH-ITA-CASHMERE-320',
      type: 'Winter Bishts & Overcoats',
      origin: 'Quarona, Italy',
      weight: '320g / m²',
      season: 'Winter & Evening Gala',
      desc: 'Ultra-rare cashmere fibers sourced for velvety warmth, opulent soft touch, and regal presence.',
      image: '/images/abaya.webp',
    },
  ];

  const activeIndex = fabricTabs.findIndex((t) => t.id === selectedFabric);
  const current = fabricsList[activeIndex >= 0 ? activeIndex : 0];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(current.code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  return (
    <section className="py-20 sm:py-24 bg-white border-b border-charcoal-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <InView>
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-bronze-600">
              Textile Library
            </span>
            <h2 className="heading-serif text-3xl sm:text-4xl font-bold text-charcoal-900">
              Fabric Swatch <span className="italic text-bronze-600 font-normal">Inspector</span>
            </h2>
            <p className="text-sm sm:text-base text-charcoal-600">
              Inspect origin details, weave metrics, and climate recommendations for our imported global textiles.
            </p>
          </div>
        </InView>

        <InView transition={{ duration: 0.7, delay: 0.2 }}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-ivory-100 p-5 sm:p-10 rounded-3xl border border-charcoal-900/10 shadow-luxury-light">
            {/* Fabric Tabs Selector (5 cols) */}
            <div className="lg:col-span-5 space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-charcoal-500 block mb-2">
                Select Fabric Swatch:
              </span>
              <AnimatedTabs
                tabs={fabricTabs}
                activeId={selectedFabric}
                onChange={setSelectedFabric}
                layoutId="fabric-swatch-tab"
              />
            </div>

            {/* Fabric Details Display Card using TransitionPanel Motion Primitive (7 cols) */}
            <div className="lg:col-span-7 bg-white p-5 sm:p-8 rounded-2xl border border-bronze-300/40 shadow-luxury-hover flex flex-col justify-between">
              <TransitionPanel
                activeIndex={activeIndex >= 0 ? activeIndex : 0}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                variants={{
                  enter: { opacity: 0, y: -15, filter: 'blur(3px)' },
                  center: { opacity: 1, y: 0, filter: 'blur(0px)' },
                  exit: { opacity: 0, y: 15, filter: 'blur(3px)' },
                }}
              >
                {fabricsList.map((f, idx) => (
                  <div key={idx}>
                    {/* Header & Swatch Code Copy Micro-Action */}
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-bronze-600 block">
                          {f.type}
                        </span>
                        <h3 className="heading-serif text-xl sm:text-2xl font-bold text-charcoal-900">
                          {f.name}
                        </h3>
                      </div>

                      <button
                        onClick={handleCopyCode}
                        aria-label="Copy Fabric Reference Code"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ivory-200 hover:bg-bronze-100 text-charcoal-800 text-[11px] font-semibold transition-all border border-charcoal-900/10"
                        title="Copy Fabric Reference Code"
                      >
                        {copiedCode ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                            <span className="text-emerald-700 font-bold">Code Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-bronze-600 flex-shrink-0" />
                            <span>{f.code}</span>
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed mb-6">
                      {f.desc}
                    </p>

                    {/* Specs Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                      <div className="bg-ivory-100 p-3 sm:p-3.5 rounded-xl border border-charcoal-900/5 hover:border-bronze-400 transition-colors">
                        <span className="block text-[10px] uppercase text-charcoal-500 font-semibold">Origin</span>
                        <span className="block text-xs font-bold text-charcoal-900 mt-0.5">{f.origin}</span>
                      </div>
                      <div className="bg-ivory-100 p-3 sm:p-3.5 rounded-xl border border-charcoal-900/5 hover:border-bronze-400 transition-colors">
                        <span className="block text-[10px] uppercase text-charcoal-500 font-semibold">Weight</span>
                        <span className="block text-xs font-bold text-charcoal-900 mt-0.5">{f.weight}</span>
                      </div>
                      <div className="bg-ivory-100 p-3 sm:p-3.5 rounded-xl border border-charcoal-900/5 hover:border-bronze-400 transition-colors col-span-2 sm:col-span-1">
                        <span className="block text-[10px] uppercase text-charcoal-500 font-semibold">Climate</span>
                        <span className="block text-xs font-bold text-bronze-600 mt-0.5">{f.season}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </TransitionPanel>

              {/* Direct 1-Click WhatsApp Concierge CTA */}
              <Magnetic intensity={0.15} className="w-full pt-4 border-t border-charcoal-900/10">
                <a
                  href={`https://wa.me/971509296916?text=${encodeURIComponent(
                    `Hello Ghazal Al Madeena! I am interested in seeing swatches for ${current.name} (Code: ${current.code}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider py-3.5 sm:py-4 px-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-2.5 text-center leading-snug"
                >
                  <MessageCircle className="w-4 h-4 flex-shrink-0" />
                  <span>Inquire Swatches for {current.name}</span>
                </a>
              </Magnetic>
            </div>
          </div>
        </InView>
      </div>
    </section>
  );
}
