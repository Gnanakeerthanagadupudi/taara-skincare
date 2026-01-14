import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface UpcomingCheckInProps {
  nextCheckInDate: string;
  daysUntilCheckIn: number;
  onScheduleCheckIn: () => void;
  onStartEarlyCheckIn: () => void;
}

const UpcomingCheckIn = ({ nextCheckInDate, daysUntilCheckIn, onScheduleCheckIn, onStartEarlyCheckIn }: UpcomingCheckInProps) => {
  return (
    <div className="bg-gradient-to-br from-accent/10 to-primary/10 rounded-lg shadow-soft p-6 border border-accent/20">
      <div className="flex items-start gap-4 mb-6">
        <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
          <Icon name="CalendarDaysIcon" size={24} className="text-white" />
        </div>
        
        <div className="flex-1">
          <h2 className="text-lg font-headline font-semibold text-foreground mb-1">Next Check-In</h2>
          <p className="text-sm text-muted-foreground">
            Scheduled for <span className="font-medium text-foreground">{nextCheckInDate}</span>
          </p>
        </div>
      </div>
      
      <div className="bg-card rounded-lg p-4 mb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Icon name="ClockIcon" size={20} className="text-accent" />
            <span className="text-sm text-foreground">
              <span className="font-medium text-accent">{daysUntilCheckIn} days</span> until your next analysis
            </span>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={onStartEarlyCheckIn}
          className="flex-1 px-4 py-2.5 bg-accent text-white rounded-md font-body text-sm font-medium shadow-soft hover:shadow-warm transition-all duration-300 hover:-translate-y-0.5"
        >
          Start Check-In Now
        </button>
        <button
          onClick={onScheduleCheckIn}
          className="flex-1 px-4 py-2.5 bg-card text-foreground border border-border rounded-md font-body text-sm font-medium hover:bg-secondary transition-all duration-300"
        >
          Reschedule
        </button>
      </div>
    </div>
  );
};

export default UpcomingCheckIn;