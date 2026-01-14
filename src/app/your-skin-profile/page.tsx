'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/common/Header';
import ProfileInteractive from './components/ProfileInteractive';
import { useAuth } from '@/contexts/AuthContext';

export default function YourSkinProfilePage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();

  // Protect the route - redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  // Show loading state while checking auth
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-24 pb-16 flex items-center justify-center">
          <div className="animate-pulse text-muted-foreground">Loading...</div>
        </div>
      </div>
    );
  }

  // Don't render if not authenticated (will redirect)
  if (!isAuthenticated || !user) {
    return null;
  }

  // Use user data from auth context instead of hardcoded data
  const profileData = {
    userName: user.userName,
    userImage: user.userImage,
    userImageAlt: user.userImageAlt,
    skinType: user.skinType,
    lastAnalysis: user.lastAnalysis,
    healthScore: user.healthScore,
    scoreTrend: user.scoreTrend,
    lastUpdated: user.lastUpdated,
    progressData: user.progressData,
    concerns: user.concerns,
    products: user.products,
    morningRoutine: user.morningRoutine,
    eveningRoutine: user.eveningRoutine,
    nutritionRecommendations: user.nutritionRecommendations,
    nextCheckInDate: user.nextCheckInDate,
    daysUntilCheckIn: user.daysUntilCheckIn,
    quickStats: user.quickStats,
    notificationSettings: user.notificationSettings
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProfileInteractive initialData={profileData} />
        </div>
      </main>
    </div>
  );
}
