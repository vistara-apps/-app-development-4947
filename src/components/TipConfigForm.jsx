import React from 'react';

const TipConfigForm = ({ config, onConfigChange }) => {
  const handleInputChange = (field, value) => {
    onConfigChange({ [field]: value });
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Default Tip Amount (SOL)
        </label>
        <input
          type="number"
          step="0.001"
          min="0.001"
          max="1"
          value={config.defaultTipAmount}
          onChange={(e) => handleInputChange('defaultTipAmount', parseFloat(e.target.value))}
          className="w-full px-3 py-2 bg-bg border border-gray-600 rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Engagement Weighting
        </label>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-text-secondary">Likes</span>
              <span className="text-accent">{config.likeWeight}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={config.likeWeight}
              onChange={(e) => {
                const likeWeight = parseInt(e.target.value);
                handleInputChange('likeWeight', likeWeight);
                handleInputChange('recastWeight', 100 - likeWeight);
              }}
              className="w-full h-2 bg-bg rounded-lg appearance-none cursor-pointer slider"
            />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-text-secondary">Recasts</span>
              <span className="text-primary">{config.recastWeight}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={config.recastWeight}
              onChange={(e) => {
                const recastWeight = parseInt(e.target.value);
                handleInputChange('recastWeight', recastWeight);
                handleInputChange('likeWeight', 100 - recastWeight);
              }}
              className="w-full h-2 bg-bg rounded-lg appearance-none cursor-pointer slider"
            />
          </div>
        </div>
      </div>

      <div>
        <label className="flex items-center space-x-3">
          <input
            type="checkbox"
            checked={config.autoTip}
            onChange={(e) => handleInputChange('autoTip', e.target.checked)}
            className="w-4 h-4 text-accent bg-bg border-gray-600 rounded focus:ring-accent"
          />
          <span className="text-sm text-text-primary">Enable automatic tipping</span>
        </label>
        <p className="text-xs text-text-secondary mt-1">
          When enabled, tips will be sent automatically on engagement
        </p>
      </div>

      <div>
        <label className="flex items-center space-x-3">
          <input
            type="checkbox"
            checked={config.isEnabled}
            onChange={(e) => handleInputChange('isEnabled', e.target.checked)}
            className="w-4 h-4 text-accent bg-bg border-gray-600 rounded focus:ring-accent"
          />
          <span className="text-sm text-text-primary">Enable SolTippy</span>
        </label>
      </div>
    </div>
  );
};

export default TipConfigForm;