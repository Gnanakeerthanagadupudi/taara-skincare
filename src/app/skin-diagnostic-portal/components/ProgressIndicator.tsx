import React from 'react';

interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
  stepLabels: string[];
}

const ProgressIndicator = ({ currentStep, totalSteps, stepLabels }: ProgressIndicatorProps) => {
  const progressPercentage = (currentStep / totalSteps) * 100;

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-body font-medium text-foreground">
          Step {currentStep} of {totalSteps}
        </span>
        <span className="text-sm font-body text-muted-foreground">
          {Math.round(progressPercentage)}% Complete
        </span>
      </div>
      
      <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-primary transition-all duration-500 ease-out rounded-full"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
      
      <div className="flex items-center justify-between mt-4">
        {stepLabels.map((label, index) => (
          <div
            key={index}
            className={`flex-1 text-center ${
              index < currentStep ? 'opacity-100' : index === currentStep ? 'opacity-100' : 'opacity-40'
            }`}
          >
            <div className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center mb-2 transition-all duration-300 ${
              index < currentStep ? 'bg-success text-success-foreground' :
              index === currentStep ? 'bg-primary text-primary-foreground': 'bg-muted text-muted-foreground'
            }`}>
              {index + 1}
            </div>
            <span className="text-xs font-body">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressIndicator;