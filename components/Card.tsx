
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({ children, className = '', onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={`bg-slate-900 border border-slate-800 rounded-2xl p-4 transition-all ${onClick ? 'cursor-pointer hover:border-slate-600 hover:bg-slate-800/50' : ''} ${className}`}
    >
      {children}
    </div>
  );
};
