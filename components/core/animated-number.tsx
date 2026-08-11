'use client';

import React, { useEffect } from 'react';
import { motion, useSpring, useTransform, SpringOptions } from 'framer-motion';

export type AnimatedNumberProps = {
  value: number;
  className?: string;
  springOptions?: SpringOptions;
};

export function AnimatedNumber({
  value,
  className = '',
  springOptions = { bounce: 0, duration: 1200 },
}: AnimatedNumberProps) {
  const spring = useSpring(0, springOptions);
  const display = useTransform(spring, (current) => Math.round(current));

  useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  return <motion.span className={className}>{display}</motion.span>;
}
