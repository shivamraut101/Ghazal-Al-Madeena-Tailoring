'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import BespokeStudio from '@/components/BespokeStudio';
import FabricInspector from '@/components/FabricInspector';
import CollectionGrid from '@/components/CollectionGrid';
import ProcessTimeline from '@/components/ProcessTimeline';
import CraftComparisonShowcase from '@/components/CraftComparisonShowcase';
import FaqSection from '@/components/FaqSection';
import LocationHub from '@/components/LocationHub';
import Footer from '@/components/Footer';
import FloatingConcierge from '@/components/FloatingConcierge';
import VIPBookingModal from '@/components/VIPBookingModal';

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
      {/* Navigation */}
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
