'use client';

import React, { useState, useEffect } from 'react';
import ProfileHeader from './ProfileHeader';
import SkinHealthScore from './SkinHealthScore';
import ProgressChart from './ProgressChart';
import SkinConcerns from './SkinConcerns';
import RecommendedProducts from './RecommendedProducts';
import RoutineTracker from './RoutineTracker';
import NutritionInsights from './NutritionInsights';
import UpcomingCheckIn from './UpcomingCheckIn';
import QuickStats from './QuickStats';
import NotificationPreferences from './NotificationPreferences';

interface ProfileData {
  userName: string;
  userImage: string;
  userImageAlt: string;
  skinType: string;
  lastAnalysis: string;
  healthScore: number;
  scoreTrend: 'up' | 'down' | 'stable';
  lastUpdated: string;
  progressData: Array<{
    date: string;
    score: number;
    hydration: number;
    texture: number;
  }>;
  concerns: Array<{
    id: number;
    name: string;
    severity: 'low' | 'medium' | 'high';
    trend: 'improving' | 'stable' | 'worsening';
    description: string;
  }>;
  products: Array<{
    id: number;
    name: string;
    brand: string;
    category: string;
    image: string;
    imageAlt: string;
    matchScore: number;
    price: string;
    keyIngredients: string[];
  }>;
  morningRoutine: Array<{
    id: number;
    name: string;
    time: string;
    completed: boolean;
    category: 'morning' | 'evening';
  }>;
  eveningRoutine: Array<{
    id: number;
    name: string;
    time: string;
    completed: boolean;
    category: 'morning' | 'evening';
  }>;
  nutritionRecommendations: Array<{
    id: number;
    nutrient: string;
    benefit: string;
    sources: string[];
    icon: string;
  }>;
  nextCheckInDate: string;
  daysUntilCheckIn: number;
  quickStats: Array<{
    id: number;
    label: string;
    value: string;
    change: string;
    trend: 'up' | 'down' | 'stable';
    icon: string;
  }>;
  notificationSettings: Array<{
    id: string;
    label: string;
    description: string;
    enabled: boolean;
    icon: string;
  }>;
}

interface ProfileInteractiveProps {
  initialData: ProfileData;
}

const ProfileInteractive = ({ initialData }: ProfileInteractiveProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [routineSteps, setRoutineSteps] = useState({
    morning: initialData.morningRoutine,
    evening: initialData.eveningRoutine
  });
  const [notificationSettings, setNotificationSettings] = useState(initialData.notificationSettings);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const handleEditProfile = () => {
    if (!isHydrated) return;
    alert('Edit profile functionality would open a modal or navigate to edit page');
  };

  const handleViewConcernDetails = (concernId: number) => {
    if (!isHydrated) return;
    alert(`Viewing details for concern ID: ${concernId}`);
  };

  const handleViewProduct = (productId: number) => {
    if (!isHydrated) return;
    alert(`Viewing product details for ID: ${productId}`);
  };

  const handleToggleRoutineStep = (stepId: number) => {
    if (!isHydrated) return;
    
    setRoutineSteps(prev => ({
      morning: prev.morning.map(step =>
        step.id === stepId ? { ...step, completed: !step.completed } : step
      ),
      evening: prev.evening.map(step =>
        step.id === stepId ? { ...step, completed: !step.completed } : step
      )
    }));
  };

  const handleViewMealPlan = () => {
    if (!isHydrated) return;
    alert('Opening personalized meal plan');
  };

  const handleScheduleCheckIn = () => {
    if (!isHydrated) return;
    alert('Opening check-in scheduler');
  };

  const handleStartEarlyCheckIn = () => {
    if (!isHydrated) return;
    alert('Starting early check-in process');
  };

  const handleToggleNotification = (settingId: string) => {
    if (!isHydrated) return;
    
    setNotificationSettings(prev =>
      prev.map(setting =>
        setting.id === settingId ? { ...setting, enabled: !setting.enabled } : setting
      )
    );
  };

  const handleSavePreferences = () => {
    if (!isHydrated) return;
    alert('Notification preferences saved successfully');
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-32 bg-card rounded-lg"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="h-64 bg-card rounded-lg"></div>
              <div className="h-64 bg-card rounded-lg lg:col-span-2"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <ProfileHeader
        userName={initialData.userName}
        userImage={initialData.userImage}
        userImageAlt={initialData.userImageAlt}
        skinType={initialData.skinType}
        lastAnalysis={initialData.lastAnalysis}
        onEditProfile={handleEditProfile}
      />

      <QuickStats stats={initialData.quickStats} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-6">
          <SkinHealthScore
            score={initialData.healthScore}
            trend={initialData.scoreTrend}
            lastUpdated={initialData.lastUpdated}
          />
          
          <UpcomingCheckIn
            nextCheckInDate={initialData.nextCheckInDate}
            daysUntilCheckIn={initialData.daysUntilCheckIn}
            onScheduleCheckIn={handleScheduleCheckIn}
            onStartEarlyCheckIn={handleStartEarlyCheckIn}
          />
        </div>

        <div className="lg:col-span-2">
          <ProgressChart data={initialData.progressData} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SkinConcerns
          concerns={initialData.concerns}
          onViewDetails={handleViewConcernDetails}
        />
        
        <RoutineTracker
          morningSteps={routineSteps.morning}
          eveningSteps={routineSteps.evening}
          onToggleStep={handleToggleRoutineStep}
        />
      </div>

      <RecommendedProducts
        products={initialData.products}
        onViewProduct={handleViewProduct}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <NutritionInsights
          recommendations={initialData.nutritionRecommendations}
          onViewMealPlan={handleViewMealPlan}
        />
        
        <NotificationPreferences
          settings={notificationSettings}
          onToggleSetting={handleToggleNotification}
          onSavePreferences={handleSavePreferences}
        />
      </div>
    </div>
  );
};

export default ProfileInteractive;