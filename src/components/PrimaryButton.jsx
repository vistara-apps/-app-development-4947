import React from 'react';

const PrimaryButton = ({ 
  children, 
  variant = 'active', 
  onClick, 
  className = '',
  disabled = false,
  ...props 
}) => {
  const baseClasses = 'px-6 py-3 rounded-lg font-medium transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variantClasses = {
    active: 'bg-accent text-black hover:bg-accent/90 focus:ring-accent glow-effect',
    inactive: 'bg-bg text-text-secondary border border-gray-600 hover:border-gray-500',
  };

  const disabledClasses = 'opacity-50 cursor-not-allowed';

  const finalClasses = `
    ${baseClasses}
    ${variantClasses[variant]}
    ${disabled ? disabledClasses : ''}
    ${className}
  `.trim();

  return (
    <button
      className={finalClasses}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default PrimaryButton;