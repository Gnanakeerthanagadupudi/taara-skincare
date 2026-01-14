'use client';

import React, { useState, useEffect } from 'react';
import HeroSection from './HeroSection';
import FeaturesGrid from './FeaturesGrid';
import ClinicalValidation from './ClinicalValidation';
import PartnershipTiers from './PartnershipTiers';
import IntegrationGuide from './IntegrationGuide';
import TestimonialsSection from './TestimonialsSection';
import FAQSection from './FAQSection';
import CTASection from './CTASection';
import PartnershipModal from './PartnershipModal';

const ProfessionalPortalInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState('');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="animate-pulse">
          <div className="h-96 bg-card"></div>
          <div className="max-w-7xl mx-auto px-4 py-20">
            <div className="grid md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-64 bg-card rounded-xl"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const handleGetStarted = () => {
    setIsModalOpen(true);
  };

  const handleSelectTier = (tierName: string) => {
    setSelectedTier(tierName);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTier('');
  };

  return (
    <>
      <HeroSection onGetStarted={handleGetStarted} />
      <FeaturesGrid />
      <ClinicalValidation />
      <PartnershipTiers onSelectTier={handleSelectTier} />
      <IntegrationGuide />
      <TestimonialsSection />
      <CTASection onGetStarted={handleGetStarted} />
      <FAQSection />
      
      <PartnershipModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        selectedTier={selectedTier}
      />
    </>
  );
};

export default ProfessionalPortalInteractive;