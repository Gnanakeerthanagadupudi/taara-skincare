'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface NotificationSetting {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
  icon: string;
}

interface NotificationPreferencesProps {
  settings: NotificationSetting[];
  onToggleSetting: (settingId: string) => void;
  onSavePreferences: () => void;
}

const NotificationPreferences = ({ settings, onToggleSetting, onSavePreferences }: NotificationPreferencesProps) => {
  return (
    <div className="bg-card rounded-lg shadow-soft p-6">
      <h2 className="text-lg font-headline font-semibold text-foreground mb-6">Notification Preferences</h2>
      
      <div className="space-y-4 mb-6">
        {settings.map((setting) => (
          <div
            key={setting.id}
            className="flex items-start gap-4 p-4 rounded-lg hover:bg-secondary/50 transition-colors duration-300"
          >
            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
              <Icon name={setting.icon as any} size={20} className="text-accent" />
            </div>
            
            <div className="flex-1">
              <h3 className="text-base font-body font-medium text-foreground mb-1">{setting.label}</h3>
              <p className="text-sm text-muted-foreground">{setting.description}</p>
            </div>
            
            <button
              onClick={() => onToggleSetting(setting.id)}
              className={`relative w-12 h-6 rounded-full transition-colors duration-300 flex-shrink-0 ${
                setting.enabled ? 'bg-accent' : 'bg-border'
              }`}
            >
              <div
                className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 ${
                  setting.enabled ? 'translate-x-7' : 'translate-x-1'
                }`}
              ></div>
            </button>
          </div>
        ))}
      </div>
      
      <button
        onClick={onSavePreferences}
        className="w-full px-4 py-2.5 bg-primary text-primary-foreground rounded-md font-body text-sm font-medium shadow-soft hover:shadow-warm transition-all duration-300 hover:-translate-y-0.5"
      >
        Save Preferences
      </button>
    </div>
  );
};

export default NotificationPreferences;