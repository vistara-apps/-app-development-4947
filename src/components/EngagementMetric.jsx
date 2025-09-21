import React from 'react';

const EngagementMetric = ({ 
  variant = 'likes', 
  label, 
  value, 
  icon, 
  className = '' 
}) => {
  const variantClasses = {
    likes: 'bg-red-500/10 border-red-500/20 text-red-400',
    recasts: 'bg-green-500/10 border-green-500/20 text-green-400',
  };

  return (
    <div className={`
      bg-bg rounded-lg p-4 border transition-all duration-200 hover:scale-105
      ${variantClasses[variant]}
      ${className}
    `}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-text-secondary uppercase tracking-wider">
          {label}
        </span>
        {icon}
      </div>
      <div className="text-2xl font-bold">
        {value}
      </div>
    </div>
  );
};

export default EngagementMetric;