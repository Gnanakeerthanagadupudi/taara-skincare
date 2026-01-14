import React from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface AnalysisMetric {
  label: string;
  value: string;
  status: 'good' | 'warning' | 'attention';
  icon: string;
}

interface AnalysisPreviewProps {
  photoUrl: string;
  metrics: AnalysisMetric[];
  isAnalyzing: boolean;
}

const AnalysisPreview = ({ photoUrl, metrics, isAnalyzing }: AnalysisPreviewProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good':
        return 'text-success bg-success/10';
      case 'warning':
        return 'text-warning bg-warning/10';
      case 'attention':
        return 'text-error bg-error/10';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div className="bg-card rounded-lg overflow-hidden shadow-soft">
      <div className="p-6 border-b border-border">
        <h3 className="font-headline text-xl font-semibold text-foreground mb-2">
          AI Analysis in Progress
        </h3>
        <p className="text-sm font-body text-muted-foreground">
          Our advanced algorithms are analyzing your skin characteristics
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 p-6">
        <div className="relative rounded-lg overflow-hidden">
          <AppImage
            src={photoUrl}
            alt="Skin analysis photo being processed by AI showing facial features in optimal lighting"
            className="w-full aspect-square object-cover"
          />
          {isAnalyzing && (
            <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                <p className="text-sm font-body font-medium text-primary">Analyzing...</p>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <h4 className="font-body text-sm font-semibold text-foreground uppercase tracking-wide">
            Detected Characteristics
          </h4>
          
          {metrics.map((metric, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg ${getStatusColor(metric.status)} transition-all duration-300`}
            >
              <div className="flex items-center gap-3 mb-2">
                <Icon name={metric.icon as any} size={20} variant="solid" />
                <span className="font-body text-sm font-semibold">{metric.label}</span>
              </div>
              <p className="text-sm font-body ml-8">{metric.value}</p>
            </div>
          ))}

          {isAnalyzing && (
            <div className="p-4 bg-accent/5 rounded-lg border border-accent/20">
              <div className="flex items-start gap-3">
                <Icon name="SparklesIcon" size={20} className="text-accent flex-shrink-0 mt-1" />
                <div>
                  <h5 className="font-body text-sm font-semibold text-accent mb-1">
                    Deep Analysis Active
                  </h5>
                  <p className="text-xs font-body text-foreground">
                    Processing texture patterns, tone variations, and skin health indicators
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AnalysisPreview;