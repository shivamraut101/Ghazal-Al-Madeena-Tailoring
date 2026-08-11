'use client';

import React, { createContext, useContext } from 'react';
import { motion, AnimatePresence, Transition, TargetAndTransition } from 'framer-motion';

interface DisclosureContextType {
  open: boolean;
  onOpenChange?: (open: boolean) => void;
}

const DisclosureContext = createContext<DisclosureContextType>({ open: false });

export type DisclosureProps = {
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  variants?: {
    collapsed?: TargetAndTransition;
    expanded?: TargetAndTransition;
  };
  transition?: Transition;
};

export function Disclosure({
  children,
  open = false,
  onOpenChange,
  className = '',
  variants,
  transition = { type: 'spring', stiffness: 300, damping: 30 },
}: DisclosureProps) {
  const defaultVariants = {
    collapsed: { opacity: 0, height: 0 },
    expanded: { opacity: 1, height: 'auto' },
  };

  const activeVariants = variants || defaultVariants;

  return (
    <DisclosureContext.Provider value={{ open, onOpenChange }}>
      <motion.div
        initial={false}
        animate={open ? 'expanded' : 'collapsed'}
        variants={activeVariants}
        transition={transition}
        className={className}
      >
        {children}
      </motion.div>
    </DisclosureContext.Provider>
  );
}

export function DisclosureTrigger({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const { open, onOpenChange } = useContext(DisclosureContext);
  return (
    <div onClick={() => onOpenChange && onOpenChange(!open)} className={className}>
      {children}
    </div>
  );
}

export function DisclosureContent({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const { open } = useContext(DisclosureContext);
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className={className}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
