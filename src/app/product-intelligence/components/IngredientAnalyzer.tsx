'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface IngredientInfo {
  name: string;
  purpose: string;
  benefits: string[];
  concerns: string[];
  safetyRating: number;
}

interface IngredientAnalyzerProps {
  onAnalyze: (ingredient: string) => void;
}

const IngredientAnalyzer = ({ onAnalyze }: IngredientAnalyzerProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [analyzedIngredient, setAnalyzedIngredient] = useState<IngredientInfo | null>(null);

  const mockIngredients: Record<string, IngredientInfo> = {
    'hyaluronic acid': {
      name: 'Hyaluronic Acid',
      purpose: 'Hydration & Moisture Retention',
      benefits: [
        'Holds up to 1000x its weight in water',
        'Plumps and hydrates skin',
        'Reduces appearance of fine lines',
        'Suitable for all skin types',
      ],
      concerns: [],
      safetyRating: 5,
    },
    'niacinamide': {
      name: 'Niacinamide (Vitamin B3)',
      purpose: 'Multi-functional Active',
      benefits: [
        'Reduces inflammation and redness',
        'Minimizes pore appearance',
        'Regulates oil production',
        'Brightens skin tone',
      ],
      concerns: [],
      safetyRating: 5,
    },
    'retinol': {
      name: 'Retinol (Vitamin A)',
      purpose: 'Anti-aging & Cell Turnover',
      benefits: [
        'Stimulates collagen production',
        'Reduces fine lines and wrinkles',
        'Improves skin texture',
        'Treats acne and hyperpigmentation',
      ],
      concerns: ['May cause irritation', 'Requires sun protection', 'Not suitable during pregnancy'],
      safetyRating: 4,
    },
    'salicylic acid': {
      name: 'Salicylic Acid (BHA)',
      purpose: 'Exfoliation & Acne Treatment',
      benefits: [
        'Penetrates and unclogs pores',
        'Reduces acne and blackheads',
        'Anti-inflammatory properties',
        'Exfoliates dead skin cells',
      ],
      concerns: ['May cause dryness', 'Can increase sun sensitivity'],
      safetyRating: 4,
    },
  };

  const handleSearch = () => {
    const ingredient = searchTerm.toLowerCase().trim();
    if (mockIngredients[ingredient]) {
      setAnalyzedIngredient(mockIngredients[ingredient]);
      onAnalyze(ingredient);
    } else {
      setAnalyzedIngredient({
        name: searchTerm,
        purpose: 'Information Not Available',
        benefits: ['No data available for this ingredient'],
        concerns: ['Please consult with a dermatologist'],
        safetyRating: 0,
      });
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="bg-card rounded-lg shadow-soft p-6">
      <div className="flex items-center gap-2 mb-4">
        <Icon name="BeakerIcon" size={24} className="text-primary" />
        <h3 className="text-lg font-headline font-semibold text-foreground">
          Ingredient Analyzer
        </h3>
      </div>

      <p className="text-sm font-body text-muted-foreground mb-4">
        Search for any skincare ingredient to understand its benefits, concerns, and safety profile.
      </p>

      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="e.g., Hyaluronic Acid, Niacinamide, Retinol"
          className="flex-1 px-4 py-2 border border-border rounded-md font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <button
          onClick={handleSearch}
          className="px-6 py-2 bg-primary text-primary-foreground rounded-md font-body text-sm font-medium hover:shadow-soft transition-all duration-300"
        >
          Analyze
        </button>
      </div>

      {analyzedIngredient && (
        <div className="space-y-4 pt-4 border-t border-border">
          <div className="flex items-start justify-between">
            <div>
              <h4 className="text-base font-headline font-semibold text-foreground mb-1">
                {analyzedIngredient.name}
              </h4>
              <p className="text-sm font-body text-muted-foreground">
                {analyzedIngredient.purpose}
              </p>
            </div>
            {analyzedIngredient.safetyRating > 0 && (
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, index) => (
                  <Icon
                    key={index}
                    name="StarIcon"
                    size={16}
                    variant={index < analyzedIngredient.safetyRating ? 'solid' : 'outline'}
                    className={
                      index < analyzedIngredient.safetyRating ? 'text-success' : 'text-muted'
                    }
                  />
                ))}
              </div>
            )}
          </div>

          {analyzedIngredient.benefits.length > 0 && (
            <div>
              <h5 className="text-sm font-body font-semibold text-foreground mb-2 flex items-center gap-2">
                <Icon name="CheckCircleIcon" size={16} className="text-success" />
                Benefits
              </h5>
              <ul className="space-y-1">
                {analyzedIngredient.benefits.map((benefit, index) => (
                  <li key={index} className="text-sm font-body text-foreground pl-6">
                    • {benefit}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {analyzedIngredient.concerns.length > 0 && (
            <div>
              <h5 className="text-sm font-body font-semibold text-foreground mb-2 flex items-center gap-2">
                <Icon name="ExclamationTriangleIcon" size={16} className="text-warning" />
                Considerations
              </h5>
              <ul className="space-y-1">
                {analyzedIngredient.concerns.map((concern, index) => (
                  <li key={index} className="text-sm font-body text-foreground pl-6">
                    • {concern}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <div className="mt-6 pt-4 border-t border-border">
        <p className="text-xs font-body text-muted-foreground">
          Try searching: Hyaluronic Acid, Niacinamide, Retinol, Salicylic Acid
        </p>
      </div>
    </div>
  );
};

export default IngredientAnalyzer;