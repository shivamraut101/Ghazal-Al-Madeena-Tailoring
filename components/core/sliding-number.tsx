'use client';

import React from 'react';
import { motion } from 'framer-motion';

export type SlidingNumberProps = {
  value: number;
  className?: string;
};

function Digit({ digit }: { digit: string }) {
  const num = parseInt(digit, 10);
  if (isNaN(num)) {
    return <span>{digit}</span>;
  }

  return (
    <div className="relative inline-block h-[1em] overflow-hidden leading-none">
      <motion.div
        animate={{ y: `-${num * 10}%` }}
        transition={{ ease: [0.16, 1, 0.3, 1], duration: 1.2 }}
        className="flex flex-col items-center"
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <span key={n} className="flex h-[1em] items-center justify-center">
            {n}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function SlidingNumber({ value, className = '' }: SlidingNumberProps) {
  const valueString = Math.abs(value).toString();

  return (
    <span className={`inline-flex items-center leading-none ${className}`}>
      {valueString.split('').map((char, index) => (
        <Digit key={index} digit={char} />
      ))}
    </span>
  );
}
