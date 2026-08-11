'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, Transition } from 'framer-motion';

export type CursorProps = {
  children?: React.ReactNode;
  attachToParent?: boolean;
  onPositionChange?: (x: number, y: number) => void;
  className?: string;
};

export function Cursor({
  children,
  attachToParent = false,
  onPositionChange,
  className = '',
}: CursorProps) {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      let x = e.clientX;
      let y = e.clientY;

      if (attachToParent && cursorRef.current && cursorRef.current.parentElement) {
        const parentRect = cursorRef.current.parentElement.getBoundingClientRect();
        const isOverParent =
          x >= parentRect.left &&
          x <= parentRect.right &&
          y >= parentRect.top &&
          y <= parentRect.bottom;

        setIsVisible(isOverParent);
        x = e.clientX - parentRect.left;
        y = e.clientY - parentRect.top;
      } else {
        setIsVisible(true);
      }

      setPosition({ x, y });
      if (onPositionChange) {
        onPositionChange(e.clientX, e.clientY);
      }
    };

    const handleMouseLeave = () => {
      if (attachToParent) {
        setIsVisible(false);
      }
    };

    if (attachToParent && cursorRef.current && cursorRef.current.parentElement) {
      const parent = cursorRef.current.parentElement;
      parent.addEventListener('mousemove', handleMouseMove);
      parent.addEventListener('mouseleave', handleMouseLeave);
      return () => {
        parent.removeEventListener('mousemove', handleMouseMove);
        parent.removeEventListener('mouseleave', handleMouseLeave);
      };
    } else {
      window.addEventListener('mousemove', handleMouseMove);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
      };
    }
  }, [attachToParent, onPositionChange]);

  const cursorTransition: Transition = {
    ease: 'easeInOut',
    duration: 0.15,
  };

  return (
    <div ref={cursorRef} className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ scale: 0.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.3, opacity: 0 }}
            transition={cursorTransition}
            style={{
              position: 'absolute',
              left: position.x,
              top: position.y,
              transform: 'translate(-50%, -50%)',
            }}
            className={`pointer-events-none ${className}`}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
