'use client';

import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import DiagnosticStep from './DiagnosticStep';
import ProgressIndicator from './ProgressIndicator';
import PhotoCapture from './PhotoCapture';
import AnalysisPreview from './AnalysisPreview';
import EducationalOverlay from './EducationalOverlay';
import SecurityBadge from './SecurityBadge';

interface DiagnosticStep {
  id: number;
  title: string;
  description: string;
  icon: string;
}

interface AnalysisMetric {
  label: string;
  value: string;
  status: 'good' | 'warning' | 'attention';
  icon: string;
}

interface EducationalContent {
  title: string;
  content: string;
  scientificBasis: string;
}

const DiagnosticInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [capturedPhotos, setCapturedPhotos] = useState<{ [key: string]: string }>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showEducationalOverlay, setShowEducationalOverlay] = useState(false);
  const [currentEducationalContent, setCurrentEducationalContent] = useState<EducationalContent | null>(null);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const diagnosticSteps: DiagnosticStep[] = [
    {
      id: 1,
      title: 'Skin Questionnaire',
      description: 'Tell us about your skin concerns and current routine',
      icon: 'DocumentTextIcon'
    },
    {
      id: 2,
      title: 'Front Face Photo',
      description: 'Capture a clear photo of your face in good lighting',
      icon: 'CameraIcon'
    },
    {
      id: 3,
      title: 'Close-up Analysis',
      description: 'Detailed texture and pore analysis',
      icon: 'MagnifyingGlassIcon'
    },
    {
      id: 4,
      title: 'Side Profile',
      description: 'Capture your side profile for comprehensive analysis',
      icon: 'UserCircleIcon'
    },
    {
      id: 5,
      title: 'AI Analysis',
      description: 'Our AI processes your photos and creates your profile',
      icon: 'SparklesIcon'
    }
  ];

  const stepLabels = ['Info', 'Front', 'Detail', 'Side', 'Analysis'];

  const securityFeatures = [
    {
      title: 'HIPAA Compliant',
      description: 'Your data is protected under healthcare privacy standards',
      icon: 'ShieldCheckIcon'
    },
    {
      title: 'Encrypted Storage',
      description: 'All photos are encrypted and securely stored',
      icon: 'LockClosedIcon'
    },
    {
      title: 'Private Analysis',
      description: 'Your skin data is never shared without permission',
      icon: 'EyeSlashIcon'
    }
  ];

  const educationalTopics: { [key: number]: EducationalContent } = {
    2: {
      title: 'Why Front Face Photos Matter',
      content: 'Front-facing photos allow our AI to analyze overall skin tone, texture distribution, and symmetry patterns. This comprehensive view helps identify concerns that might not be visible in close-up shots, such as uneven pigmentation or redness patterns across different facial zones.',
      scientificBasis: 'Dermatological research shows that analyzing facial symmetry and zone-specific characteristics provides crucial insights into skin health. Our AI uses computer vision algorithms trained on thousands of dermatologist-verified images to detect subtle patterns that indicate various skin conditions.'
    },
    3: {
      title: 'Understanding Skin Texture Analysis',
      content: 'Close-up photos reveal microscopic details about your skin\'s surface texture, pore size, and fine lines. This level of detail is essential for understanding your skin\'s true condition beyond what\'s visible to the naked eye.',
      scientificBasis: 'High-resolution texture analysis uses advanced image processing to measure pore diameter, skin roughness indices, and microrelief patterns. These measurements correlate with skin barrier function and hydration levels, providing objective data for personalized recommendations.'
    },
    4: {
      title: 'Side Profile Importance',
      content: 'Side profile photos help analyze skin elasticity, jawline definition, and the three-dimensional structure of your face. This perspective reveals information about skin firmness and aging patterns that aren\'t visible from the front.',
      scientificBasis: 'Three-dimensional facial analysis is a standard practice in dermatology for assessing skin laxity and volume loss. Our AI measures angles and contours to evaluate skin support structures and predict how your skin will respond to different treatment approaches.'
    }
  };

  const mockAnalysisMetrics: AnalysisMetric[] = [
    {
      label: 'Skin Type',
      value: 'Combination with T-zone oiliness',
      status: 'good',
      icon: 'BeakerIcon'
    },
    {
      label: 'Hydration Level',
      value: 'Moderate - Could benefit from increased moisture',
      status: 'warning',
      icon: 'SparklesIcon'
    },
    {
      label: 'Texture Quality',
      value: 'Smooth with minor pore visibility',
      status: 'good',
      icon: 'CheckCircleIcon'
    },
    {
      label: 'Pigmentation',
      value: 'Slight uneven tone detected in cheek area',
      status: 'attention',
      icon: 'ExclamationCircleIcon'
    }
  ];

  const handlePhotoCapture = (photoData: string) => {
    if (!isHydrated) return;

    const photoKey = `step${currentStep}`;
    setCapturedPhotos(prev => ({ ...prev, [photoKey]: photoData }));
    
    setCompletedSteps(prev => [...prev, currentStep]);
    
    if (currentStep < 5) {
      setTimeout(() => {
        setCurrentStep(currentStep + 1);
      }, 500);
    } else {
      setIsAnalyzing(true);
      setTimeout(() => {
        setIsAnalyzing(false);
      }, 3000);
    }
  };

  const handleStepClick = (stepId: number) => {
    if (completedSteps.includes(stepId - 1) || stepId === 1) {
      setCurrentStep(stepId);
    }
  };

  const showEducationalContent = (stepId: number) => {
    if (educationalTopics[stepId]) {
      setCurrentEducationalContent(educationalTopics[stepId]);
      setShowEducationalOverlay(true);
    }
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse space-y-8">
            <div className="h-12 bg-muted rounded w-1/3" />
            <div className="h-64 bg-muted rounded" />
            <div className="h-96 bg-muted rounded" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="bg-card rounded-lg p-6 shadow-soft">
        <ProgressIndicator
          currentStep={currentStep}
          totalSteps={5}
          stepLabels={stepLabels}
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-card rounded-lg p-6 shadow-soft">
            <h3 className="font-headline text-lg font-semibold text-foreground mb-4">
              Diagnostic Steps
            </h3>
            <div className="space-y-3">
              {diagnosticSteps.map((step) => (
                <div
                  key={step.id}
                  onClick={() => handleStepClick(step.id)}
                  className={completedSteps.includes(step.id - 1) || step.id === 1 ? 'cursor-pointer' : 'cursor-not-allowed'}
                >
                  <DiagnosticStep
                    stepNumber={step.id}
                    title={step.title}
                    description={step.description}
                    isActive={currentStep === step.id}
                    isCompleted={completedSteps.includes(step.id)}
                    icon={step.icon}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card rounded-lg p-6 shadow-soft">
            <div className="flex items-center gap-2 mb-4">
              <Icon name="InformationCircleIcon" size={20} className="text-accent" />
              <h3 className="font-headline text-lg font-semibold text-foreground">
                Data Security
              </h3>
            </div>
            <div className="space-y-3">
              {securityFeatures.map((feature, index) => (
                <SecurityBadge
                  key={index}
                  title={feature.title}
                  description={feature.description}
                  icon={feature.icon}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          {currentStep === 1 && (
            <div className="bg-card rounded-lg p-8 shadow-soft">
              <div className="max-w-2xl mx-auto">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon name="DocumentTextIcon" size={32} className="text-primary" />
                  </div>
                  <h2 className="font-headline text-3xl font-semibold text-foreground mb-3">
                    Tell Us About Your Skin
                  </h2>
                  <p className="text-base font-body text-muted-foreground">
                    This information helps us provide more accurate analysis and recommendations
                  </p>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-body font-semibold text-foreground mb-2">
                      What are your primary skin concerns?
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {['Acne', 'Dryness', 'Oiliness', 'Aging', 'Sensitivity', 'Pigmentation'].map((concern) => (
                        <button
                          key={concern}
                          className="p-3 border border-border rounded-lg text-sm font-body text-foreground hover:border-primary hover:bg-secondary transition-all duration-300"
                        >
                          {concern}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-body font-semibold text-foreground mb-2">
                      How would you describe your skin type?
                    </label>
                    <select className="w-full p-3 border border-border rounded-lg font-body text-foreground bg-card focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300">
                      <option>Select your skin type</option>
                      <option>Oily</option>
                      <option>Dry</option>
                      <option>Combination</option>
                      <option>Normal</option>
                      <option>Sensitive</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-body font-semibold text-foreground mb-2">
                      Do you have any known skin allergies?
                    </label>
                    <textarea
                      rows={3}
                      placeholder="List any ingredients or products that cause reactions..."
                      className="w-full p-3 border border-border rounded-lg font-body text-foreground bg-card focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 resize-none"
                    />
                  </div>

                  <button
                    onClick={() => {
                      setCompletedSteps([1]);
                      setCurrentStep(2);
                    }}
                    className="w-full px-6 py-4 bg-primary text-primary-foreground rounded-lg font-body font-medium shadow-soft hover:shadow-warm transition-all duration-300 hover:-translate-y-0.5"
                  >
                    Continue to Photo Capture
                  </button>
                </div>
              </div>
            </div>
          )}

          {(currentStep === 2 || currentStep === 3 || currentStep === 4) && (
            <div className="space-y-4">
              <div className="bg-accent/5 rounded-lg p-4 border border-accent/20">
                <div className="flex items-start gap-3">
                  <Icon name="LightBulbIcon" size={20} className="text-accent flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <h4 className="font-body text-sm font-semibold text-accent mb-1">
                      Why This Step Matters
                    </h4>
                    <p className="text-xs font-body text-foreground mb-2">
                      {educationalTopics[currentStep]?.content.substring(0, 150)}...
                    </p>
                    <button
                      onClick={() => showEducationalContent(currentStep)}
                      className="text-xs font-body font-medium text-accent hover:underline"
                    >
                      Learn More About The Science
                    </button>
                  </div>
                </div>
              </div>

              <PhotoCapture
                onPhotoCapture={handlePhotoCapture}
                captureType={currentStep === 2 ? 'face' : currentStep === 3 ? 'closeup' : 'side'}
              />
            </div>
          )}

          {currentStep === 5 && (
            <div className="space-y-6">
              {capturedPhotos.step2 && (
                <AnalysisPreview
                  photoUrl={capturedPhotos.step2}
                  metrics={mockAnalysisMetrics}
                  isAnalyzing={isAnalyzing}
                />
              )}

              {!isAnalyzing && (
                <div className="bg-card rounded-lg p-8 text-center shadow-soft">
                  <div className="w-20 h-20 mx-auto mb-4 bg-success/10 rounded-full flex items-center justify-center">
                    <Icon name="CheckCircleIcon" size={40} className="text-success" />
                  </div>
                  <h3 className="font-headline text-2xl font-semibold text-foreground mb-3">
                    Analysis Complete!
                  </h3>
                  <p className="text-base font-body text-muted-foreground mb-6 max-w-md mx-auto">
                    Your personalized skin profile is ready. View your detailed results and get customized recommendations.
                  </p>
                  <button
                    onClick={() => {
                      if (typeof window !== 'undefined') {
                        window.location.href = '/your-skin-profile';
                      }
                    }}
                    className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-body font-medium shadow-soft hover:shadow-warm transition-all duration-300 hover:-translate-y-0.5"
                  >
                    View Your Skin Profile
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {currentEducationalContent && (
        <EducationalOverlay
          title={currentEducationalContent.title}
          content={currentEducationalContent.content}
          scientificBasis={currentEducationalContent.scientificBasis}
          isVisible={showEducationalOverlay}
          onClose={() => setShowEducationalOverlay(false)}
        />
      )}
    </div>
  );
};

export default DiagnosticInteractive;