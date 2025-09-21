import React, { useState } from 'react';
import TipConfigForm from './TipConfigForm';
import PrimaryButton from './PrimaryButton';
import { Settings, Save } from 'lucide-react';

const Configuration = () => {
  const [config, setConfig] = useState({
    defaultTipAmount: 0.001,
    likeWeight: 50,
    recastWeight: 50,
    isEnabled: true,
    autoTip: false
  });

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    // In a real app, this would save to backend/localStorage
    localStorage.setItem('soltippy-config', JSON.stringify(config));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleConfigChange = (updates) => {
    setConfig(prev => ({ ...prev, ...updates }));
  };

  return (
    <div className="space-y-6">
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <div className="flex items-center space-x-3 mb-6">
          <Settings size={24} className="text-accent" />
          <h2 className="text-xl font-semibold text-text-primary">
            Tipping Configuration
          </h2>
        </div>

        <TipConfigForm 
          config={config}
          onConfigChange={handleConfigChange}
        />

        <div className="mt-6">
          <PrimaryButton 
            variant={saved ? "inactive" : "active"}
            onClick={handleSave}
            className="w-full"
          >
            <div className="flex items-center justify-center space-x-2">
              <Save size={16} />
              <span>{saved ? 'Saved!' : 'Save Configuration'}</span>
            </div>
          </PrimaryButton>
        </div>
      </div>

      <div className="bg-surface rounded-lg p-4 shadow-card">
        <h3 className="font-semibold text-text-primary mb-2">Preview</h3>
        <div className="text-sm text-text-secondary space-y-1">
          <p>• Like: {((config.defaultTipAmount * config.likeWeight) / 100).toFixed(4)} SOL</p>
          <p>• Recast: {((config.defaultTipAmount * config.recastWeight) / 100).toFixed(4)} SOL</p>
          <p>• Auto-tipping: {config.autoTip ? 'Enabled' : 'Manual only'}</p>
        </div>
      </div>
    </div>
  );
};

export default Configuration;