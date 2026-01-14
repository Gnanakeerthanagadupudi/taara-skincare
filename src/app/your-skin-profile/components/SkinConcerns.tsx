import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface SkinConcern {
  id: number;
  name: string;
  severity: 'low' | 'medium' | 'high';
  trend: 'improving' | 'stable' | 'worsening';
  description: string;
}

interface SkinConcernsProps {
  concerns: SkinConcern[];
  onViewDetails: (concernId: number) => void;
}

const SkinConcerns = ({ concerns, onViewDetails }: SkinConcernsProps) => {
  const getSeverityColor = (severity: string) => {
    if (severity === 'low') return 'bg-success/10 text-success';
    if (severity === 'medium') return 'bg-warning/10 text-warning';
    return 'bg-error/10 text-error';
  };

  const getTrendIcon = (trend: string) => {
    if (trend === 'improving') return 'ArrowTrendingUpIcon';
    if (trend === 'stable') return 'MinusIcon';
    return 'ArrowTrendingDownIcon';
  };

  const getTrendColor = (trend: string) => {
    if (trend === 'improving') return 'text-success';
    if (trend === 'stable') return 'text-muted-foreground';
    return 'text-error';
  };

  return (
    <div className="bg-card rounded-lg shadow-soft p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-headline font-semibold text-foreground">Active Skin Concerns</h2>
        <span className="text-sm text-muted-foreground">{concerns.length} concerns tracked</span>
      </div>
      
      <div className="space-y-4">
        {concerns.map((concern) => (
          <div
            key={concern.id}
            className="border border-border rounded-lg p-4 hover:shadow-soft transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-base font-body font-medium text-foreground">{concern.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(concern.severity)}`}>
                    {concern.severity}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{concern.description}</p>
              </div>
              <Icon 
                name={getTrendIcon(concern.trend)} 
                size={20} 
                className={getTrendColor(concern.trend)} 
              />
            </div>
            
            <button
              onClick={() => onViewDetails(concern.id)}
              className="text-sm text-primary hover:text-primary/80 font-medium transition-colors duration-300"
            >
              View recommendations →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkinConcerns;