import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';

interface HeroSectionProps {
  onStartDiagnostic: () => void;
}

const HeroSection = ({ onStartDiagnostic }: HeroSectionProps) => {
  return (
    <section className="relative bg-gradient-to-br from-background via-card to-secondary/30 overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl font-semibold text-foreground leading-tight">
                Understand Your Skin,{' '}
                <span className="text-primary">Transform Your Journey</span>
              </h1>
              <p className="font-body text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-xl">
                Science-backed diagnostics meet personalized intelligence. Move beyond trial-and-error to discover what your skin truly needs.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onStartDiagnostic}
                className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-body text-base font-medium shadow-warm hover:shadow-elevated transition-all duration-300 hover:-translate-y-1">

                Start Your Skin Analysis
              </button>
              <Link
                href="/results-gallery"
                className="px-8 py-4 bg-card text-foreground border-2 border-border rounded-lg font-body text-base font-medium hover:border-primary hover:text-primary transition-all duration-300 text-center">

                View Success Stories
              </Link>
            </div>

            <div className="flex items-center gap-6 pt-4">
              <div className="flex -space-x-3">
                <div className="w-10 h-10 rounded-full border-2 border-background overflow-hidden">
                  <AppImage
                    src="https://img.rocket.new/generatedImages/rocket_gen_img_1b2be5db9-1765368036145.png"
                    alt="Smiling woman with clear glowing skin in natural lighting"
                    className="w-full h-full object-cover" />

                </div>
                <div className="w-10 h-10 rounded-full border-2 border-background overflow-hidden">
                  <AppImage
                    src="https://img.rocket.new/generatedImages/rocket_gen_img_1944ed659-1764925461383.png"
                    alt="Young man with healthy skin smiling at camera"
                    className="w-full h-full object-cover" />

                </div>
                <div className="w-10 h-10 rounded-full border-2 border-background overflow-hidden">
                  <AppImage
                    src="https://img.rocket.new/generatedImages/rocket_gen_img_12ac9c035-1763296462450.png"
                    alt="Professional woman with radiant complexion in business attire"
                    className="w-full h-full object-cover" />

                </div>
              </div>
              <div className="font-body text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">12,000+</span> users trust TAARA
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-elevated">
              <AppImage
                src="https://images.unsplash.com/photo-1702312686917-2dbf264df4ed"
                alt="Woman with natural makeup applying skincare serum to face in bright bathroom"
                className="w-full h-[500px] object-cover" />

              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent"></div>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-card rounded-xl shadow-warm p-6 max-w-xs">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-success/20 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <div className="font-body text-sm font-semibold text-foreground">AI Analysis Complete</div>
                  <div className="font-body text-xs text-muted-foreground">98% accuracy rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default HeroSection;