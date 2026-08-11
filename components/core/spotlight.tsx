'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export type SpotlightProps = {
  className?: string;
  size?: number;
};

export function Spotlight({
  className = 'bg-gradient-to-r from-bronze-400/25 via-gold-400/20 to-transparent blur-2xl',
  size = 220,
}: SpotlightProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    const parent = containerRef.current?.parentElement;
    if (!parent) return;

    const handleMove = (clientX: number, clientY: number) => {
      const rect = parent.getBoundingClientRect();
      setPosition({
        x: clientX - rect.left,
        y: clientY - rect.top,
      });
      setOpacity(1);
    };

    const handleMouseMove = (e: MouseEvent) => {
      handleMove(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) {
        handleMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const handleMouseLeave = () => {
      setOpacity(0);
    };

    parent.addEventListener('mousemove', handleMouseMove);
    parent.addEventListener('mouseleave', handleMouseLeave);
    parent.addEventListener('touchstart', handleTouchMove, { passive: true });
    parent.addEventListener('touchmove', handleTouchMove, { passive: true });
    parent.addEventListener('touchend', handleMouseLeave);

    return () => {
      parent.removeEventListener('mousemove', handleMouseMove);
      parent.removeEventListener('mouseleave', handleMouseLeave);
      parent.removeEventListener('touchstart', handleTouchMove);
      parent.removeEventListener('touchmove', handleTouchMove);
      parent.removeEventListener('touchend', handleMouseLeave);
    };
  }, []);

  return (
    <div ref={containerRef} className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] z-20">
      <motion.div
        animate={{ opacity }}
        transition={{ duration: 0.3 }}
        className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full ${className}`}
        style={{
          width: size,
          height: size,
          left: position.x,
          top: position.y,
        }}
      />
    </div>
  );
}
