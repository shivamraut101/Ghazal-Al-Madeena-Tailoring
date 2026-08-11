'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import BespokeStudio from '@/components/BespokeStudio';

// Dynamic imports for below-the-fold components to maximize PageSpeed FCP/LCP
const FabricInspector = dynamic(() => import('@/components/FabricInspector'), {
  ssr: true,
});
const CollectionGrid = dynamic(() => import('@/components/CollectionGrid'), {
  ssr: true,
});
const ProcessTimeline = dynamic(() => import('@/components/ProcessTimeline'), {
  ssr: true,
});
const CraftComparisonShowcase = dynamic(() => import('@/components/CraftComparisonShowcase'), {
  ssr: true,
});
const FaqSection = dynamic(() => import('@/components/FaqSection'), {
  ssr: true,
});
const LocationHub = dynamic(() => import('@/components/LocationHub'), {
  ssr: true,
});
const Footer = dynamic(() => import('@/components/Footer'), {
  ssr: true,
});
const FloatingConcierge = dynamic(() => import('@/components/FloatingConcierge'), {
  ssr: false,
});
const VIPBookingModal = dynamic(() => import('@/components/VIPBookingModal'), {
  ssr: false,
});

export default function HomePage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  const handleOpenBooking = (serviceName?: string) => {
    if (serviceName) {
      setSelectedService(serviceName);
    } else {
      setSelectedService(undefined);
    }
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
  };

  return (
    <div className="min-h-screen bg-ivory-100 flex flex-col relative">
      {/* Primary Navigation */}
      <Navbar onOpenBooking={() => handleOpenBooking()} />

      {/* Main Content */}
      <main className="flex-grow">
        <HeroSection onOpenBooking={() => handleOpenBooking('VIP Home Measurement Visit')} />
        <BespokeStudio onOpenBookingWithService={(service) => handleOpenBooking(service)} />
        <FabricInspector />
        <CollectionGrid onOpenBookingWithService={(service) => handleOpenBooking(service)} />
        <ProcessTimeline />
        <CraftComparisonShowcase />
        <FaqSection />
        <LocationHub onOpenBooking={() => handleOpenBooking()} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Concierge Action Bar */}
      <FloatingConcierge />

      {/* Concierge Selector Modal */}
      <VIPBookingModal
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
        initialService={selectedService}
      />
    </div>
  );
}
