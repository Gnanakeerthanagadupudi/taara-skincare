import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface SkinHealthScoreProps {
  score: number;
  trend: 'up' | 'down' | 'stable';
  lastUpdated: string;
}

const SkinHealthScore = ({ score, trend, lastUpdated }: SkinHealthScoreProps) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-error';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    return 'Needs Attention';
  };

  const getTrendIcon = () => {
    if (trend === 'up') return 'ArrowTrendingUpIcon';
    if (trend === 'down') return 'ArrowTrendingDownIcon';
    return 'MinusIcon';
  };

  const getTrendColor = () => {
    if (trend === 'up') return 'text-success';
    if (trend === 'down') return 'text-error';
    return 'text-muted-foreground';
  };

  return (
    <div className="bg-card rounded-lg shadow-soft p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-headline font-semibold text-foreground">Skin Health Score</h2>
        <Icon name={getTrendIcon()} size={20} className={getTrendColor()} />
      </div>
      
      <div className="flex items-end gap-4 mb-4">
        <div className={`text-5xl font-headline font-bold ${getScoreColor(score)}`}>
          {score}
        </div>
        <div className="text-2xl text-muted-foreground mb-2">/100</div>
      </div>
      
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-body text-muted-foreground">Status</span>
          <span className={`text-sm font-body font-medium ${getScoreColor(score)}`}>
            {getScoreLabel(score)}
          </span>
        </div>
        <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
          <div
            className={`h-full ${score >= 80 ? 'bg-success' : score >= 60 ? 'bg-warning' : 'bg-error'} transition-all duration-500`}
            style={{ width: `${score}%` }}
          ></div>
        </div>
      </div>
      
      <div className="text-xs text-muted-foreground">
        Last updated: {lastUpdated}
      </div>
    </div>
  );
};

export default SkinHealthScore;