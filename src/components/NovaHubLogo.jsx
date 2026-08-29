import React from 'react';
import { NovaHubRibbonLogo } from './NovaHubRibbonLogo';

export function NovaHubLogo({ size = 'md', animated = true, showText = true, className = '' }) {
  const textSizes = {
    xs: 'text-sm',
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl',
    xl: 'text-3xl'
  };

  return (
    <div className={`inline-flex items-center gap-2.5 group select-none ${className}`}>
      <NovaHubRibbonLogo size={size} glow={animated} />
      {showText && (
        <div className="flex items-center tracking-tight leading-none">
          <span className={`font-bold font-sans text-slate-100 ${textSizes[size] || 'text-lg'}`}>
            NovaHub
          </span>
          <span className={`font-bold font-sans ml-1 text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-indigo-400 to-purple-500 ${textSizes[size] || 'text-lg'}`}>
            AI
          </span>
        </div>
      )}
    </div>
  );
}

export { NovaHubRibbonLogo };
export default NovaHubLogo;
