'use client';

import React, { useState, createContext, useContext, useId } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, Transition } from 'framer-motion';
import { X } from 'lucide-react';

interface MorphingDialogContextType {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  uniqueId: string;
}

const MorphingDialogContext = createContext<MorphingDialogContextType>({
  isOpen: false,
  setIsOpen: () => {},
  uniqueId: '',
});

export type MorphingDialogProps = {
  children: React.ReactNode;
  transition?: Transition;
};

export function MorphingDialog({ children }: MorphingDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const uniqueId = useId();

  return (
    <MorphingDialogContext.Provider value={{ isOpen, setIsOpen, uniqueId }}>
      {children}
    </MorphingDialogContext.Provider>
  );
}

export function MorphingDialogTrigger({
  children,
  className = '',
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const { setIsOpen, uniqueId } = useContext(MorphingDialogContext);

  return (
    <motion.div
      layoutId={`dialog-container-${uniqueId}`}
      onClick={() => setIsOpen(true)}
      className={`cursor-pointer ${className}`}
      style={style}
    >
      {children}
    </motion.div>
  );
}

export function MorphingDialogContainer({ children }: { children: React.ReactNode }) {
  const { isOpen, setIsOpen } = useContext(MorphingDialogContext);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-charcoal-900/65 backdrop-blur-md overflow-y-auto"
        >
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-lg my-auto">
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function MorphingDialogContent({
  children,
  className = '',
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const { uniqueId } = useContext(MorphingDialogContext);

  return (
    <motion.div
      layoutId={`dialog-container-${uniqueId}`}
      className={`relative bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-charcoal-900/10 max-h-[85vh] sm:max-h-[90vh] overflow-y-auto custom-modal-scroll ${className}`}
      style={style}
    >
      {children}
    </motion.div>
  );
}

export function MorphingDialogImage({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const { uniqueId } = useContext(MorphingDialogContext);

  return (
    <motion.div layoutId={`dialog-image-${uniqueId}`} className={`relative ${className}`}>
      <Image src={src} alt={alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" className="object-cover" />
    </motion.div>
  );
}

export function MorphingDialogTitle({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { uniqueId } = useContext(MorphingDialogContext);

  return (
    <motion.h3 layoutId={`dialog-title-${uniqueId}`} className={className}>
      {children}
    </motion.h3>
  );
}

export function MorphingDialogSubtitle({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { uniqueId } = useContext(MorphingDialogContext);

  return (
    <motion.div layoutId={`dialog-subtitle-${uniqueId}`} className={className}>
      {children}
    </motion.div>
  );
}

export function MorphingDialogDescription({
  children,
  className = '',
  variants,
  disableLayoutAnimation,
}: {
  children: React.ReactNode;
  className?: string;
  variants?: any;
  disableLayoutAnimation?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      transition={{ duration: 0.25 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function MorphingDialogClose({ className = '' }: { className?: string }) {
  const { setIsOpen } = useContext(MorphingDialogContext);

  return (
    <button
      type="button"
      onClick={() => setIsOpen(false)}
      className={`absolute top-4 right-4 z-30 p-2 rounded-full bg-white/90 backdrop-blur-md text-charcoal-900 hover:bg-white shadow-md transition-all ${className}`}
      aria-label="Close dialog"
    >
      <X className="w-5 h-5" />
    </button>
  );
}
