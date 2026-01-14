import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface EducationalOverlayProps {
  title: string;
  content: string;
  scientificBasis: string;
  isVisible: boolean;
  onClose: () => void;
}

const EducationalOverlay = ({ title, content, scientificBasis, isVisible, onClose }: EducationalOverlayProps) => {
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50 backdrop-blur-sm">
      <div className="bg-card rounded-lg shadow-elevated max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b border-border p-6 flex items-center justify-between">
          <h3 className="font-headline text-2xl font-semibold text-foreground">{title}</h3>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-secondary transition-colors duration-300"
            aria-label="Close overlay"
          >
            <Icon name="XMarkIcon" size={24} />
          </button>
        </div>
        
        <div className="p-6 space-y-6">
          <div>
            <h4 className="font-body text-sm font-semibold text-primary mb-2 uppercase tracking-wide">
              What This Means
            </h4>
            <p className="font-body text-base text-foreground leading-relaxed">{content}</p>
          </div>
          
          <div className="bg-accent/5 rounded-lg p-4 border border-accent/20">
            <div className="flex items-start gap-3">
              <Icon name="BeakerIcon" size={20} className="text-accent flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-body text-sm font-semibold text-accent mb-2">
                  Scientific Basis
                </h4>
                <p className="font-body text-sm text-foreground leading-relaxed">{scientificBasis}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EducationalOverlay;