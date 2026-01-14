import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface NutritionRecommendation {
  id: number;
  nutrient: string;
  benefit: string;
  sources: string[];
  icon: string;
}

interface NutritionInsightsProps {
  recommendations: NutritionRecommendation[];
  onViewMealPlan: () => void;
}

const NutritionInsights = ({ recommendations, onViewMealPlan }: NutritionInsightsProps) => {
  return (
    <div className="bg-card rounded-lg shadow-soft p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-headline font-semibold text-foreground">Nutrition for Your Skin</h2>
        <button
          onClick={onViewMealPlan}
          className="text-sm text-primary hover:text-primary/80 font-medium transition-colors duration-300"
        >
          View meal plan →
        </button>
      </div>
      
      <div className="space-y-4">
        {recommendations.map((rec) => (
          <div
            key={rec.id}
            className="border border-border rounded-lg p-4 hover:shadow-soft transition-all duration-300"
          >
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                <Icon name={rec.icon as any} size={20} className="text-accent" />
              </div>
              
              <div className="flex-1">
                <h3 className="text-base font-body font-medium text-foreground mb-1">{rec.nutrient}</h3>
                <p className="text-sm text-muted-foreground">{rec.benefit}</p>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {rec.sources.map((source, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-secondary text-foreground text-xs rounded-full"
                >
                  {source}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NutritionInsights;