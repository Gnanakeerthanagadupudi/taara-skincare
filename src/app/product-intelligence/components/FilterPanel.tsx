'use client';

import React from 'react';


interface FilterOption {
  id: string;
  label: string;
  count: number;
}

interface FilterPanelProps {
  skinTypes: FilterOption[];
  concerns: FilterOption[];
  priceRanges: FilterOption[];
  selectedSkinTypes: string[];
  selectedConcerns: string[];
  selectedPriceRange: string;
  onSkinTypeChange: (skinType: string) => void;
  onConcernChange: (concern: string) => void;
  onPriceRangeChange: (range: string) => void;
  onClearFilters: () => void;
}

const FilterPanel = ({
  skinTypes,
  concerns,
  priceRanges,
  selectedSkinTypes,
  selectedConcerns,
  selectedPriceRange,
  onSkinTypeChange,
  onConcernChange,
  onPriceRangeChange,
  onClearFilters,
}: FilterPanelProps) => {
  const hasActiveFilters =
    selectedSkinTypes.length > 0 || selectedConcerns.length > 0 || selectedPriceRange !== '';

  return (
    <div className="bg-card rounded-lg shadow-soft p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-headline font-semibold text-foreground">Filters</h3>
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="text-sm font-body text-primary hover:text-accent transition-colors duration-300"
          >
            Clear All
          </button>
        )}
      </div>

      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-body font-semibold text-foreground mb-3">Skin Type</h4>
          <div className="space-y-2">
            {skinTypes.map((type) => (
              <label
                key={type.id}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={selectedSkinTypes.includes(type.id)}
                  onChange={() => onSkinTypeChange(type.id)}
                  className="w-4 h-4 rounded border-border text-primary focus:ring-2 focus:ring-primary focus:ring-offset-2"
                />
                <span className="text-sm font-body text-foreground group-hover:text-primary transition-colors duration-300">
                  {type.label}
                </span>
                <span className="text-xs font-body text-muted-foreground ml-auto">
                  ({type.count})
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-border">
          <h4 className="text-sm font-body font-semibold text-foreground mb-3">Skin Concerns</h4>
          <div className="space-y-2">
            {concerns.map((concern) => (
              <label
                key={concern.id}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={selectedConcerns.includes(concern.id)}
                  onChange={() => onConcernChange(concern.id)}
                  className="w-4 h-4 rounded border-border text-primary focus:ring-2 focus:ring-primary focus:ring-offset-2"
                />
                <span className="text-sm font-body text-foreground group-hover:text-primary transition-colors duration-300">
                  {concern.label}
                </span>
                <span className="text-xs font-body text-muted-foreground ml-auto">
                  ({concern.count})
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-border">
          <h4 className="text-sm font-body font-semibold text-foreground mb-3">Price Range</h4>
          <div className="space-y-2">
            {priceRanges.map((range) => (
              <label
                key={range.id}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <input
                  type="radio"
                  name="priceRange"
                  checked={selectedPriceRange === range.id}
                  onChange={() => onPriceRangeChange(range.id)}
                  className="w-4 h-4 border-border text-primary focus:ring-2 focus:ring-primary focus:ring-offset-2"
                />
                <span className="text-sm font-body text-foreground group-hover:text-primary transition-colors duration-300">
                  {range.label}
                </span>
                <span className="text-xs font-body text-muted-foreground ml-auto">
                  ({range.count})
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;