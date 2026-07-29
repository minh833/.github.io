import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'blue' | 'emerald' | 'amber' | 'rose' | 'purple' | 'cyan' | 'gray';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'blue', size = 'sm' }) => {
  const variantStyles = {
    blue: 'bg-blue-900/40 text-blue-300 border-blue-800/60',
    emerald: 'bg-emerald-900/40 text-emerald-300 border-emerald-800/60',
    amber: 'bg-amber-900/40 text-amber-300 border-amber-800/60',
    rose: 'bg-rose-900/40 text-rose-300 border-rose-800/60',
    purple: 'bg-purple-900/40 text-purple-300 border-purple-800/60',
    cyan: 'bg-cyan-900/40 text-cyan-300 border-cyan-800/60',
    gray: 'bg-gray-800 text-gray-300 border-gray-700'
  };

  const sizeStyles = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-1'
  };

  return (
    <span className={`inline-flex items-center font-mono rounded-full border ${variantStyles[variant]} ${sizeStyles[size]}`}>
      {children}
    </span>
  );
};
