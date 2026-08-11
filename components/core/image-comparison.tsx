'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { GripVertical } from 'lucide-react';

export type ImageComparisonProps = {
  children: React.ReactNode;
  className?: string;
  enableHover?: boolean;
};

export type ImageComparisonImageProps = {
  src: string;
  alt: string;
  position: 'left' | 'right';
  className?: string;
};

export type ImageComparisonSliderProps = {
  className?: string;
};

interface ImageComparisonContextType {
  sliderPosition: number;
  setSliderPosition: (pos: number) => void;
}

const ImageComparisonContext = React.createContext<ImageComparisonContextType>({
  sliderPosition: 50,
  setSliderPosition: () => {},
});

export function ImageComparison({
  children,
  className = '',
  enableHover = true,
}: ImageComparisonProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    percentage = Math.max(0, Math.min(100, percentage));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (enableHover || isDragging.current) {
      handleMove(e.clientX);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  return (
    <ImageComparisonContext.Provider value={{ sliderPosition, setSliderPosition }}>
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        onMouseDown={() => (isDragging.current = true)}
        onMouseUp={() => (isDragging.current = false)}
        onMouseLeave={() => (isDragging.current = false)}
        className={`relative select-none overflow-hidden cursor-ew-resize ${className}`}
      >
        {children}
      </div>
    </ImageComparisonContext.Provider>
  );
}

export function ImageComparisonImage({ src, alt, position, className = '' }: ImageComparisonImageProps) {
  const { sliderPosition } = React.useContext(ImageComparisonContext);

  if (position === 'left') {
    return (
      <div
        className={`absolute inset-0 w-full h-full overflow-hidden ${className}`}
        style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 640px) 95vw, (max-width: 1024px) 80vw, 1000px"
          quality={80}
          className="object-cover object-center w-full h-full pointer-events-none"
        />
      </div>
    );
  }

  return (
    <div
      className={`absolute inset-0 w-full h-full overflow-hidden ${className}`}
      style={{ clipPath: `polygon(${sliderPosition}% 0, 100% 0, 100% 100%, ${sliderPosition}% 100%)` }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 640px) 95vw, (max-width: 1024px) 80vw, 1000px"
        quality={80}
        className="object-cover object-center w-full h-full pointer-events-none"
      />
    </div>
  );
}

export function ImageComparisonSlider({ className = '' }: ImageComparisonSliderProps) {
  const { sliderPosition } = React.useContext(ImageComparisonContext);

  return (
    <div
      className="absolute top-0 bottom-0 z-30 flex items-center justify-center pointer-events-none"
      style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
    >
      {/* Sleek Vertical Divider Bar */}
      <div className={`h-full w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.5)] ${className}`} />
      
      {/* Metallic Gold Handle Knob */}
      <div className="absolute w-10 h-10 rounded-full bg-white text-charcoal-900 border-2 border-bronze-500 shadow-2xl flex items-center justify-center pointer-events-auto hover:scale-110 transition-transform">
        <GripVertical className="w-5 h-5 text-bronze-600" />
      </div>
    </div>
  );
}
