'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useInView } from 'framer-motion';
import { AnimatedNumber } from '@/components/core/animated-number';

interface AnimatedNumberInViewProps {
  value: number;
  className?: string;
  duration?: number;
}

export function AnimatedNumberInView({
  value: targetValue,
  className = '',
  duration = 1800,
}: AnimatedNumberInViewProps) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView && value === 0) {
      setValue(targetValue);
    }
  }, [isInView, value, targetValue]);

  return (
    <span className="inline-flex items-center" ref={ref}>
      <AnimatedNumber
        className={className}
        springOptions={{
          bounce: 0,
          duration: duration,
        }}
        value={value}
      />
    </span>
  );
}
