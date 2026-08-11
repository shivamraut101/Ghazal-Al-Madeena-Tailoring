'use client';

import React from 'react';
import { motion, Transition } from 'framer-motion';

export type TextRollProps = {
  children: string;
  className?: string;
  duration?: number;
  getTransition?: (index: number) => Transition;
  variants?: any;
};

export function TextRoll({
  children,
  className = '',
  duration = 0.4,
  getTransition = (i) => ({
    duration,
    delay: i * 0.03,
    ease: [0.215, 0.61, 0.355, 1],
  }),
}: TextRollProps) {
  const letters = children.split('');

  return (
    <span className={`inline-flex overflow-hidden ${className}`}>
      {letters.map((letter, i) => (
        <span key={i} className="relative inline-block overflow-hidden">
          <motion.span
            initial={{ y: '0%' }}
            whileHover={{ y: '-100%' }}
            transition={getTransition(i)}
            className="inline-block"
          >
            {letter === ' ' ? '\u00A0' : letter}
          </motion.span>
          <motion.span
            initial={{ y: '100%' }}
            whileHover={{ y: '0%' }}
            transition={getTransition(i)}
            className="absolute left-0 top-0 inline-block text-bronze-600 font-bold"
          >
            {letter === ' ' ? '\u00A0' : letter}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
