'use client';

import React from 'react';
import { motion, AnimatePresence, Transition, Variants } from 'framer-motion';

export type TransitionPanelProps = {
  children: React.ReactNode[];
  activeIndex: number;
  transition?: Transition;
  variants?: Variants;
  className?: string;
};

export function TransitionPanel({
  children,
  activeIndex,
  transition = { duration: 0.25, ease: 'easeInOut' },
  variants,
  className = '',
}: TransitionPanelProps) {
  const defaultVariants: Variants = {
    enter: { opacity: 0, y: -20, filter: 'blur(4px)' },
    center: { opacity: 1, y: 0, filter: 'blur(0px)' },
    exit: { opacity: 0, y: 20, filter: 'blur(4px)' },
  };

  const activeVariants = variants || defaultVariants;

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={activeIndex}
          initial="enter"
          animate="center"
          exit="exit"
          variants={activeVariants}
          transition={transition}
        >
          {children[activeIndex]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
