import React from 'react';
import Link from 'next/link';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

const Logo = ({ className = '', size = 'md', showTagline = false }: LogoProps) => {
  const sizeClasses = {
    sm: 'h-8',
    md: 'h-10',
    lg: 'h-12'
  };

  const textSizeClasses = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl'
  };

  const taglineSizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  };

  return (
    <Link href="/homepage" className={`flex items-center gap-3 group ${className}`}>
      <div className={`${sizeClasses[size]} flex items-center justify-center transition-transform duration-300 group-hover:scale-105`}>
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-auto"
        >
          <circle
            cx="24"
            cy="24"
            r="22"
            fill="url(#logoGradient)"
            className="transition-all duration-300"
          />
          <path
            d="M24 8C15.163 8 8 15.163 8 24C8 32.837 15.163 40 24 40C32.837 40 40 32.837 40 24C40 15.163 32.837 8 24 8ZM24 36C17.373 36 12 30.627 12 24C12 17.373 17.373 12 24 12C30.627 12 36 17.373 36 24C36 30.627 30.627 36 24 36Z"
            fill="white"
            opacity="0.9"
          />
          <circle
            cx="24"
            cy="24"
            r="8"
            fill="white"
            opacity="0.95"
            className="animate-pulse-gentle"
          />
          <path
            d="M24 18L26.5 23H21.5L24 18Z"
            fill="var(--color-primary)"
            opacity="0.8"
          />
          <path
            d="M24 30L21.5 25H26.5L24 30Z"
            fill="var(--color-primary)"
            opacity="0.8"
          />
          <defs>
            <linearGradient
              id="logoGradient"
              x1="0"
              y1="0"
              x2="48"
              y2="48"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#C4A484" />
              <stop offset="1" stopColor="#7B9B7D" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="flex flex-col">
        <span className={`${textSizeClasses[size]} font-headline font-semibold text-foreground tracking-tight transition-colors duration-300 group-hover:text-primary`}>
          TAARA
        </span>
        {showTagline && (
          <span className={`${taglineSizeClasses[size]} font-body text-muted-foreground tracking-wide`}>
            Skincare Intelligence
          </span>
        )}
      </div>
    </Link>
  );
};

export default Logo;