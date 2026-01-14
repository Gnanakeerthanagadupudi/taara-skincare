'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Logo from './Logo';
import Icon from '@/components/ui/AppIcon';
import { useAuth } from '@/contexts/AuthContext';

interface NavigationItem {
  label: string;
  href: string;
  description?: string;
}

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthenticated, logout } = useAuth();

  const navigationItems: NavigationItem[] = [
    { label: 'Home', href: '/homepage', description: 'Welcome to TAARA' },
    { label: 'Skin Diagnostic', href: '/skin-diagnostic-portal', description: 'Start your analysis' },
    { label: 'Your Profile', href: '/your-skin-profile', description: 'View your skin profile' },
    { label: 'Products', href: '/product-intelligence', description: 'Discover products' },
    { label: 'Gallery', href: '/results-gallery', description: 'Success stories' }
  ];

  const moreItems: NavigationItem[] = [
    { label: 'Professional Portal', href: '/professional-portal', description: 'For professionals' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const isActive = (href: string) => pathname === href;

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleMobileNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-card shadow-soft' : 'bg-card'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
          <Logo size="md" showTagline={false} />

          <nav className="hidden lg:flex items-center gap-1">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 rounded-md font-body text-sm font-medium transition-all duration-300 ${
                  isActive(item.href)
                    ? 'text-primary bg-secondary' :'text-foreground hover:text-primary hover:bg-secondary/50'
                }`}
              >
                {item.label}
              </Link>
            ))}

            <div className="relative group">
              <button
                className="px-4 py-2 rounded-md font-body text-sm font-medium text-foreground hover:text-primary hover:bg-secondary/50 transition-all duration-300 flex items-center gap-1"
              >
                More
                <Icon name="ChevronDownIcon" size={16} className="transition-transform duration-300 group-hover:rotate-180" />
              </button>

              <div className="absolute right-0 mt-2 w-56 bg-popover rounded-lg shadow-warm opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                <div className="py-2">
                  {moreItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`block px-4 py-3 font-body text-sm transition-colors duration-300 ${
                        isActive(item.href)
                          ? 'text-primary bg-secondary' :'text-foreground hover:text-primary hover:bg-secondary/50'
                      }`}
                    >
                      <div className="font-medium">{item.label}</div>
                      {item.description && (
                        <div className="text-xs text-muted-foreground mt-0.5">{item.description}</div>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-foreground hover:text-primary hover:bg-secondary/50 rounded-md font-body text-sm font-medium transition-all duration-300 flex items-center gap-2"
              >
                <Icon name="ArrowRightOnRectangleIcon" size={18} />
                Logout
              </button>
            ) : (
              <Link
                href="/skin-diagnostic-portal"
                className="px-6 py-2.5 bg-primary text-primary-foreground rounded-md font-body text-sm font-medium shadow-soft hover:shadow-warm transition-all duration-300 hover:-translate-y-0.5"
              >
                Start Analysis
              </Link>
            )}
          </div>

          <button
            onClick={handleMobileMenuToggle}
            className="lg:hidden p-2 rounded-md text-foreground hover:text-primary hover:bg-secondary/50 transition-all duration-300"
            aria-label="Toggle mobile menu"
          >
            <Icon name={isMobileMenuOpen ? 'XMarkIcon' : 'Bars3Icon'} size={24} />
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-16 bg-card z-40 overflow-y-auto">
          <nav className="px-4 py-6 space-y-1">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={handleMobileNavClick}
                className={`block px-4 py-3 rounded-md font-body text-base font-medium transition-all duration-300 ${
                  isActive(item.href)
                    ? 'text-primary bg-secondary' :'text-foreground hover:text-primary hover:bg-secondary/50'
                }`}
              >
                <div>{item.label}</div>
                {item.description && (
                  <div className="text-sm text-muted-foreground mt-1">{item.description}</div>
                )}
              </Link>
            ))}

            <div className="pt-4 border-t border-border mt-4">
              <div className="text-xs font-body font-medium text-muted-foreground px-4 mb-2">
                More Options
              </div>
              {moreItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={handleMobileNavClick}
                  className={`block px-4 py-3 rounded-md font-body text-base font-medium transition-all duration-300 ${
                    isActive(item.href)
                      ? 'text-primary bg-secondary' :'text-foreground hover:text-primary hover:bg-secondary/50'
                  }`}
                >
                  <div>{item.label}</div>
                  {item.description && (
                    <div className="text-sm text-muted-foreground mt-1">{item.description}</div>
                  )}
                </Link>
              ))}
            </div>

            <div className="pt-6 space-y-3">
              {isAuthenticated ? (
                <button
                  onClick={handleLogout}
                  className="block w-full px-6 py-3 bg-secondary text-secondary-foreground text-center rounded-md font-body text-base font-medium border border-border hover:bg-secondary/80 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Icon name="ArrowRightOnRectangleIcon" size={20} />
                  Logout
                </button>
              ) : (
                <Link
                  href="/skin-diagnostic-portal"
                  onClick={handleMobileNavClick}
                  className="block w-full px-6 py-3 bg-primary text-primary-foreground text-center rounded-md font-body text-base font-medium shadow-soft"
                >
                  Start Analysis
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;