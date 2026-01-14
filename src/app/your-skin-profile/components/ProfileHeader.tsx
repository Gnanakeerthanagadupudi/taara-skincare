import React from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface ProfileHeaderProps {
  userName: string;
  userImage: string;
  userImageAlt: string;
  skinType: string;
  lastAnalysis: string;
  onEditProfile: () => void;
}

const ProfileHeader = ({ userName, userImage, userImageAlt, skinType, lastAnalysis, onEditProfile }: ProfileHeaderProps) => {
  return (
    <div className="bg-card rounded-lg shadow-soft p-6 mb-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
        <div className="relative">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-secondary">
            <AppImage
              src={userImage}
              alt={userImageAlt}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute bottom-0 right-0 w-6 h-6 bg-success rounded-full border-2 border-card"></div>
        </div>
        
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-headline font-semibold text-foreground mb-1">{userName}</h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Icon name="SparklesIcon" size={16} className="text-accent" />
                  <span>Skin Type: <span className="text-foreground font-medium">{skinType}</span></span>
                </div>
                <div className="flex items-center gap-2">
                  <Icon name="CalendarIcon" size={16} className="text-accent" />
                  <span>Last Analysis: <span className="text-foreground font-medium">{lastAnalysis}</span></span>
                </div>
              </div>
            </div>
            
            <button
              onClick={onEditProfile}
              className="flex items-center gap-2 px-4 py-2 bg-secondary text-foreground rounded-md font-body text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              <Icon name="PencilIcon" size={16} />
              <span>Edit Profile</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;