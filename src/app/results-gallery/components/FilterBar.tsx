'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface FilterOption {
  id: string;
  label: string;
  count: number;
}

interface FilterBarProps {
  selectedConcern: string;
  selectedSkinType: string;
  selectedTimeframe: string;
  onConcernChange: (concern: string) => void;
  onSkinTypeChange: (skinType: string) => void;
  onTimeframeChange: (timeframe: string) => void;
}

const FilterBar = ({
  selectedConcern,
  selectedSkinType,
  selectedTimeframe,
  onConcernChange,
  onSkinTypeChange,
  onTimeframeChange
}: FilterBarProps) => {
  const concerns: FilterOption[] = [
    { id: 'all', label: 'All Concerns', count: 48 },
    { id: 'acne', label: 'Acne & Breakouts', count: 15 },
    { id: 'pigmentation', label: 'Pigmentation', count: 12 },
    { id: 'aging', label: 'Anti-Aging', count: 10 },
    { id: 'sensitivity', label: 'Sensitivity', count: 8 },
    { id: 'texture', label: 'Texture & Pores', count: 3 }
  ];

  const skinTypes: FilterOption[] = [
    { id: 'all', label: 'All Skin Types', count: 48 },
    { id: 'oily', label: 'Oily', count: 14 },
    { id: 'dry', label: 'Dry', count: 12 },
    { id: 'combination', label: 'Combination', count: 16 },
    { id: 'sensitive', label: 'Sensitive', count: 6 }
  ];

  const timeframes: FilterOption[] = [
    { id: 'all', label: 'All Timeframes', count: 48 },
    { id: '30days', label: '30 Days', count: 8 },
    { id: '60days', label: '60 Days', count: 15 },
    { id: '90days', label: '90+ Days', count: 25 }
  ];

  return (
    <div className="bg-card rounded-lg p-6 shadow-soft">
      <div className="flex items-center gap-2 mb-6">
        <Icon name="FunnelIcon" size={20} className="text-primary" />
        <h3 className="font-headline text-lg font-semibold text-foreground">Filter Results</h3>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block font-body text-sm font-medium text-foreground mb-3">
            Skin Concern
          </label>
          <div className="space-y-2">
            {concerns.map((concern) => (
              <button
                key={concern.id}
                onClick={() => onConcernChange(concern.id)}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-md font-body text-sm transition-all duration-300 ${
                  selectedConcern === concern.id
                    ? 'bg-primary text-primary-foreground shadow-soft'
                    : 'bg-secondary text-foreground hover:bg-secondary/70'
                }`}
              >
                <span>{concern.label}</span>
                <span className={`text-xs ${
                  selectedConcern === concern.id ? 'opacity-90' : 'opacity-60'
                }`}>
                  {concern.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-border pt-6">
          <label className="block font-body text-sm font-medium text-foreground mb-3">
            Skin Type
          </label>
          <div className="space-y-2">
            {skinTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => onSkinTypeChange(type.id)}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-md font-body text-sm transition-all duration-300 ${
                  selectedSkinType === type.id
                    ? 'bg-primary text-primary-foreground shadow-soft'
                    : 'bg-secondary text-foreground hover:bg-secondary/70'
                }`}
              >
                <span>{type.label}</span>
                <span className={`text-xs ${
                  selectedSkinType === type.id ? 'opacity-90' : 'opacity-60'
                }`}>
                  {type.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-border pt-6">
          <label className="block font-body text-sm font-medium text-foreground mb-3">
            Timeframe
          </label>
          <div className="space-y-2">
            {timeframes.map((timeframe) => (
              <button
                key={timeframe.id}
                onClick={() => onTimeframeChange(timeframe.id)}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-md font-body text-sm transition-all duration-300 ${
                  selectedTimeframe === timeframe.id
                    ? 'bg-primary text-primary-foreground shadow-soft'
                    : 'bg-secondary text-foreground hover:bg-secondary/70'
                }`}
              >
                <span>{timeframe.label}</span>
                <span className={`text-xs ${
                  selectedTimeframe === timeframe.id ? 'opacity-90' : 'opacity-60'
                }`}>
                  {timeframe.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;