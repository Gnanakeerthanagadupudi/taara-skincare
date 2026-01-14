import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface IntegrationStep {
  step: number;
  title: string;
  description: string;
  icon: string;
  duration: string;
}

const IntegrationGuide = () => {
  const steps: IntegrationStep[] = [
    {
      step: 1,
      title: "Initial Consultation",
      description: "Schedule a call with our integration team to discuss your practice needs, existing systems, and desired outcomes",
      icon: "PhoneIcon",
      duration: "30 minutes"
    },
    {
      step: 2,
      title: "Technical Assessment",
      description: "Our team evaluates your current infrastructure, EMR systems, and workflow to design optimal integration strategy",
      icon: "CpuChipIcon",
      duration: "1-2 days"
    },
    {
      step: 3,
      title: "Custom Configuration",
      description: "We configure TAARA platform to match your practice branding, workflows, and reporting requirements",
      icon: "Cog6ToothIcon",
      duration: "3-5 days"
    },
    {
      step: 4,
      title: "Staff Training",
      description: "Comprehensive training sessions for your team covering platform features, best practices, and patient communication",
      icon: "AcademicCapIcon",
      duration: "2-3 sessions"
    },
    {
      step: 5,
      title: "Pilot Program",
      description: "Soft launch with select patients to test workflows, gather feedback, and make necessary adjustments",
      icon: "BeakerIcon",
      duration: "2 weeks"
    },
    {
      step: 6,
      title: "Full Deployment",
      description: "Complete rollout across your practice with ongoing support and optimization based on usage patterns",
      icon: "RocketLaunchIcon",
      duration: "Ongoing"
    }
  ];

  const resources = [
    {
      title: "API Documentation",
      description: "Complete technical documentation for developers",
      icon: "CodeBracketIcon",
      link: "#"
    },
    {
      title: "Integration Guides",
      description: "Step-by-step guides for popular EMR systems",
      icon: "DocumentTextIcon",
      link: "#"
    },
    {
      title: "Video Tutorials",
      description: "Visual walkthroughs of key features and workflows",
      icon: "VideoCameraIcon",
      link: "#"
    },
    {
      title: "Support Portal",
      description: "24/7 access to help articles and troubleshooting",
      icon: "LifebuoyIcon",
      link: "#"
    }
  ];

  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-4">
            Seamless Integration Process
          </h2>
          <p className="text-lg text-muted-foreground font-body max-w-3xl mx-auto">
            From initial consultation to full deployment, we guide you every step of the way to ensure smooth integration with your existing practice
          </p>
        </div>

        <div className="relative mb-20">
          <div className="absolute top-0 left-8 lg:left-1/2 h-full w-0.5 bg-border hidden sm:block"></div>
          
          <div className="space-y-12">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`relative flex flex-col sm:flex-row gap-8 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                  <div className="bg-background rounded-xl p-6 border border-border hover:border-primary hover:shadow-soft transition-all duration-300">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon name={step.icon as any} size={24} className="text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-headline text-xl font-semibold text-foreground">
                          {step.title}
                        </h3>
                        <span className="text-sm text-muted-foreground font-body flex items-center gap-1">
                          <Icon name="ClockIcon" size={14} />
                          {step.duration}
                        </span>
                      </div>
                    </div>
                    <p className="text-muted-foreground font-body leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
                
                <div className="relative flex items-center justify-center w-16 flex-shrink-0">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-headline text-xl font-semibold shadow-soft z-10">
                    {step.step}
                  </div>
                </div>
                
                <div className="flex-1 hidden lg:block"></div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-headline text-2xl sm:text-3xl font-semibold text-foreground text-center mb-12">
            Integration Resources
          </h3>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {resources.map((resource, index) => (
              <a
                key={index}
                href={resource.link}
                className="bg-background rounded-xl p-6 border border-border hover:border-primary hover:shadow-soft transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                  <Icon name={resource.icon as any} size={24} className="text-primary" />
                </div>
                <h4 className="font-headline text-lg font-semibold text-foreground mb-2">
                  {resource.title}
                </h4>
                <p className="text-sm text-muted-foreground font-body mb-3">
                  {resource.description}
                </p>
                <span className="text-sm text-primary font-body font-medium flex items-center gap-1 group-hover:gap-2 transition-all duration-300">
                  Access Resource
                  <Icon name="ArrowRightIcon" size={16} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntegrationGuide;    