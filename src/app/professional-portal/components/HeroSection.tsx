import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface HeroSectionProps {
  onGetStarted: () => void;
}

const HeroSection = ({ onGetStarted }: HeroSectionProps) => {
  return (
    <section className="relative bg-gradient-to-br from-background via-card to-secondary/30 overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full">
              <Icon name="ShieldCheckIcon" size={20} className="text-accent" />
              <span className="text-sm font-body font-medium text-accent">HIPAA Compliant Platform</span>
            </div>
            
            <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl font-semibold text-foreground leading-tight">
              Elevate Your Practice with{' '}
              <span className="text-primary">AI-Powered</span> Skin Intelligence
            </h1>
            
            <p className="text-lg text-muted-foreground font-body leading-relaxed max-w-xl">
              Join leading dermatologists and skincare professionals using TAARA's clinical-grade diagnostic tools to deliver personalized, data-driven patient care.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onGetStarted}
                className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-body font-medium shadow-warm hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                Request Partnership
                <Icon name="ArrowRightIcon" size={20} />
              </button>
              
              <button
                onClick={onGetStarted}
                className="px-8 py-4 bg-card text-foreground border-2 border-border rounded-lg font-body font-medium hover:border-primary hover:text-primary transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Icon name="PlayIcon" size={20} />
                Watch Demo
              </button>
            </div>
            
            <div className="flex items-center gap-8 pt-4">
              <div className="flex items-center gap-2">
                <Icon name="CheckBadgeIcon" size={24} className="text-success" />
                <span className="text-sm font-body text-muted-foreground">500+ Professionals</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="ChartBarIcon" size={24} className="text-success" />
                <span className="text-sm font-body text-muted-foreground">98% Accuracy Rate</span>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative bg-card rounded-2xl shadow-elevated p-8 border border-border">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon name="UserGroupIcon" size={24} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-body text-muted-foreground">Active Patients</div>
                    <div className="text-2xl font-headline font-semibold text-foreground">2,847</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                    <Icon name="ClipboardDocumentCheckIcon" size={24} className="text-accent" />
                  </div>
                  <div>
                    <div className="text-sm font-body text-muted-foreground">Diagnostics Completed</div>
                    <div className="text-2xl font-headline font-semibold text-foreground">15,392</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center">
                    <Icon name="SparklesIcon" size={24} className="text-success" />
                  </div>
                  <div>
                    <div className="text-sm font-body text-muted-foreground">Patient Satisfaction</div>
                    <div className="text-2xl font-headline font-semibold text-foreground">96.8%</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl"></div>
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-accent/20 rounded-full blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;    