import React from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Testimonial {
  name: string;
  title: string;
  practice: string;
  image: string;
  alt: string;
  quote: string;
  rating: number;
}

const TestimonialsSection = () => {
  const testimonials: Testimonial[] = [
  {
    name: "Dr. Emily Thompson",
    title: "Board Certified Dermatologist",
    practice: "Thompson Dermatology Clinic",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1757e492a-1763293666438.png",
    alt: "Professional headshot of Dr. Emily Thompson, blonde woman in white medical coat smiling",
    quote: "TAARA has transformed how we approach patient diagnostics. The AI accuracy is remarkable, and our patients love the visual progress tracking. It's become an essential tool in our practice.",
    rating: 5
  },
  {
    name: "Dr. Michael Park",
    title: "Cosmetic Dermatologist",
    practice: "Park Aesthetic Center",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b96df5c7-1763298849215.png",
    alt: "Professional headshot of Dr. Michael Park, Asian man with short black hair in navy suit",
    quote: "The integration was seamless, and the patient education tools have significantly improved treatment compliance. Our satisfaction scores have increased by 40% since implementing TAARA.",
    rating: 5
  },
  {
    name: "Dr. Lisa Martinez",
    title: "Clinical Director",
    practice: "Martinez Skin Health Institute",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1ac092511-1763296799624.png",
    alt: "Professional headshot of Dr. Lisa Martinez, Hispanic woman with long dark hair in white coat",
    quote: "As a multi-location practice, we needed a scalable solution. TAARA's enterprise platform allows us to maintain consistent quality across all our clinics while providing personalized care.",
    rating: 5
  }];


  const stats = [
  { value: "500+", label: "Professional Partners", icon: "UserGroupIcon" },
  { value: "98%", label: "Satisfaction Rate", icon: "StarIcon" },
  { value: "15K+", label: "Daily Diagnostics", icon: "ChartBarIcon" },
  { value: "47%", label: "Efficiency Gain", icon: "ArrowTrendingUpIcon" }];


  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-4">
            Trusted by Leading Professionals
          </h2>
          <p className="text-lg text-muted-foreground font-body max-w-3xl mx-auto">
            Join hundreds of dermatologists and skincare professionals who have elevated their practice with TAARA
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) =>
          <div
            key={index}
            className="bg-card rounded-xl p-8 border border-border hover:border-primary hover:shadow-warm transition-all duration-300">

              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                  <AppImage
                  src={testimonial.image}
                  alt={testimonial.alt}
                  className="w-full h-full object-cover" />

                </div>
                <div className="flex-1">
                  <h4 className="font-headline text-lg font-semibold text-foreground">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-muted-foreground font-body">{testimonial.title}</p>
                </div>
              </div>
              
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) =>
              <Icon key={i} name="StarIcon" size={20} className="text-warning" variant="solid" />
              )}
              </div>
              
              <p className="text-muted-foreground font-body leading-relaxed mb-4">
                "{testimonial.quote}"
              </p>
              
              <div className="flex items-center gap-2 text-sm text-muted-foreground font-body">
                <Icon name="BuildingOfficeIcon" size={16} />
                {testimonial.practice}
              </div>
            </div>
          )}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) =>
          <div
            key={index}
            className="bg-card rounded-xl p-6 border border-border text-center">

              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name={stat.icon as any} size={24} className="text-primary" />
              </div>
              <div className="text-3xl font-headline font-semibold text-foreground mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground font-body">
                {stat.label}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

};

export default TestimonialsSection;