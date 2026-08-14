'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Bookmark, Check, MessageCircle, Phone, Sparkles } from 'lucide-react';
import { AnimatedTabs } from '@/components/core/animated-tabs';
import { InView } from '@/components/core/in-view';
import { Cursor } from '@/components/core/cursor';
import { Spotlight } from '@/components/core/spotlight';
import {
  MorphingDialog,
  MorphingDialogTrigger,
  MorphingDialogContainer,
  MorphingDialogContent,
  MorphingDialogTitle,
  MorphingDialogSubtitle,
  MorphingDialogDescription,
  MorphingDialogImage,
  MorphingDialogClose,
} from '@/components/core/morphing-dialog';

interface CollectionGridProps {
  onOpenBookingWithService?: (serviceName: string) => void;
}

export default function CollectionGrid({ onOpenBookingWithService }: CollectionGridProps) {
  const [activeTab, setActiveTab] = useState('all');
  const [savedItems, setSavedItems] = useState<number[]>([]);

  const tabs = [
    { id: 'all', label: 'All Collections' },
    { id: 'kandura', label: 'Gulf Kanduras' },
    { id: 'suits', label: 'Suits & Blazers' },
    { id: 'pants_shirts', label: 'Italian Pants & Shirts' },
    { id: 'pakistani', label: 'Shalwar Kameez' },
    { id: 'alterations', label: 'Shirt & Pant Alterations' },
  ];

  const items = [
    {
      id: 1,
      category: 'kandura',
      categoryLabel: 'Emirati Attire',
      title: 'Emirati Custom Kandura',
      desc: 'Hand-stitched neck embroidery (tardaz), tarboosh tassel, Japanese Toyobo & Giza cottons crafted for UAE heritage & royal occasion wear.',
      image: '/images/kandura.webp',
      serviceName: 'Custom Emirati Kandura',
      badge: 'Emirati Cut',
      specs: ['Japanese Toyobo', 'Hand Embroidery', '2-3 Days Turnaround'],
    },
    {
      id: 2,
      category: 'kandura',
      categoryLabel: 'Saudi Attire',
      title: 'Saudi Royal Collar Kandura',
      desc: 'Crisp high-collar design with dual button cuff options, rigid front placket press, and tailored silhouette in premium Giza & Spanish cotton.',
      image: '/images/saudi_kandura.webp',
      serviceName: 'Saudi Style Kandura',
      badge: 'Saudi Cut',
      specs: ['High Collar', 'Double Cuff Buttons', '2-3 Days Turnaround'],
    },
    {
      id: 3,
      category: 'kandura',
      categoryLabel: 'Kuwaiti Attire',
      title: 'Kuwaiti Classic Cut Kandura',
      desc: 'Modern collarless slim fit drape with soft shoulder line, immaculate hand stitching details, and fluid daily comfort drape in Japanese & Wash & Wear fabrics.',
      image: '/images/kuwaiti_kandura.webp',
      serviceName: 'Kuwaiti Style Kandura',
      badge: 'Kuwaiti Cut',
      specs: ['Collarless Design', 'Japanese Wash & Wear', '2-3 Days Turnaround'],
    },
    {
      id: 4,
      category: 'suits',
      categoryLabel: 'Executive Suits',
      title: "Executive Men's Suit",
      desc: 'Full-canvas 2-piece and 3-piece executive suits tailored from Super 150s Italian wool & TR Suiting, cut specifically for Dubai corporate & event elegance.',
      image: '/images/suit.webp',
      serviceName: "Executive Men's Suit",
      badge: 'Full Canvas',
      specs: ['Italian Wool / TR Suiting', 'Full Canvas Stitch', '4-6 Days Turnaround'],
    },
    {
      id: 5,
      category: 'suits',
      categoryLabel: 'Custom Jackets',
      title: 'Bespoke Tailored Blazer',
      desc: 'Hand-structured blazers with peak or notch lapels, horn/brass buttons, custom inner lining, crafted from fine Italian Gabardine & suiting fabrics.',
      image: '/images/blazer.webp',
      serviceName: 'Bespoke Blazer',
      badge: 'Hand Tailored',
      specs: ['Italian Gabardine', 'Custom Silk Lining', '3-5 Days Turnaround'],
    },
    {
      id: 6,
      category: 'pants_shirts',
      categoryLabel: 'Custom Trousers',
      title: 'Tailored Italian Pant',
      desc: 'Hand-cut Italian trousers crafted with precision waist adjustment, crisp front pleats, and premium Spanish Chino & TR Suiting textiles.',
      image: '/images/alterations.webp',
      serviceName: 'Tailored Italian Pant',
      badge: 'Italian Fit',
      specs: ['Spanish Chino / TR Suiting', 'Precision Waist Taper', '2-3 Days Turnaround'],
    },
    {
      id: 7,
      category: 'pakistani',
      categoryLabel: 'Ethnic Attire',
      title: 'Pakistani Shalwar Kameez',
      desc: 'Traditional Pakistani designer Shalwar Kameez with embroidered band collar, hand-stitched placket, and luxury Wash & Wear or Poly Cotton fabrics.',
      image: '/images/pakistani_dress.webp',
      serviceName: 'Pakistani Shalwar Kameez',
      badge: 'Ethnic Luxury',
      specs: ['Band Collar', 'Wash & Wear / Poly Cotton', '2-3 Days Turnaround'],
    },
    {
      id: 8,
      category: 'alterations',
      categoryLabel: 'Master Fitting',
      title: 'Shirt & Pant Alterations',
      desc: 'Precision waist resizing, trouser tapering, shirt sleeve shortening, shoulder recuts, and express same-day fitting alterations by master tailors.',
      image: '/images/alterations.webp',
      serviceName: 'Shirt & Pant Alterations',
      badge: 'Express Service',
      specs: ['Precision Fitting', 'Same-Day Service', '100% Guaranteed Fit'],
    },
  ];

  const filteredItems = activeTab === 'all' ? items : items.filter((item) => item.category === activeTab);

  const toggleSave = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    if (savedItems.includes(id)) {
      setSavedItems(savedItems.filter((i) => i !== id));
    } else {
      setSavedItems([...savedItems, id]);
    }
  };

  const getWhatsAppUrlForItem = (title: string) => {
    const text = `Hello Ghazal Al Madeena! I would like to inquire about fitting & availability for: ${title}.`;
    return `https://wa.me/971509296916?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="collections" className="py-24 bg-ivory-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <InView>
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-bronze-600">
              Curated Collections
            </span>
            <h2 className="heading-serif text-3xl sm:text-4xl font-bold text-charcoal-900">
              Masterworks & <span className="italic text-bronze-600 font-normal">Textiles</span>
            </h2>
            <p className="text-sm sm:text-base text-charcoal-600">
              Explore our hallmark creations in traditional Emirati attire, bespoke executive suits, haute couture abayas, and imported fabrics.
            </p>
          </div>
        </InView>

        {/* Animated Motion Primitive Tabs */}
        <div className="flex items-center justify-center mb-12">
          <AnimatedTabs
            tabs={tabs}
            activeId={activeTab}
            onChange={setActiveTab}
            layoutId="collection-filter-pill"
          />
        </div>

        {/* Filtered Grid with MorphingDialog Motion Primitive */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const isSaved = savedItems.includes(item.id);
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -20 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="group"
                >
                  <MorphingDialog>
                    <div className="bg-white rounded-2xl overflow-hidden border border-charcoal-900/10 shadow-luxury-light hover:shadow-luxury-hover transition-all duration-500 flex flex-col justify-between relative h-full">
                      {/* Spotlight Primitive */}
                      <Spotlight size={240} className="bg-gradient-to-r from-bronze-400/20 via-gold-400/15 to-transparent blur-2xl" />

                      <div>
                        {/* Image Trigger with MorphingDialogTrigger & Cursor Follower */}
                        <MorphingDialogTrigger className="relative aspect-[4/3] overflow-hidden bg-ivory-200 block">
                          {/* Motion Primitive Follower Cursor */}
                          <Cursor attachToParent>
                            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-charcoal-900/90 backdrop-blur-md text-white text-[11px] font-bold uppercase tracking-wider shadow-xl border border-bronze-400/40">
                              <span>Quick View</span>
                              <Sparkles className="w-3 h-3 text-bronze-300" />
                            </div>
                          </Cursor>

                          <MorphingDialogImage
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full"
                          />

                          {/* Top Badges */}
                          <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                            <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-charcoal-900 shadow-sm border border-charcoal-900/10">
                              {item.badge}
                            </span>
                            
                            {/* Bookmark Micro Action */}
                            <button
                              onClick={(e) => toggleSave(e, item.id)}
                              aria-label={isSaved ? 'Remove from favorites' : 'Save to favorites'}
                              className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                                isSaved
                                  ? 'bg-bronze-600 text-white shadow-md'
                                  : 'bg-white/80 backdrop-blur-md text-charcoal-700 hover:text-bronze-600 hover:bg-white'
                              }`}
                              title={isSaved ? 'Saved to Favorites' : 'Save to Favorites'}
                            >
                              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                            </button>
                          </div>
                        </MorphingDialogTrigger>

                        {/* Card Content */}
                        <div className="p-6">
                          <MorphingDialogSubtitle className="text-[10px] font-bold uppercase tracking-[0.15em] text-bronze-600 block mb-1">
                            {item.categoryLabel}
                          </MorphingDialogSubtitle>
                          <MorphingDialogTitle className="heading-serif text-lg font-bold text-charcoal-900 mb-2 group-hover:text-bronze-600 transition-colors">
                            {item.title}
                          </MorphingDialogTitle>
                          <p className="text-xs text-charcoal-600 leading-relaxed mb-4">
                            {item.desc}
                          </p>

                          {/* Specs Tags */}
                          <div className="flex flex-wrap gap-1.5 mb-2">
                            {item.specs.map((spec, i) => (
                              <span
                                key={i}
                                className="bg-ivory-200 text-charcoal-700 px-2.5 py-1 rounded-md text-[10px] font-medium"
                              >
                                {spec}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Direct 1-Click WhatsApp Inquire CTA */}
                      <div className="p-6 pt-0">
                        <a
                          href={getWhatsAppUrlForItem(item.title)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-between text-xs font-bold uppercase tracking-wider text-charcoal-900 group-hover:text-bronze-600 pt-4 border-t border-charcoal-900/10 transition-colors"
                        >
                          <span>Inquire on WhatsApp</span>
                          <div className="w-7 h-7 rounded-full bg-ivory-200 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center transition-colors">
                            <ArrowUpRight className="w-4 h-4" />
                          </div>
                        </a>
                      </div>

                      {/* MorphingDialogContainer Overlay */}
                      <MorphingDialogContainer>
                        <MorphingDialogContent className="max-w-lg w-full p-6 sm:p-8">
                          <MorphingDialogClose />
                          
                          <MorphingDialogImage
                            src={item.image}
                            alt={item.title}
                            className="aspect-video w-full rounded-2xl overflow-hidden mb-5"
                          />

                          <MorphingDialogSubtitle className="text-[10px] font-bold uppercase tracking-wider text-bronze-600">
                            {item.categoryLabel}
                          </MorphingDialogSubtitle>
                          <MorphingDialogTitle className="heading-serif text-2xl font-bold text-charcoal-900 my-1">
                            {item.title}
                          </MorphingDialogTitle>

                          <MorphingDialogDescription>
                            <p className="text-xs sm:text-sm text-charcoal-600 mb-5 leading-relaxed">
                              {item.desc}
                            </p>

                            <div className="space-y-2 mb-6">
                              <span className="text-xs font-bold text-charcoal-900 block">Craft Specifications:</span>
                              <ul className="grid grid-cols-2 gap-2 text-xs text-charcoal-700">
                                {item.specs.map((spec: string, i: number) => (
                                  <li key={i} className="flex items-center gap-1.5 bg-ivory-100 p-2 rounded-lg">
                                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                                    <span>{spec}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3">
                              <a
                                href={getWhatsAppUrlForItem(item.title)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5"
                              >
                                <MessageCircle className="w-4 h-4" />
                                <span>WhatsApp Chat</span>
                              </a>

                              <a
                                href="tel:043415517"
                                className="w-full md:hidden bg-charcoal-900 hover:bg-bronze-600 text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5"
                              >
                                <Phone className="w-4 h-4" />
                                <span>Call 04 341 5517</span>
                              </a>
                            </div>
                          </MorphingDialogDescription>
                        </MorphingDialogContent>
                      </MorphingDialogContainer>
                    </div>
                  </MorphingDialog>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
