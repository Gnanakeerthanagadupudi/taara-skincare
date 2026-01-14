'use client';

import React, { useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface ResultCardProps {
  id: string;
  beforeImage: string;
  beforeAlt: string;
  afterImage: string;
  afterAlt: string;
  concern: string;
  skinType: string;
  timeframe: string;
  age: number;
  improvements: string[];
  onViewDetails: (id: string) => void;
}

const ResultCard = ({
  id,
  beforeImage,
  beforeAlt,
  afterImage,
  afterAlt,
  concern,
  skinType,
  timeframe,
  age,
  improvements,
  onViewDetails
}: ResultCardProps) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMouseDown = () => {
    setIsDragging(true);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  };

  return (
    <div className="bg-card rounded-lg overflow-hidden shadow-soft hover:shadow-warm transition-all duration-300">
      <div
        className="relative aspect-[4/3] overflow-hidden cursor-ew-resize select-none"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleMouseDown}
        onTouchEnd={handleMouseUp}
        onTouchMove={handleTouchMove}
      >
        <div className="absolute inset-0">
          <AppImage
            src={afterImage}
            alt={afterAlt}
            className="w-full h-full object-cover"
          />
        </div>

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <AppImage
            src={beforeImage}
            alt={beforeAlt}
            className="w-full h-full object-cover"
          />
        </div>

        <div
          className="absolute top-0 bottom-0 w-1 bg-white shadow-lg"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
            <Icon name="ChevronLeftIcon" size={16} className="text-primary absolute left-1" />
            <Icon name="ChevronRightIcon" size={16} className="text-primary absolute right-1" />
          </div>
        </div>

        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
          <span className="font-body text-xs font-medium text-foreground">Before</span>
        </div>

        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
          <span className="font-body text-xs font-medium text-foreground">After</span>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-accent/10 text-accent font-body text-xs font-medium">
            {concern}
          </span>
          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-secondary text-foreground font-body text-xs">
            {skinType}
          </span>
        </div>

        <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground font-body">
          <div className="flex items-center gap-1.5">
            <Icon name="ClockIcon" size={16} />
            <span>{timeframe}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Icon name="UserIcon" size={16} />
            <span>Age {age}</span>
          </div>
        </div>

        <div className="mb-4">
          <h4 className="font-body text-sm font-medium text-foreground mb-2">Key Improvements:</h4>
          <ul className="space-y-1.5">
            {improvements.slice(0, 3).map((improvement, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground font-body">
                <Icon name="CheckCircleIcon" size={16} className="text-success mt-0.5 flex-shrink-0" />
                <span>{improvement}</span>
              </li>
            ))}
          </ul>
        </div>

        <button
          onClick={() => onViewDetails(id)}
          className="w-full px-4 py-2.5 bg-primary text-primary-foreground rounded-md font-body text-sm font-medium shadow-soft hover:shadow-warm transition-all duration-300 hover:-translate-y-0.5"
        >
          View Full Journey
        </button>
      </div>
    </div>
  );
};

export default ResultCard;