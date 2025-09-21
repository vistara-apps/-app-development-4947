import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Zap } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-surface shadow-card px-4 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center glow-effect">
            <span className="text-lg font-bold text-white">T</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-text-primary">SolTippy</h1>
            <p className="text-sm text-text-secondary">Tip on every engagement</p>
          </div>
        </div>
        
        <div className="scale-75">
          <ConnectButton showBalance={false} />
        </div>
      </div>
    </header>
  );
};

export default Header;