'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface TextEffectProps {
  children: string;
  per?: 'word' | 'char';
  className?: string;
  delay?: number;
  duration?: number;
}

export function TextEffect({
  children,
  per = 'word',
  className = '',
  delay = 0,
  duration = 0.4,
}: TextEffectProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: per === 'word' ? 0.08 : 0.03,
        delayChildren: delay,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15, filter: 'blur(4px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration, ease: [0.2, 0.65, 0.3, 0.9] },
    },
  };

  const items = per === 'word' ? children.split(' ') : children.split('');

  return (
    <motion.span
      className={`inline-block ${className}`}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {items.map((item, idx) => (
        <motion.span
          key={idx}
          variants={itemVariants}
          className="inline-block whitespace-pre"
        >
          {item}
          {per === 'word' && idx < items.length - 1 ? ' ' : ''}
        </motion.span>
      ))}
    </motion.span>
  );
}
