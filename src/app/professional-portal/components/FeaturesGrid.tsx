import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface Feature {
  icon: string;
  title: string;
  description: string;
  benefits: string[];
}

const FeaturesGrid = () => {
  const features: Feature[] = [
    {
      icon: "CpuChipIcon",
      title: "AI-Powered Diagnostics",
      description: "Advanced machine learning algorithms analyze skin conditions with clinical precision",
      benefits: ["98% diagnostic accuracy", "Real-time analysis", "Multi-condition detection"]
    },
    {
      icon: "ChartBarIcon",
      title: "Patient Progress Tracking",
      description: "Comprehensive dashboard to monitor treatment outcomes and skin improvements",
      benefits: ["Visual timeline", "Quantified metrics", "Automated reports"]
    },
    {
      icon: "DocumentTextIcon",
      title: "Clinical Documentation",
      description: "Automated report generation with detailed analysis and treatment recommendations",
      benefits: ["HIPAA compliant", "Customizable templates", "Export options"]
    },
    {
      icon: "BeakerIcon",
      title: "Research Integration",
      description: "Access to latest clinical studies and evidence-based treatment protocols",
      benefits: ["Peer-reviewed studies", "Treatment guidelines", "Continuing education"]
    },
    {
      icon: "UserGroupIcon",
      title: "Patient Education Tools",
      description: "Comprehensive resources to help patients understand their skin conditions",
      benefits: ["Visual explanations", "Treatment guides", "Lifestyle recommendations"]
    },
    {
      icon: "ShieldCheckIcon",
      title: "Data Security",
      description: "Enterprise-grade security with HIPAA compliance and encrypted storage",
      benefits: ["End-to-end encryption", "Secure cloud storage", "Audit trails"]
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-4">
            Professional-Grade Tools for Modern Practice
          </h2>
          <p className="text-lg text-muted-foreground font-body max-w-3xl mx-auto">
            Everything you need to deliver exceptional patient care with data-driven insights and clinical precision
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-8 border border-border hover:border-primary hover:shadow-warm transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                <Icon name={feature.icon as any} size={28} className="text-primary" />
              </div>
              
              <h3 className="font-headline text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              
              <p className="text-muted-foreground font-body mb-6 leading-relaxed">
                {feature.description}
              </p>
              
              <ul className="space-y-2">
                {feature.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Icon name="CheckCircleIcon" size={20} className="text-success mt-0.5 flex-shrink-0" />
                    <span className="text-sm font-body text-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;