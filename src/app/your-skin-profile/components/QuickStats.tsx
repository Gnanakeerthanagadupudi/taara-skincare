import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface Stat {
  id: number;
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'stable';
  icon: string;
}

interface QuickStatsProps {
  stats: Stat[];
}

const QuickStats = ({ stats }: QuickStatsProps) => {
  const getTrendColor = (trend: string) => {
    if (trend === 'up') return 'text-success';
    if (trend === 'down') return 'text-error';
    return 'text-muted-foreground';
  };

  const getTrendIcon = (trend: string) => {
    if (trend === 'up') return 'ArrowUpIcon';
    if (trend === 'down') return 'ArrowDownIcon';
    return 'MinusIcon';
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.id}
          className="bg-card rounded-lg shadow-soft p-4 hover:shadow-warm transition-all duration-300"
        >
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Icon name={stat.icon as any} size={20} className="text-primary" />
            </div>
            <div className={`flex items-center gap-1 ${getTrendColor(stat.trend)}`}>
              <Icon name={getTrendIcon(stat.trend) as any} size={14} />
              <span className="text-xs font-medium">{stat.change}</span>
            </div>
          </div>
          
          <div className="text-2xl font-headline font-bold text-foreground mb-1">{stat.value}</div>
          <div className="text-sm text-muted-foreground">{stat.label}</div>
        </div>
      ))}
    </div>
  );
};

export default QuickStats;