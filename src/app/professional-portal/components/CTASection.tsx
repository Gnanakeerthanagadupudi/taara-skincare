import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface CTASectionProps {
  onGetStarted: () => void;
}

const CTASection = ({ onGetStarted }: CTASectionProps) => {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 rounded-full mb-6">
          <Icon name="SparklesIcon" size={20} className="text-primary" />
          <span className="text-sm font-body font-medium text-primary">Limited Time Offer</span>
        </div>
        
        <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-6">
          Ready to Transform Your Practice?
        </h2>
        
        <p className="text-lg text-muted-foreground font-body mb-8 max-w-2xl mx-auto">
          Join the future of dermatological care with TAARA's AI-powered diagnostic platform. Start your 30-day free trial today—no credit card required.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <button
            onClick={onGetStarted}
            className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-body font-medium shadow-warm hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 flex items-center justify-center gap-2"
          >
            Start Free Trial
            <Icon name="ArrowRightIcon" size={20} />
          </button>
          
          <button
            onClick={onGetStarted}
            className="px-8 py-4 bg-card text-foreground border-2 border-border rounded-lg font-body font-medium hover:border-primary hover:text-primary transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Icon name="CalendarIcon" size={20} />
            Schedule Demo
          </button>
        </div>
        
        <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground font-body">
          <span className="flex items-center gap-2">
            <Icon name="CheckCircleIcon" size={16} className="text-success" />
            30-day free trial
          </span>
          <span className="flex items-center gap-2">
            <Icon name="CheckCircleIcon" size={16} className="text-success" />
            No credit card required
          </span>
          <span className="flex items-center gap-2">
            <Icon name="CheckCircleIcon" size={16} className="text-success" />
            Cancel anytime
          </span>
          <span className="flex items-center gap-2">
            <Icon name="CheckCircleIcon" size={16} className="text-success" />
            Full feature access
          </span>
        </div>
      </div>
    </section>
  );
};

export default CTASection;