'use client';

import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface PartnershipModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedTier?: string;
}

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  practiceName: string;
  practiceType: string;
  numberOfProviders: string;
  currentEMR: string;
  interestedTier: string;
  message: string;
}

const PartnershipModal = ({ isOpen, onClose, selectedTier = '' }: PartnershipModalProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    practiceName: '',
    practiceType: '',
    numberOfProviders: '',
    currentEMR: '',
    interestedTier: selectedTier,
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (selectedTier) {
      setFormData(prev => ({ ...prev, interestedTier: selectedTier }));
    }
  }, [selectedTier]);

  useEffect(() => {
    if (isOpen && isHydrated) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, isHydrated]);

  if (!isHydrated) {
    return null;
  }

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      setTimeout(() => {
        setSubmitSuccess(false);
        onClose();
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          practiceName: '',
          practiceType: '',
          numberOfProviders: '',
          currentEMR: '',
          interestedTier: '',
          message: ''
        });
      }, 2000);
    }, 1500);
  };

  const practiceTypes = [
    'Solo Practice',
    'Group Practice',
    'Hospital/Medical Center',
    'Aesthetic Clinic',
    'Dermatology Network',
    'Other'
  ];

  const providerCounts = [
    '1-2 providers',
    '3-5 providers',
    '6-10 providers',
    '11-25 providers',
    '26+ providers'
  ];

  const emrSystems = [
    'Epic',
    'Cerner',
    'Allscripts',
    'Athenahealth',
    'eClinicalWorks',
    'NextGen',
    'Other',
    'None'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50 backdrop-blur-sm">
      <div className="relative bg-card rounded-2xl shadow-elevated max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b border-border px-6 py-4 flex items-center justify-between z-10">
          <h2 className="font-headline text-2xl font-semibold text-foreground">
            Partnership Inquiry
          </h2>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full hover:bg-secondary transition-colors duration-300 flex items-center justify-center"
            aria-label="Close modal"
          >
            <Icon name="XMarkIcon" size={24} className="text-muted-foreground" />
          </button>
        </div>

        <div className="p-6">
          {submitSuccess ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Icon name="CheckCircleIcon" size={48} className="text-success" />
              </div>
              <h3 className="font-headline text-2xl font-semibold text-foreground mb-2">
                Thank You!
              </h3>
              <p className="text-muted-foreground font-body">
                We've received your inquiry and will contact you within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-body font-medium text-foreground mb-2">
                    First Name *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg font-body text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                  />
                </div>

                <div>
                  <label htmlFor="lastName" className="block text-sm font-body font-medium text-foreground mb-2">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg font-body text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-body font-medium text-foreground mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg font-body text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-body font-medium text-foreground mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg font-body text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="practiceName" className="block text-sm font-body font-medium text-foreground mb-2">
                  Practice Name *
                </label>
                <input
                  type="text"
                  id="practiceName"
                  name="practiceName"
                  value={formData.practiceName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg font-body text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="practiceType" className="block text-sm font-body font-medium text-foreground mb-2">
                    Practice Type *
                  </label>
                  <select
                    id="practiceType"
                    name="practiceType"
                    value={formData.practiceType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg font-body text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                  >
                    <option value="">Select type</option>
                    {practiceTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="numberOfProviders" className="block text-sm font-body font-medium text-foreground mb-2">
                    Number of Providers *
                  </label>
                  <select
                    id="numberOfProviders"
                    name="numberOfProviders"
                    value={formData.numberOfProviders}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg font-body text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                  >
                    <option value="">Select range</option>
                    {providerCounts.map((count) => (
                      <option key={count} value={count}>{count}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="currentEMR" className="block text-sm font-body font-medium text-foreground mb-2">
                    Current EMR System
                  </label>
                  <select
                    id="currentEMR"
                    name="currentEMR"
                    value={formData.currentEMR}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg font-body text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                  >
                    <option value="">Select EMR</option>
                    {emrSystems.map((emr) => (
                      <option key={emr} value={emr}>{emr}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="interestedTier" className="block text-sm font-body font-medium text-foreground mb-2">
                    Interested Plan
                  </label>
                  <select
                    id="interestedTier"
                    name="interestedTier"
                    value={formData.interestedTier}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg font-body text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                  >
                    <option value="">Select plan</option>
                    <option value="Individual Practitioner">Individual Practitioner</option>
                    <option value="Professional Practice">Professional Practice</option>
                    <option value="Enterprise Network">Enterprise Network</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-body font-medium text-foreground mb-2">
                  Additional Information
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg font-body text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 resize-none"
                  placeholder="Tell us about your practice needs and any specific questions..."
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 px-6 py-3 bg-secondary text-foreground rounded-lg font-body font-medium hover:bg-secondary/80 transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-body font-medium shadow-soft hover:shadow-warm transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Icon name="ArrowPathIcon" size={20} className="animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Inquiry
                      <Icon name="PaperAirplaneIcon" size={20} />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default PartnershipModal;