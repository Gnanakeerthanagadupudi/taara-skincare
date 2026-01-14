import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface DiagnosticStepProps {
  stepNumber: number;
  title: string;
  description: string;
  isActive: boolean;
  isCompleted: boolean;
  icon: string;
}

const DiagnosticStep = ({ stepNumber, title, description, isActive, isCompleted, icon }: DiagnosticStepProps) => {
  return (
    <div className={`flex items-start gap-4 p-4 rounded-lg transition-all duration-300 ${
      isActive ? 'bg-secondary shadow-soft' : isCompleted ? 'bg-muted/50' : 'bg-card'
    }`}>
      <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
        isCompleted ? 'bg-success text-success-foreground' : 
        isActive ? 'bg-primary text-primary-foreground': 'bg-muted text-muted-foreground'
      }`}>
        {isCompleted ? (
          <Icon name="CheckIcon" size={24} variant="solid" />
        ) : (
          <Icon name={icon as any} size={24} variant={isActive ? 'solid' : 'outline'} />
        )}
      </div>
      
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className={`text-xs font-body font-medium ${
            isActive ? 'text-primary' : isCompleted ? 'text-success' : 'text-muted-foreground'
          }`}>
            Step {stepNumber}
          </span>
          {isCompleted && (
            <span className="text-xs font-body text-success">Completed</span>
          )}
        </div>
        <h3 className={`font-headline text-lg font-semibold mb-1 ${
          isActive ? 'text-foreground' : isCompleted ? 'text-foreground' : 'text-muted-foreground'
        }`}>
          {title}
        </h3>
        <p className={`text-sm font-body ${
          isActive ? 'text-foreground' : 'text-muted-foreground'
        }`}>
          {description}
        </p>
      </div>
    </div>
  );
};

export default DiagnosticStep;