'use client';

import React from 'react';
import Image from 'next/image';

interface GazelleLogoProps {
  className?: string;
  size?: number;
}

export default function GazelleLogo({ className = "w-9 h-9 sm:w-10 sm:h-10", size = 40 }: GazelleLogoProps) {
  return (
    <div className={`relative flex-shrink-0 group-hover:scale-105 transition-transform ${className}`}>
      <Image
        src="/images/logo.webp"
        alt="Ghazal Al Madeena Deer Logo"
        width={size}
        height={size}
        className="w-full h-full object-contain"
        quality={85}
        priority
      />
    </div>
  );
}
