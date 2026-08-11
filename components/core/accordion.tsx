'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface AccordionItem {
  q: string;
  a: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

export function MotionAccordion({ items }: AccordionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <motion.div
            key={idx}
            initial={false}
            animate={{ backgroundColor: isOpen ? '#FFFFFF' : '#FDFBF7' }}
            className="rounded-2xl border border-charcoal-900/10 overflow-hidden shadow-sm transition-shadow hover:shadow-md"
          >
            <button
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-semibold text-charcoal-900 text-sm sm:text-base focus:outline-none"
            >
              <span className="flex items-center gap-3">
                <HelpCircle className="w-4 h-4 text-bronze-600 flex-shrink-0" />
                <span>{item.q}</span>
              </span>
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="flex-shrink-0"
              >
                <ChevronDown className="w-5 h-5 text-bronze-600" />
              </motion.div>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-5 sm:px-6 pb-6 pt-0 text-xs sm:text-sm text-charcoal-600 leading-relaxed border-t border-charcoal-900/5">
                    <p className="pt-4">{item.a}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
