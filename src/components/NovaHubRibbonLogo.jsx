import React from 'react';

/**
 * NovaHubRibbonLogo
 * An iconic, smooth 3D gradient ribbon "N" logo matching the reference design.
 * Features glowing gradients transitioning from vibrant cyan/electric blue (#0066FF / #00D2FF)
 * through royal indigo/purple (#6B21A8 / #8B5CF6) to vivid magenta/pink (#D946EF / #EC4899).
 */
export function NovaHubRibbonLogo({ size = 'md', className = '', glow = true }) {
  const dimensions = {
    xs: { w: 22, h: 22 },
    sm: { w: 32, h: 32 },
    md: { w: 42, h: 42 },
    lg: { w: 68, h: 68 },
    xl: { w: 96, h: 96 },
    hero: { w: 120, h: 120 },
  };

  const { w, h } = dimensions[size] || dimensions.md;

  return (
    <div className={`relative inline-flex items-center justify-center select-none ${className}`}>
      {/* Ambient Glow */}
      {glow && (
        <div
          className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-600 via-purple-600 to-pink-500 blur-xl opacity-40 animate-pulse pointer-events-none"
          style={{ transform: 'scale(1.25)' }}
        />
      )}

      {/* Ribbon "N" SVG */}
      <svg
        width={w}
        height={h}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 drop-shadow-[0_8px_24px_rgba(124,58,237,0.45)] transform transition-transform duration-300 hover:scale-105"
      >
        <defs>
          {/* Main Diagonal & Vertical Gradient */}
          <linearGradient id="nh-grad-main" x1="15" y1="15" x2="85" y2="85" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0066FF" />
            <stop offset="35%" stopColor="#3B82F6" />
            <stop offset="70%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#D946EF" />
          </linearGradient>

          {/* Left Pillar Gradient */}
          <linearGradient id="nh-grad-left" x1="20" y1="20" x2="35" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="50%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>

          {/* Right Pillar Gradient */}
          <linearGradient id="nh-grad-right" x1="65" y1="20" x2="85" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="50%" stopColor="#C084FC" />
            <stop offset="100%" stopColor="#F43F5E" />
          </linearGradient>

          {/* Specular Highlight Gloss */}
          <linearGradient id="nh-gloss" x1="0" y1="0" x2="0" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6" />
            <stop offset="30%" stopColor="#ffffff" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          {/* Inner Shadow Filter */}
          <filter id="nh-shadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#000000" floodOpacity="0.3" />
          </filter>
        </defs>

        {/* 3D Ribbon "N" Geometry with smooth rounded caps and flowing connection */}
        {/* Left vertical limb */}
        <rect
          x="18"
          y="20"
          width="18"
          height="60"
          rx="9"
          fill="url(#nh-grad-left)"
          filter="url(#nh-shadow)"
        />

        {/* Diagonal connecting fold */}
        <path
          d="M 27 20 C 35 20, 75 60, 75 75 C 75 80, 68 84, 62 80 L 22 28 C 18 24, 22 20, 27 20 Z"
          fill="url(#nh-grad-main)"
        />

        {/* Right vertical limb */}
        <rect
          x="64"
          y="20"
          width="18"
          height="60"
          rx="9"
          fill="url(#nh-grad-right)"
          filter="url(#nh-shadow)"
        />

        {/* Top Gloss Highlights for 3D glassy appearance */}
        <ellipse cx="27" cy="27" rx="6" ry="4" fill="url(#nh-gloss)" />
        <ellipse cx="73" cy="27" rx="6" ry="4" fill="url(#nh-gloss)" />
      </svg>
    </div>
  );
}

export default NovaHubRibbonLogo;
