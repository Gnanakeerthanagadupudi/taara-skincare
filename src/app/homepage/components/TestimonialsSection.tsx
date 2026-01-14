import React from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  image: string;
  alt: string;
  rating: number;
  quote: string;
  result: string;
}

const TestimonialsSection = () => {
  const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    role: 'Marketing Professional',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1244494bb-1763294112072.png",
    alt: 'Professional woman with clear skin smiling confidently at camera',
    rating: 5,
    quote: 'TAARA helped me understand my skin for the first time in years. The personalized recommendations actually work, and I love that everything is backed by science.',
    result: '85% improvement in skin clarity'
  },
  {
    id: 2,
    name: 'Dr. James Chen',
    role: 'Board-Certified Dermatologist',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1832543f7-1763295530444.png",
    alt: 'Male dermatologist in white coat with stethoscope in medical office',
    rating: 5,
    quote: 'As a dermatologist, I\'m impressed by TAARA\'s diagnostic accuracy and evidence-based approach. It\'s a valuable tool for patient education and treatment planning.',
    result: 'Professional Partner'
  },
  {
    id: 3,
    name: 'Maya Patel',
    role: 'Yoga Instructor',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b2be5db9-1765368036145.png",
    alt: 'Young woman with natural makeup and healthy glowing skin outdoors',
    rating: 5,
    quote: 'The nutrition-skin connection insights changed everything. I never realized how much my diet was affecting my complexion until TAARA showed me the science.',
    result: '90% reduction in breakouts'
  }];


  return (
    <section className="bg-background py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-headline text-3xl sm:text-4xl font-semibold text-foreground mb-4">
            Trusted by Thousands, Validated by Experts
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Real results from real people who transformed their skin with TAARA\'s personalized intelligence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) =>
          <div
            key={testimonial.id}
            className="bg-card rounded-xl p-8 shadow-soft hover:shadow-warm transition-all duration-300 hover:-translate-y-1">

              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden">
                  <AppImage
                  src={testimonial.image}
                  alt={testimonial.alt}
                  className="w-full h-full object-cover" />

                </div>
                <div>
                  <h3 className="font-body text-base font-semibold text-foreground">
                    {testimonial.name}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, index) =>
              <Icon key={index} name="StarIcon" size={16} className="text-warning" variant="solid" />
              )}
              </div>

              <blockquote className="font-body text-sm text-muted-foreground leading-relaxed mb-6">
                "{testimonial.quote}"
              </blockquote>

              <div className="pt-4 border-t border-border">
                <div className="flex items-center gap-2">
                  <Icon name="CheckCircleIcon" size={20} className="text-success" variant="solid" />
                  <span className="font-body text-sm font-medium text-success">
                    {testimonial.result}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-8 bg-card rounded-2xl px-8 py-6 shadow-soft">
            <div className="text-center">
              <div className="font-headline text-3xl font-semibold text-primary mb-1">4.9/5</div>
              <div className="font-body text-sm text-muted-foreground">Average Rating</div>
            </div>
            <div className="w-px h-12 bg-border"></div>
            <div className="text-center">
              <div className="font-headline text-3xl font-semibold text-primary mb-1">12K+</div>
              <div className="font-body text-sm text-muted-foreground">Happy Users</div>
            </div>
            <div className="w-px h-12 bg-border"></div>
            <div className="text-center">
              <div className="font-headline text-3xl font-semibold text-primary mb-1">98%</div>
              <div className="font-body text-sm text-muted-foreground">Would Recommend</div>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default TestimonialsSection;