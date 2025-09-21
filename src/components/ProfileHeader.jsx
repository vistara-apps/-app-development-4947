import React from 'react';
import { useAccount } from 'wagmi';

const ProfileHeader = () => {
  const { address, isConnected } = useAccount();

  if (!isConnected) {
    return (
      <div className="bg-surface rounded-lg p-4 shadow-card">
        <div className="text-center">
          <p className="text-text-secondary">Connect your wallet to get started</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-lg p-4 shadow-card">
      <div className="flex items-center space-x-3">
        <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
          <span className="text-lg font-bold text-white">
            {address?.slice(0, 2).toUpperCase()}
          </span>
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-text-primary">Connected Wallet</h3>
          <p className="text-sm text-text-secondary">
            {address?.slice(0, 6)}...{address?.slice(-4)}
          </p>
        </div>
        <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
      </div>
    </div>
  );
};

export default ProfileHeader;