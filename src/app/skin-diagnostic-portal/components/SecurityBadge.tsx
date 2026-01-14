import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface SecurityBadgeProps {
  title: string;
  description: string;
  icon: string;
}

const SecurityBadge = ({ title, description, icon }: SecurityBadgeProps) => {
  return (
    <div className="flex items-start gap-3 p-4 bg-card rounded-lg border border-border">
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
        <Icon name={icon as any} size={20} variant="solid" className="text-accent" />
      </div>
      <div className="flex-1">
        <h4 className="font-body text-sm font-semibold text-foreground mb-1">{title}</h4>
        <p className="text-xs font-body text-muted-foreground">{description}</p>
      </div>
    </div>
  );
};

export default SecurityBadge;