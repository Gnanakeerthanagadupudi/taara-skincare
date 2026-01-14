import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface CTASectionProps {
  onStartDiagnostic: () => void;
}

const CTASection = ({ onStartDiagnostic }: CTASectionProps) => {
  return (
    <section className="bg-gradient-to-br from-primary via-primary/90 to-accent py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-semibold text-primary-foreground">
              Ready to Transform Your Skin Journey?
            </h2>
            <p className="font-body text-lg sm:text-xl text-primary-foreground/90 max-w-2xl mx-auto">
              Join thousands who have discovered their personalized path to healthier, more radiant skin through science-backed intelligence.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={onStartDiagnostic}
              className="px-8 py-4 bg-background text-foreground rounded-lg font-body text-base font-medium shadow-elevated hover:shadow-warm transition-all duration-300 hover:-translate-y-1 flex items-center gap-2"
            >
              Start Free Analysis
              <Icon name="ArrowRightIcon" size={20} />
            </button>
            <button className="px-8 py-4 bg-transparent text-primary-foreground border-2 border-primary-foreground/30 rounded-lg font-body text-base font-medium hover:bg-primary-foreground/10 hover:border-primary-foreground transition-all duration-300">
              Learn More
            </button>
          </div>

          <div className="grid sm:grid-cols-3 gap-8 pt-8">
            <div className="flex flex-col items-center gap-2">
              <Icon name="ClockIcon" size={32} className="text-primary-foreground/80" />
              <div className="font-body text-sm text-primary-foreground/90">
                <span className="font-semibold">2-3 minutes</span> to complete
              </div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Icon name="ShieldCheckIcon" size={32} className="text-primary-foreground/80" />
              <div className="font-body text-sm text-primary-foreground/90">
                <span className="font-semibold">100% secure</span> & private
              </div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Icon name="SparklesIcon" size={32} className="text-primary-foreground/80" />
              <div className="font-body text-sm text-primary-foreground/90">
                <span className="font-semibold">Instant results</span> & insights
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;