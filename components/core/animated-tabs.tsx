'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface TabItem {
  id: string;
  label: string;
  sublabel?: string;
}

interface AnimatedTabsProps {
  tabs: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  className?: string;
  layoutId?: string;
  variant?: 'pill' | 'underline';
}

export function AnimatedTabs({
  tabs,
  activeId,
  onChange,
  className = '',
  layoutId = 'animated-tab-pill',
  variant = 'pill',
}: AnimatedTabsProps) {
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {tabs.map((tab) => {
        const isActive = activeId === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`relative px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors text-left focus:outline-none ${
              isActive ? 'text-white' : 'text-charcoal-800 hover:text-bronze-600 bg-white/60 border border-charcoal-900/10'
            }`}
          >
            {isActive && (
              <motion.div
                layoutId={layoutId}
                className="absolute inset-0 bg-charcoal-900 rounded-xl shadow-md -z-0"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
              />
            )}
            <span className="relative z-10 block">{tab.label}</span>
            {tab.sublabel && (
              <span className={`relative z-10 block text-[11px] font-normal mt-0.5 ${isActive ? 'text-bronze-300' : 'text-charcoal-500'}`}>
                {tab.sublabel}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
