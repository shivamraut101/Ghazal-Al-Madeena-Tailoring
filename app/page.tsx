'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import BespokeStudio from '@/components/BespokeStudio';
import FabricInspector from '@/components/FabricInspector';
import CollectionGrid from '@/components/CollectionGrid';
import ProcessTimeline from '@/components/ProcessTimeline';
import Footer from '@/components/Footer';

// Below-the-fold sections dynamic code splitting for ultra-fast Mobile LCP & Total Blocking Time
const CraftComparisonShowcase = dynamic(() => import('@/components/CraftComparisonShowcase'));
const FaqSection = dynamic(() => import('@/components/FaqSection'));
const LocationHub = dynamic(() => import('@/components/LocationHub'));

// Modals dynamically imported lazily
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
