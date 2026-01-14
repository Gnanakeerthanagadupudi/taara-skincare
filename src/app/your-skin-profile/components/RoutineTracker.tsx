import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface RoutineStep {
  id: number;
  name: string;
  time: string;
  completed: boolean;
  category: 'morning' | 'evening';
}

interface RoutineTrackerProps {
  morningSteps: RoutineStep[];
  eveningSteps: RoutineStep[];
  onToggleStep: (stepId: number) => void;
}

const RoutineTracker = ({ morningSteps, eveningSteps, onToggleStep }: RoutineTrackerProps) => {
  const calculateCompletion = (steps: RoutineStep[]) => {
    const completed = steps.filter(step => step.completed).length;
    return Math.round((completed / steps.length) * 100);
  };

  const morningCompletion = calculateCompletion(morningSteps);
  const eveningCompletion = calculateCompletion(eveningSteps);

  const renderRoutineSection = (title: string, steps: RoutineStep[], completion: number, icon: string) => (
    <div className="mb-6 last:mb-0">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Icon name={icon as any} size={20} className="text-accent" />
          <h3 className="text-base font-body font-medium text-foreground">{title}</h3>
        </div>
        <span className="text-sm text-muted-foreground">{completion}% complete</span>
      </div>
      
      <div className="w-full h-2 bg-secondary rounded-full overflow-hidden mb-4">
        <div
          className="h-full bg-accent transition-all duration-500"
          style={{ width: `${completion}%` }}
        ></div>
      </div>
      
      <div className="space-y-2">
        {steps.map((step) => (
          <div
            key={step.id}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary/50 transition-colors duration-300 cursor-pointer"
            onClick={() => onToggleStep(step.id)}
          >
            <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-300 ${
              step.completed ? 'bg-accent border-accent' : 'border-border'
            }`}>
              {step.completed && <Icon name="CheckIcon" size={14} className="text-white" />}
            </div>
            
            <div className="flex-1">
              <p className={`text-sm font-body ${step.completed ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
                {step.name}
              </p>
            </div>
            
            <span className="text-xs text-muted-foreground">{step.time}</span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="bg-card rounded-lg shadow-soft p-6">
      <h2 className="text-lg font-headline font-semibold text-foreground mb-6">Today's Routine</h2>
      
      {renderRoutineSection('Morning Routine', morningSteps, morningCompletion, 'SunIcon')}
      {renderRoutineSection('Evening Routine', eveningSteps, eveningCompletion, 'MoonIcon')}
    </div>
  );
};

export default RoutineTracker;