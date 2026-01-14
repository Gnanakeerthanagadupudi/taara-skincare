import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface CameraGuideProps {
  guideType: 'lighting' | 'positioning' | 'distance';
  status: 'good' | 'warning' | 'error';
  message: string;
}

const CameraGuide = ({ guideType, status, message }: CameraGuideProps) => {
  const getIcon = () => {
    switch (guideType) {
      case 'lighting':
        return 'LightBulbIcon';
      case 'positioning':
        return 'CameraIcon';
      case 'distance':
        return 'ArrowsPointingOutIcon';
      default:
        return 'InformationCircleIcon';
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'good':
        return 'text-success bg-success/10';
      case 'warning':
        return 'text-warning bg-warning/10';
      case 'error':
        return 'text-error bg-error/10';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div className={`flex items-center gap-3 p-3 rounded-lg ${getStatusColor()}`}>
      <Icon name={getIcon() as any} size={20} variant="solid" />
      <span className="text-sm font-body font-medium">{message}</span>
    </div>
  );
};

export default CameraGuide;