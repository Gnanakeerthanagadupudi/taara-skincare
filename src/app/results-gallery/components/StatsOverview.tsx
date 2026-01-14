import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface StatItem {
  label: string;
  value: string;
  icon: string;
  trend?: string;
}

const StatsOverview = () => {
  const stats: StatItem[] = [
    {
      label: 'Success Rate',
      value: '94.2%',
      icon: 'ChartBarIcon',
      trend: '+2.3% this month'
    },
    {
      label: 'Average Improvement',
      value: '68%',
      icon: 'ArrowTrendingUpIcon',
      trend: 'Visible results'
    },
    {
      label: 'User Satisfaction',
      value: '4.8/5',
      icon: 'StarIcon',
      trend: 'Based on 1,247 reviews'
    },
    {
      label: 'Active Journeys',
      value: '2,341',
      icon: 'UsersIcon',
      trend: '+156 this week'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-card rounded-lg p-6 shadow-soft hover:shadow-warm transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name={stat.icon as any} size={24} className="text-primary" />
            </div>
          </div>
          <div className="mb-2">
            <div className="font-headline text-3xl font-semibold text-foreground mb-1">
              {stat.value}
            </div>
            <div className="font-body text-sm text-muted-foreground">
              {stat.label}
            </div>
          </div>
          {stat.trend && (
            <div className="flex items-center gap-1.5 text-xs text-success font-body">
              <Icon name="ArrowUpIcon" size={14} />
              <span>{stat.trend}</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default StatsOverview;