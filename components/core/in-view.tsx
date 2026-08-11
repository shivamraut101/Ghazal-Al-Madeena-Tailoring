'use client';

import React, { ReactNode } from 'react';
import { motion, Variants } from 'framer-motion';

interface InViewProps {
  children: ReactNode;
  variants?: Variants;
  transition?: object;
  className?: string;
  viewOptions?: object;
}

const defaultVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export function InView({
  children,
  variants = defaultVariants,
  transition = { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  className = '',
  viewOptions = { once: true, margin: '-50px' },
}: InViewProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewOptions}
      transition={transition}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}
