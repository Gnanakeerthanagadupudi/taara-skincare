'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import HeroSection from './HeroSection';
import TrustIndicators from './TrustIndicators';
import DiagnosticJourney from './DiagnosticJourney';
import EducationalPreview from './EducationalPreview';
import TestimonialsSection from './TestimonialsSection';
import CTASection from './CTASection';
import Footer from './Footer';

const HomepageInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const handleStartDiagnostic = () => {
    if (isHydrated) {
      router?.push('/skin-diagnostic-portal');
    }
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="animate-pulse">
          <div className="h-screen bg-card"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <HeroSection onStartDiagnostic={handleStartDiagnostic} />
      <TrustIndicators />
      <DiagnosticJourney />
      <EducationalPreview />
      <TestimonialsSection />
      <CTASection onStartDiagnostic={handleStartDiagnostic} />
      <Footer />
    </div>
  );
};

export default HomepageInteractive;