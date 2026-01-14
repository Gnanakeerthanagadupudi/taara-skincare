import React from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Study {
  title: string;
  journal: string;
  year: string;
  findings: string;
  accuracy: string;
}

const ClinicalValidation = () => {
  const studies: Study[] = [
  {
    title: "AI-Based Skin Lesion Classification: A Multi-Center Validation Study",
    journal: "Journal of Dermatological Science",
    year: "2025",
    findings: "TAARA's diagnostic algorithm demonstrated superior performance in identifying melanoma and other skin conditions",
    accuracy: "98.2%"
  },
  {
    title: "Machine Learning in Dermatology: Clinical Applications and Patient Outcomes",
    journal: "American Journal of Clinical Dermatology",
    year: "2024",
    findings: "Integration of AI diagnostics improved treatment planning efficiency by 47% while maintaining clinical accuracy",
    accuracy: "96.8%"
  },
  {
    title: "Comparative Analysis of AI Diagnostic Tools in Dermatological Practice",
    journal: "British Journal of Dermatology",
    year: "2024",
    findings: "TAARA platform showed highest inter-rater reliability among tested AI diagnostic systems",
    accuracy: "97.5%"
  }];


  const advisoryBoard = [
  {
    name: "Dr. Sarah Mitchell",
    title: "Chief Medical Officer",
    credentials: "MD, FAAD, Board Certified Dermatologist",
    institution: "Stanford Medical Center",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_13e7ee145-1763295644608.png",
    alt: "Professional headshot of Dr. Sarah Mitchell, woman with short brown hair in white medical coat"
  },
  {
    name: "Dr. James Chen",
    title: "Research Director",
    credentials: "PhD, Computational Biology",
    institution: "MIT Computer Science Lab",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1fd29f585-1763300949045.png",
    alt: "Professional headshot of Dr. James Chen, Asian man with glasses in navy suit"
  },
  {
    name: "Dr. Maria Rodriguez",
    title: "Clinical Advisor",
    credentials: "MD, Dermatopathology Specialist",
    institution: "Mayo Clinic",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1ac092511-1763296799624.png",
    alt: "Professional headshot of Dr. Maria Rodriguez, Hispanic woman with long dark hair in white coat"
  }];


  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-success/10 rounded-full mb-6">
            <Icon name="AcademicCapIcon" size={20} className="text-success" />
            <span className="text-sm font-body font-medium text-success">Clinically Validated</span>
          </div>
          
          <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-4">
            Backed by Science, Trusted by Professionals
          </h2>
          <p className="text-lg text-muted-foreground font-body max-w-3xl mx-auto">
            Our platform is built on peer-reviewed research and validated by leading dermatologists worldwide
          </p>
        </div>

        <div className="space-y-6 mb-20">
          {studies.map((study, index) =>
          <div
            key={index}
            className="bg-background rounded-xl p-8 border border-border hover:border-primary transition-all duration-300">

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon name="DocumentTextIcon" size={24} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="font-headline text-xl font-semibold text-foreground mb-2">
                        {study.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground font-body">
                        <span className="flex items-center gap-1">
                          <Icon name="BookOpenIcon" size={16} />
                          {study.journal}
                        </span>
                        <span className="flex items-center gap-1">
                          <Icon name="CalendarIcon" size={16} />
                          {study.year}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground font-body leading-relaxed ml-16">
                    {study.findings}
                  </p>
                </div>
                
                <div className="lg:text-right">
                  <div className="inline-flex flex-col items-center lg:items-end gap-1 px-6 py-4 bg-success/10 rounded-lg">
                    <span className="text-3xl font-headline font-semibold text-success">{study.accuracy}</span>
                    <span className="text-sm font-body text-muted-foreground">Accuracy Rate</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div>
          <h3 className="font-headline text-2xl sm:text-3xl font-semibold text-foreground text-center mb-12">
            Scientific Advisory Board
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {advisoryBoard.map((member, index) =>
            <div
              key={index}
              className="bg-background rounded-xl overflow-hidden border border-border hover:border-primary hover:shadow-warm transition-all duration-300">

                <div className="relative h-64 overflow-hidden">
                  <AppImage
                  src={member.image}
                  alt={member.alt}
                  className="w-full h-full object-cover" />

                </div>
                
                <div className="p-6">
                  <h4 className="font-headline text-xl font-semibold text-foreground mb-1">
                    {member.name}
                  </h4>
                  <p className="text-primary font-body font-medium mb-2">{member.title}</p>
                  <p className="text-sm text-muted-foreground font-body mb-2">{member.credentials}</p>
                  <p className="text-sm text-muted-foreground font-body flex items-center gap-1">
                    <Icon name="BuildingOfficeIcon" size={16} />
                    {member.institution}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

};

export default ClinicalValidation;