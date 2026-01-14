import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface TierFeature {
  included: boolean;
  text: string;
}

interface Tier {
  name: string;
  description: string;
  price: string;
  priceDetail: string;
  icon: string;
  features: TierFeature[];
  highlighted: boolean;
  cta: string;
}

interface PartnershipTiersProps {
  onSelectTier: (tierName: string) => void;
}

const PartnershipTiers = ({ onSelectTier }: PartnershipTiersProps) => {
  const tiers: Tier[] = [
    {
      name: "Individual Practitioner",
      description: "Perfect for solo practitioners and small clinics",
      price: "$299",
      priceDetail: "per month",
      icon: "UserIcon",
      highlighted: false,
      cta: "Start Free Trial",
      features: [
        { included: true, text: "Up to 100 patient diagnostics/month" },
        { included: true, text: "Basic AI analysis tools" },
        { included: true, text: "Patient progress tracking" },
        { included: true, text: "Standard clinical reports" },
        { included: true, text: "Email support" },
        { included: false, text: "API access" },
        { included: false, text: "Custom branding" },
        { included: false, text: "Dedicated account manager" }
      ]
    },
    {
      name: "Professional Practice",
      description: "Ideal for established practices and clinics",
      price: "$799",
      priceDetail: "per month",
      icon: "BuildingOfficeIcon",
      highlighted: true,
      cta: "Request Demo",
      features: [
        { included: true, text: "Up to 500 patient diagnostics/month" },
        { included: true, text: "Advanced AI analysis suite" },
        { included: true, text: "Multi-provider access" },
        { included: true, text: "Custom clinical reports" },
        { included: true, text: "Priority support" },
        { included: true, text: "API access" },
        { included: true, text: "Custom branding" },
        { included: false, text: "Dedicated account manager" }
      ]
    },
    {
      name: "Enterprise Network",
      description: "For hospital systems and large networks",
      price: "Custom",
      priceDetail: "contact sales",
      icon: "BuildingOffice2Icon",
      highlighted: false,
      cta: "Contact Sales",
      features: [
        { included: true, text: "Unlimited patient diagnostics" },
        { included: true, text: "Full AI analysis platform" },
        { included: true, text: "Unlimited provider access" },
        { included: true, text: "White-label solutions" },
        { included: true, text: "24/7 dedicated support" },
        { included: true, text: "Full API integration" },
        { included: true, text: "Custom development" },
        { included: true, text: "Dedicated account manager" }
      ]
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-4">
            Partnership Plans Designed for Your Practice
          </h2>
          <p className="text-lg text-muted-foreground font-body max-w-3xl mx-auto">
            Choose the plan that fits your practice size and needs. All plans include core diagnostic features and HIPAA compliance
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {tiers.map((tier, index) => (
            <div
              key={index}
              className={`relative bg-card rounded-2xl p-8 border-2 transition-all duration-300 ${
                tier.highlighted
                  ? 'border-primary shadow-warm scale-105'
                  : 'border-border hover:border-primary hover:shadow-soft'
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground rounded-full text-sm font-body font-medium">
                  Most Popular
                </div>
              )}
              
              <div className="text-center mb-8">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
                  tier.highlighted ? 'bg-primary/20' : 'bg-primary/10'
                }`}>
                  <Icon name={tier.icon as any} size={32} className="text-primary" />
                </div>
                
                <h3 className="font-headline text-2xl font-semibold text-foreground mb-2">
                  {tier.name}
                </h3>
                <p className="text-muted-foreground font-body text-sm mb-6">
                  {tier.description}
                </p>
                
                <div className="mb-6">
                  <span className="text-4xl font-headline font-semibold text-foreground">
                    {tier.price}
                  </span>
                  <span className="text-muted-foreground font-body text-sm ml-2">
                    {tier.priceDetail}
                  </span>
                </div>
                
                <button
                  onClick={() => onSelectTier(tier.name)}
                  className={`w-full px-6 py-3 rounded-lg font-body font-medium transition-all duration-300 ${
                    tier.highlighted
                      ? 'bg-primary text-primary-foreground shadow-soft hover:shadow-warm hover:-translate-y-1'
                      : 'bg-secondary text-foreground hover:bg-primary hover:text-primary-foreground'
                  }`}
                >
                  {tier.cta}
                </button>
              </div>
              
              <div className="space-y-4">
                {tier.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <Icon
                      name={feature.included ? "CheckCircleIcon" : "XCircleIcon"}
                      size={20}
                      className={`mt-0.5 flex-shrink-0 ${
                        feature.included ? 'text-success' : 'text-muted-foreground opacity-40'
                      }`}
                    />
                    <span className={`text-sm font-body ${
                      feature.included ? 'text-foreground' : 'text-muted-foreground opacity-60'
                    }`}>
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground font-body mb-4">
            All plans include 30-day free trial • No credit card required • Cancel anytime
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground font-body">
            <span className="flex items-center gap-2">
              <Icon name="ShieldCheckIcon" size={16} className="text-success" />
              HIPAA Compliant
            </span>
            <span className="flex items-center gap-2">
              <Icon name="LockClosedIcon" size={16} className="text-success" />
              Bank-Level Security
            </span>
            <span className="flex items-center gap-2">
              <Icon name="ClockIcon" size={16} className="text-success" />
              24/7 Uptime Guarantee
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnershipTiers;