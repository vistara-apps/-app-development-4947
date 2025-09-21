import React from 'react';
import ProfileHeader from './ProfileHeader';
import EngagementMetric from './EngagementMetric';
import PrimaryButton from './PrimaryButton';
import { TrendingUp, Zap, Users } from 'lucide-react';

const Dashboard = () => {
  const stats = {
    totalTipsSent: 24,
    totalAmount: 0.15,
    engagements: 156,
    creators: 8
  };

  return (
    <div className="space-y-6">
      <ProfileHeader />
      
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <h2 className="text-lg font-semibold text-text-primary mb-4">
          tip on retweets and likes
        </h2>
        
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center glow-effect">
              <span className="text-2xl font-bold text-white">T</span>
            </div>
            <div className="absolute inset-0 border-2 border-accent rounded-full animate-pulse"></div>
          </div>
        </div>
        
        <PrimaryButton variant="active" className="w-full mb-4">
          tip now
        </PrimaryButton>
        
        <div className="grid grid-cols-2 gap-4">
          <EngagementMetric 
            variant="likes"
            label="Likes"
            value={stats.engagements}
            icon={<Zap size={16} />}
          />
          <EngagementMetric 
            variant="recasts"
            label="Tips Sent"
            value={stats.totalTipsSent}
            icon={<TrendingUp size={16} />}
          />
        </div>
      </div>

      <div className="bg-surface rounded-lg p-4 shadow-card">
        <h3 className="text-md font-semibold text-text-primary mb-3">Quick Stats</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-accent">{stats.totalAmount} SOL</div>
            <div className="text-sm text-text-secondary">Total Tipped</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{stats.creators}</div>
            <div className="text-sm text-text-secondary">Creators Supported</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;