'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import Icon from '@/components/ui/AppIcon';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { signup, isAuthenticated, isLoading: authLoading } = useAuth();

  // Redirect if already authenticated
  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      router.push('/your-skin-profile');
    }
  }, [isAuthenticated, authLoading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Validate inputs
    if (!email.trim() || !password.trim() || !userName.trim()) {
      setError('Please fill in all required fields');
      setIsLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      setIsLoading(false);
      return;
    }

    // Attempt signup
    const result = await signup(
      email.trim(),
      phone.trim() || undefined,
      password,
      userName.trim()
    );

    if (result.success) {
      // Redirect to profile page
      router.push('/your-skin-profile');
    } else {
      setError(result.error || 'Signup failed. Please try again.');
      setIsLoading(false);
    }
  };

  // Show loading state while checking auth
  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  // Don't render if already authenticated (will redirect)
  if (isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-headline text-foreground mb-2">Create Account</h1>
          <p className="text-muted-foreground font-body">Join TAARA to start your skincare journey</p>
        </div>

        {/* Signup Form */}
        <div className="bg-card rounded-lg shadow-soft p-8 border border-border">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name Field */}
            <div>
              <label
                htmlFor="userName"
                className="block text-sm font-body font-medium text-foreground mb-2"
              >
                Full Name <span className="text-error">*</span>
              </label>
              <input
                id="userName"
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full px-4 py-3 border border-input rounded-md bg-background text-foreground font-body focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300"
                disabled={isLoading}
                required
              />
            </div>

            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-body font-medium text-foreground mb-2"
              >
                Email <span className="text-error">*</span>
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@example.com"
                className="w-full px-4 py-3 border border-input rounded-md bg-background text-foreground font-body focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300"
                disabled={isLoading}
                required
              />
            </div>

            {/* Phone Field (Optional) */}
            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-body font-medium text-foreground mb-2"
              >
                Phone Number <span className="text-muted-foreground text-xs">(Optional)</span>
              </label>
              <input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1234567890"
                className="w-full px-4 py-3 border border-input rounded-md bg-background text-foreground font-body focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300"
                disabled={isLoading}
              />
            </div>

            {/* Password Field */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-body font-medium text-foreground mb-2"
              >
                Password <span className="text-error">*</span>
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full px-4 py-3 border border-input rounded-md bg-background text-foreground font-body focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300"
                disabled={isLoading}
                required
                minLength={6}
              />
              <p className="text-xs text-muted-foreground mt-1">Must be at least 6 characters</p>
            </div>

            {/* Confirm Password Field */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-body font-medium text-foreground mb-2"
              >
                Confirm Password <span className="text-error">*</span>
              </label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                className="w-full px-4 py-3 border border-input rounded-md bg-background text-foreground font-body focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300"
                disabled={isLoading}
                required
                minLength={6}
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 bg-error/10 border border-error/20 rounded-md flex items-center gap-2">
                <Icon name="ExclamationCircleIcon" size={20} className="text-error" />
                <p className="text-sm text-error font-body">{error}</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-primary text-primary-foreground rounded-md font-body text-sm font-medium shadow-soft hover:shadow-warm transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Icon name="ArrowPathIcon" size={20} className="animate-spin" />
                  Creating account...
                </>
              ) : (
                'Create Account'
              )}
            </button>
          </form>
        </div>

        {/* Login Link */}
        <p className="text-center text-sm text-muted-foreground mt-6 font-body">
          Already have an account?{' '}
          <Link href="/login" className="text-primary hover:text-primary/80 font-medium transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
