import React from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface JourneyStep {
  number: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  alt: string;
}

const DiagnosticJourney = () => {
  const journeySteps: JourneyStep[] = [
  {
    number: '01',
    title: 'Capture Your Skin',
    description: 'Take guided photos using our AI-powered camera system. Our technology analyzes texture, tone, and concerns with clinical precision.',
    icon: 'CameraIcon',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_13a8760d2-1767054011281.png",
    alt: 'Woman taking selfie with smartphone in natural lighting for skin analysis'
  },
  {
    number: '02',
    title: 'AI Analysis',
    description: 'Our advanced algorithms process your images, identifying skin type, concerns, and unique characteristics with 98% accuracy.',
    icon: 'CpuChipIcon',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_115ad0ec8-1764636653769.png",
    alt: 'Digital interface showing AI skin analysis with data points and measurements'
  },
  {
    number: '03',
    title: 'Personalized Profile',
    description: 'Receive your comprehensive skin profile with detailed insights, ingredient recommendations, and nutrition guidance.',
    icon: 'DocumentTextIcon',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_17e160ae3-1766489382496.png",
    alt: 'Woman reading personalized skincare report on tablet device'
  },
  {
    number: '04',
    title: 'Track Progress',
    description: 'Monitor your skin journey with regular check-ins, predictive visualizations, and adaptive recommendations.',
    icon: 'ChartBarIcon',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_169728607-1767622803501.png",
    alt: 'Before and after comparison photos showing skin improvement over time'
  }];


  return (
    <section className="bg-background py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-headline text-3xl sm:text-4xl font-semibold text-foreground mb-4">
            Your Personalized Diagnostic Journey
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            From first scan to lasting transformation, TAARA guides you through every step with science-backed intelligence.
          </p>
        </div>

        <div className="space-y-24">
          {journeySteps.map((step, index) =>
          <div
            key={index}
            className={`grid lg:grid-cols-2 gap-12 items-center ${
            index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`
            }>

              <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="inline-flex items-center gap-3 bg-primary/10 rounded-full px-4 py-2">
                  <Icon name={step.icon as any} size={24} className="text-primary" />
                  <span className="font-body text-sm font-semibold text-primary">
                    Step {step.number}
                  </span>
                </div>

                <h3 className="font-headline text-2xl sm:text-3xl font-semibold text-foreground">
                  {step.title}
                </h3>

                <p className="font-body text-base text-muted-foreground leading-relaxed">
                  {step.description}
                </p>

                <div className="flex items-center gap-4 pt-4">
                  <div className="w-12 h-12 bg-success/20 rounded-full flex items-center justify-center">
                    <Icon name="CheckIcon" size={24} className="text-success" />
                  </div>
                  <div className="font-body text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">2-3 minutes</span> to complete
                  </div>
                </div>
              </div>

              <div className={`relative ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="relative rounded-2xl overflow-hidden shadow-elevated">
                  <AppImage
                  src={step.image}
                  alt={step.alt}
                  className="w-full h-[400px] object-cover" />

                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/10 to-transparent"></div>
                </div>

                <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary rounded-full flex items-center justify-center shadow-warm">
                  <span className="font-headline text-3xl font-semibold text-primary-foreground">
                    {step.number}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

};

export default DiagnosticJourney;