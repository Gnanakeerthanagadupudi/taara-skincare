'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FAQ {
  question: string;
  answer: string;
}

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQ[] = [
    {
      question: "How accurate is TAARA's AI diagnostic system?",
      answer: "TAARA's AI diagnostic system has been clinically validated with a 98.2% accuracy rate across multiple peer-reviewed studies. Our algorithms are trained on millions of dermatological images and continuously refined by our team of board-certified dermatologists and machine learning experts."
    },
    {
      question: "Is TAARA HIPAA compliant?",
      answer: "Yes, TAARA is fully HIPAA compliant. We implement bank-level encryption, secure cloud storage, comprehensive audit trails, and strict access controls. All patient data is encrypted both in transit and at rest, and we undergo regular third-party security audits to maintain the highest standards of data protection."
    },
    {
      question: "How long does the integration process take?",
      answer: "The typical integration timeline is 2-4 weeks from initial consultation to full deployment. This includes technical assessment, custom configuration, staff training, and a pilot program. However, the timeline can be adjusted based on your practice's specific needs and existing infrastructure."
    },
    {
      question: "Can TAARA integrate with our existing EMR system?",
      answer: "Yes, TAARA offers seamless integration with most major EMR systems including Epic, Cerner, Allscripts, and Athenahealth. Our API-first architecture allows for custom integrations with proprietary systems as well. Our technical team will work with you to ensure smooth data flow between systems."
    },
    {
      question: "What kind of training and support do you provide?",
      answer: "We provide comprehensive onboarding including live training sessions, video tutorials, detailed documentation, and ongoing support. All plans include access to our support portal, and Professional and Enterprise plans include priority support with dedicated account managers available 24/7."
    },
    {
      question: "How does pricing work for multi-location practices?",
      answer: "Our Enterprise plan is designed specifically for multi-location practices and hospital networks. Pricing is customized based on the number of locations, providers, and expected diagnostic volume. We offer volume discounts and flexible licensing options to accommodate your practice's growth."
    },
    {
      question: "Can patients access their diagnostic results?",
      answer: "Yes, TAARA includes a patient portal where individuals can securely access their diagnostic results, progress photos, treatment recommendations, and educational resources. You maintain full control over what information is shared and when, ensuring appropriate clinical oversight."
    },
    {
      question: "What happens to our data if we cancel our subscription?",
      answer: "You retain full ownership of all patient data. Upon cancellation, we provide a complete data export in standard formats (CSV, JSON, PDF reports) that can be imported into other systems. We maintain your data for 90 days after cancellation to allow for smooth transition, after which it is securely deleted per your instructions."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-card">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground font-body">
            Everything you need to know about partnering with TAARA
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-background rounded-xl border border-border overflow-hidden transition-all duration-300 hover:border-primary"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left transition-colors duration-300 hover:bg-secondary/30"
              >
                <span className="font-headline text-lg font-semibold text-foreground flex-1">
                  {faq.question}
                </span>
                <Icon
                  name="ChevronDownIcon"
                  size={24}
                  className={`text-primary flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-5">
                  <p className="text-muted-foreground font-body leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground font-body mb-4">
            Still have questions? We're here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:partnerships@taara.com"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-body font-medium hover:shadow-soft transition-all duration-300"
            >
              <Icon name="EnvelopeIcon" size={20} />
              partnerships@taara.com
            </a>
            <a
              href="tel:+1-800-TAARA-PRO"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-card text-foreground border border-border rounded-lg font-body font-medium hover:border-primary hover:text-primary transition-all duration-300"
            >
              <Icon name="PhoneIcon" size={20} />
              1-800-TAARA-PRO
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;