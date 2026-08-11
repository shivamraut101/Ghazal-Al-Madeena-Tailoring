'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export type SlidingNumberProps = {
  value: number;
  className?: string;
};

function Digit({ digit, isInView }: { digit: string; isInView: boolean }) {
  const num = parseInt(digit, 10);
  if (isNaN(num)) {
    return <span className="inline-block">{digit}</span>;
  }

  return (
    <span className="relative inline-block h-[1.2em] overflow-hidden align-baseline">
      <motion.span
        initial={{ y: '0%' }}
        animate={{ y: isInView ? `-${num * 10}%` : '0%' }}
        transition={{ ease: [0.16, 1, 0.3, 1], duration: 1.2 }}
        className="flex flex-col items-center leading-none"
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <span key={n} className="flex h-[1.2em] items-center justify-center select-none">
            {n}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

export function SlidingNumber({ value, className = '' }: SlidingNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-20px' });
  const valueString = Math.abs(value).toString();

  return (
    <span ref={ref} className={`inline-flex items-center leading-none ${className}`}>
      {valueString.split('').map((char, index) => (
        <Digit key={index} digit={char} isInView={isInView} />
      ))}
    </span>
  );
}
