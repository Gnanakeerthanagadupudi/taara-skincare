'use client';

import React from 'react';
import Link from 'next/link';
import Logo from '@/components/common/Logo';
import Icon from '@/components/ui/AppIcon';

interface FooterLink {
  label: string;
  href: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections: FooterSection[] = [
    {
      title: 'Platform',
      links: [
        { label: 'Skin Diagnostic', href: '/skin-diagnostic-portal' },
        { label: 'Your Profile', href: '/your-skin-profile' },
        { label: 'Product Intelligence', href: '/product-intelligence' },
        { label: 'Results Gallery', href: '/results-gallery' }
      ]
    },
    {
      title: 'Resources',
      links: [
        { label: 'Science Hub', href: '/science-hub' },
        { label: 'Nutrition Guide', href: '/nutrition-hub' },
        { label: 'Ingredient Database', href: '/product-intelligence' },
        { label: 'Help Center', href: '/support' }
      ]
    },
    {
      title: 'Company',
      links: [
        { label: 'About TAARA', href: '/about' },
        { label: 'Professional Portal', href: '/professional-portal' },
        { label: 'Research Partners', href: '/research' },
        { label: 'Careers', href: '/careers' }
      ]
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Terms of Service', href: '/terms' },
        { label: 'HIPAA Compliance', href: '/hipaa' },
        { label: 'Cookie Policy', href: '/cookies' }
      ]
    }
  ];

  const socialLinks = [
    { name: 'Instagram', icon: 'instagram', href: '#' },
    { name: 'Facebook', icon: 'facebook', href: '#' },
    { name: 'Twitter', icon: 'twitter', href: '#' },
    { name: 'LinkedIn', icon: 'linkedin', href: '#' }
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          <div className="lg:col-span-2">
            <Logo size="md" showTagline={true} />
            <p className="font-body text-sm text-muted-foreground mt-4 max-w-xs">
              Science-backed skincare intelligence that helps you understand and transform your skin journey.
            </p>
            <div className="flex gap-4 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  aria-label={social.name}
                >
                  <Icon name="ShareIcon" size={20} />
                </a>
              ))}
            </div>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-body text-sm font-semibold text-foreground mb-4">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="font-body text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="font-body text-sm text-muted-foreground">
              © {currentYear} TAARA Skincare Intelligence. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Icon name="ShieldCheckIcon" size={16} className="text-success" />
                <span className="font-body text-xs text-muted-foreground">HIPAA Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="LockClosedIcon" size={16} className="text-success" />
                <span className="font-body text-xs text-muted-foreground">SSL Secured</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;