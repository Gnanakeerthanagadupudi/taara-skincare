import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface TrustBadge {
  icon: string;
  title: string;
  description: string;
}

const TrustIndicators = () => {
  const trustBadges: TrustBadge[] = [
    {
      icon: 'ShieldCheckIcon',
      title: 'Dermatologist Approved',
      description: 'Validated by board-certified professionals'
    },
    {
      icon: 'BeakerIcon',
      title: 'Clinical Research',
      description: 'Backed by peer-reviewed studies'
    },
    {
      icon: 'LockClosedIcon',
      title: 'HIPAA Compliant',
      description: 'Your data is secure and private'
    },
    {
      icon: 'SparklesIcon',
      title: '98% Accuracy',
      description: 'AI-powered diagnostic precision'
    }
  ];

  return (
    <section className="bg-card py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl sm:text-4xl font-semibold text-foreground mb-4">
            Trusted by Thousands, Validated by Science
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Our diagnostic platform combines cutting-edge AI with clinical expertise to deliver personalized skincare intelligence you can trust.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustBadges.map((badge, index) => (
            <div
              key={index}
              className="bg-background rounded-xl p-6 text-center transition-all duration-300 hover:shadow-warm hover:-translate-y-1"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name={badge.icon as any} size={32} className="text-primary" />
              </div>
              <h3 className="font-body text-lg font-semibold text-foreground mb-2">
                {badge.title}
              </h3>
              <p className="font-body text-sm text-muted-foreground">
                {badge.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-8 sm:p-12">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="font-headline text-4xl sm:text-5xl font-semibold text-primary mb-2">
                12,000+
              </div>
              <div className="font-body text-base text-muted-foreground">
                Active Users
              </div>
            </div>
            <div>
              <div className="font-headline text-4xl sm:text-5xl font-semibold text-primary mb-2">
                50+
              </div>
              <div className="font-body text-base text-muted-foreground">
                Dermatologist Partners
              </div>
            </div>
            <div>
              <div className="font-headline text-4xl sm:text-5xl font-semibold text-primary mb-2">
                98%
              </div>
              <div className="font-body text-base text-muted-foreground">
                User Satisfaction
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustIndicators;