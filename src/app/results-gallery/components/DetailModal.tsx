'use client';

import React from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface TimelineItem {
  week: number;
  description: string;
  improvements: string[];
}

interface DetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: {
    id: string;
    beforeImage: string;
    beforeAlt: string;
    afterImage: string;
    afterAlt: string;
    concern: string;
    skinType: string;
    timeframe: string;
    age: number;
    improvements: string[];
    timeline: TimelineItem[];
    products: string[];
    lifestyle: string[];
  } | null;
}

const DetailModal = ({ isOpen, onClose, result }: DetailModalProps) => {
  if (!isOpen || !result) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/80 backdrop-blur-sm">
      <div className="bg-background rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-elevated">
        <div className="sticky top-0 bg-background border-b border-border px-6 py-4 flex items-center justify-between z-10">
          <h2 className="font-headline text-2xl font-semibold text-foreground">
            Transformation Journey
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-all duration-300"
            aria-label="Close modal"
          >
            <Icon name="XMarkIcon" size={24} />
          </button>
        </div>

        <div className="p-6 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="mb-3">
                <span className="font-body text-sm font-medium text-muted-foreground">Before</span>
              </div>
              <div className="aspect-[3/4] rounded-lg overflow-hidden shadow-soft">
                <AppImage
                  src={result.beforeImage}
                  alt={result.beforeAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div>
              <div className="mb-3">
                <span className="font-body text-sm font-medium text-muted-foreground">After {result.timeframe}</span>
              </div>
              <div className="aspect-[3/4] rounded-lg overflow-hidden shadow-soft">
                <AppImage
                  src={result.afterImage}
                  alt={result.afterAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-accent/10 text-accent font-body text-sm font-medium">
              {result.concern}
            </span>
            <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-secondary text-foreground font-body text-sm">
              {result.skinType}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary text-foreground font-body text-sm">
              <Icon name="ClockIcon" size={16} />
              {result.timeframe}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary text-foreground font-body text-sm">
              <Icon name="UserIcon" size={16} />
              Age {result.age}
            </span>
          </div>

          <div>
            <h3 className="font-headline text-xl font-semibold text-foreground mb-4">
              Key Improvements
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {result.improvements.map((improvement, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 bg-card rounded-lg"
                >
                  <Icon name="CheckCircleIcon" size={20} className="text-success mt-0.5 flex-shrink-0" />
                  <span className="font-body text-sm text-foreground">{improvement}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-headline text-xl font-semibold text-foreground mb-4">
              Journey Timeline
            </h3>
            <div className="space-y-4">
              {result.timeline.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-body text-sm font-medium flex-shrink-0">
                      {item.week}
                    </div>
                    {index < result.timeline.length - 1 && (
                      <div className="w-0.5 h-full bg-border mt-2" />
                    )}
                  </div>
                  <div className="flex-1 pb-6">
                    <h4 className="font-body text-base font-medium text-foreground mb-2">
                      Week {item.week}
                    </h4>
                    <p className="font-body text-sm text-muted-foreground mb-3">
                      {item.description}
                    </p>
                    <ul className="space-y-1.5">
                      {item.improvements.map((improvement, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground font-body">
                          <Icon name="ArrowRightIcon" size={16} className="text-primary mt-0.5 flex-shrink-0" />
                          <span>{improvement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-headline text-xl font-semibold text-foreground mb-4">
                Recommended Products
              </h3>
              <ul className="space-y-2">
                {result.products.map((product, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-foreground font-body p-3 bg-card rounded-lg">
                    <Icon name="BeakerIcon" size={16} className="text-primary mt-0.5 flex-shrink-0" />
                    <span>{product}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-headline text-xl font-semibold text-foreground mb-4">
                Lifestyle Changes
              </h3>
              <ul className="space-y-2">
                {result.lifestyle.map((change, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-foreground font-body p-3 bg-card rounded-lg">
                    <Icon name="SparklesIcon" size={16} className="text-accent mt-0.5 flex-shrink-0" />
                    <span>{change}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-accent/10 rounded-lg p-6 border border-accent/20">
            <div className="flex items-start gap-3">
              <Icon name="InformationCircleIcon" size={24} className="text-accent flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-body text-base font-medium text-foreground mb-2">
                  Privacy & Anonymization
                </h4>
                <p className="font-body text-sm text-muted-foreground">
                  All images and personal information have been anonymized to protect user privacy. Results shown are based on consistent use of TAARA's personalized recommendations and may vary by individual. This journey represents one user's experience and is not a guarantee of specific results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailModal;