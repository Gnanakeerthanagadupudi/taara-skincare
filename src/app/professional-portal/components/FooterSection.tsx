import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import Logo from '@/components/common/Logo';

const FooterSection = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    platform: [
      { label: 'Features', href: '#features' },
      { label: 'Clinical Validation', href: '#validation' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Integration', href: '#integration' }
    ],
    resources: [
      { label: 'API Documentation', href: '#' },
      { label: 'Support Portal', href: '#' },
      { label: 'Video Tutorials', href: '#' },
      { label: 'Case Studies', href: '#' }
    ],
    company: [
      { label: 'About TAARA', href: '/homepage' },
      { label: 'Scientific Board', href: '#validation' },
      { label: 'Research', href: '#validation' },
      { label: 'Careers', href: '#' }
    ],
    legal: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'HIPAA Compliance', href: '#' },
      { label: 'Security', href: '#' }
    ]
  };

  const socialLinks = [
    { icon: 'EnvelopeIcon', href: 'mailto:partnerships@taara.com', label: 'Email' },
    { icon: 'PhoneIcon', href: 'tel:+1-800-TAARA-PRO', label: 'Phone' }
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          <div className="lg:col-span-2">
            <Logo size="md" showTagline={true} />
            <p className="mt-4 text-sm text-muted-foreground font-body leading-relaxed max-w-xs">
              Empowering dermatologists with AI-powered diagnostic intelligence for superior patient care.
            </p>
            <div className="flex gap-4 mt-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  <Icon name={social.icon as any} size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-headline text-sm font-semibold text-foreground mb-4">Platform</h3>
            <ul className="space-y-3">
              {footerLinks.platform.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground font-body hover:text-primary transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-headline text-sm font-semibold text-foreground mb-4">Resources</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground font-body hover:text-primary transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-headline text-sm font-semibold text-foreground mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground font-body hover:text-primary transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-headline text-sm font-semibold text-foreground mb-4">Legal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground font-body hover:text-primary transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground font-body">
              &copy; {currentYear} TAARA Skincare Intelligence. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-xs text-muted-foreground font-body">
              <span className="flex items-center gap-1">
                <Icon name="ShieldCheckIcon" size={14} className="text-success" />
                HIPAA Compliant
              </span>
              <span className="flex items-center gap-1">
                <Icon name="LockClosedIcon" size={14} className="text-success" />
                SOC 2 Certified
              </span>
              <span className="flex items-center gap-1">
                <Icon name="CheckBadgeIcon" size={14} className="text-success" />
                FDA Registered
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;