'use client';

import React from 'react';
import { motion, Transition } from 'framer-motion';

export type GlowEffectProps = {
  className?: string;
  style?: React.CSSProperties;
  colors?: string[];
  mode?: 'rotate' | 'colorShift' | 'flowHorizontal' | 'static';
  blur?: 'soft' | 'medium' | 'strong' | number;
  transition?: Transition;
  duration?: number;
  scale?: number;
};

export function GlowEffect({
  className = '',
  style,
  colors = ['#B89243', '#D4AF37', '#E6C575', '#B89243'],
  mode = 'colorShift',
  blur = 'soft',
  duration = 3,
  scale = 0.95,
}: GlowEffectProps) {
  const blurMap = {
    soft: 'blur(12px)',
    medium: 'blur(20px)',
    strong: 'blur(30px)',
  };

  const blurStyle = typeof blur === 'number' ? `blur(${blur}px)` : blurMap[blur] || blurMap.soft;

  const defaultTransition: Transition = {
    repeat: Infinity,
    duration,
    ease: 'easeInOut',
  };

  const gradientString = `linear-gradient(90deg, ${colors.join(', ')})`;

  return (
    <div className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-visible">
      <motion.div
        className={`absolute inset-0 rounded-[inherit] ${className}`}
        style={{
          background: gradientString,
          filter: blurStyle,
          transform: `scale(${scale})`,
          ...style,
        }}
        animate={
          mode === 'colorShift'
            ? {
                background: colors.map((_, i) => {
                  const rotated = [...colors.slice(i), ...colors.slice(0, i)];
                  return `linear-gradient(90deg, ${rotated.join(', ')})`;
                }),
              }
            : { opacity: [0.6, 1, 0.6] }
        }
        transition={defaultTransition}
      />
    </div>
  );
}
