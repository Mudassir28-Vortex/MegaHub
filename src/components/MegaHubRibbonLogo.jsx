import React from 'react';

/**
 * MegaHubRibbonLogo
 * An iconic, smooth 3D gradient ribbon "M" logo matching the MegaHub reference design.
 * Features glowing gradients transitioning from vibrant cyan/electric blue (#0066FF / #38BDF8)
 * through royal indigo/purple (#8B5CF6 / #A855F7) to vivid magenta/pink (#D946EF / #EC4899).
 */
export function MegaHubRibbonLogo({ size = 'md', className = '', glow = true }) {
  const dimensions = {
    xs: { w: 22, h: 22 },
    sm: { w: 32, h: 32 },
    md: { w: 42, h: 42 },
    lg: { w: 68, h: 68 },
    xl: { w: 96, h: 96 },
    hero: { w: 128, h: 128 },
  };

  const { w, h } = dimensions[size] || dimensions.md;

  return (
    <div className={`relative inline-flex items-center justify-center select-none ${className}`}>
      {/* Ambient Glow */}
      {glow && (
        <div
          className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-600 via-purple-600 to-pink-500 blur-2xl opacity-50 animate-pulse pointer-events-none"
          style={{ transform: 'scale(1.3)' }}
        />
      )}

      {/* Ribbon "M" SVG */}
      <svg
        width={w}
        height={h}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 drop-shadow-[0_10px_30px_rgba(168,85,247,0.55)] transform transition-transform duration-300 hover:scale-105"
      >
        <defs>
          {/* Main Ribbon Full Spectrum Gradient */}
          <linearGradient id="mh-ribbon-grad" x1="12" y1="85" x2="88" y2="15" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="22%" stopColor="#00D2FF" />
            <stop offset="48%" stopColor="#8B5CF6" />
            <stop offset="75%" stopColor="#D946EF" />
            <stop offset="100%" stopColor="#F43F5E" />
          </linearGradient>

          {/* Left Arch Gradient */}
          <linearGradient id="mh-left-grad" x1="15" y1="80" x2="50" y2="25" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0066FF" />
            <stop offset="40%" stopColor="#38BDF8" />
            <stop offset="85%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#9333EA" />
          </linearGradient>

          {/* Right Arch Gradient */}
          <linearGradient id="mh-right-grad" x1="50" y1="25" x2="85" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9333EA" />
            <stop offset="25%" stopColor="#C084FC" />
            <stop offset="60%" stopColor="#EC4899" />
            <stop offset="100%" stopColor="#FB7185" />
          </linearGradient>

          {/* Specular White Gloss */}
          <linearGradient id="mh-specular" x1="0" y1="0" x2="0" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
            <stop offset="40%" stopColor="#ffffff" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          {/* Deep Shadow Filter */}
          <filter id="mh-depth-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#0f172a" floodOpacity="0.7" />
          </filter>
        </defs>

        {/* 3D Ribbon "M" Geometry */}
        {/* Underlay glow track */}
        <path
          d="M 22 78 L 22 42 C 22 24, 34 16, 48 30 L 50 32 L 52 30 C 66 16, 78 24, 78 42 L 78 78"
          fill="none"
          stroke="url(#mh-ribbon-grad)"
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#mh-depth-shadow)"
        />

        {/* Left wing high-saturation overlay */}
        <path
          d="M 22 78 L 22 42 C 22 24, 34 16, 48 30 L 50 32"
          fill="none"
          stroke="url(#mh-left-grad)"
          strokeWidth="14"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Right wing high-saturation overlay */}
        <path
          d="M 50 32 L 52 30 C 66 16, 78 24, 78 42 L 78 78"
          fill="none"
          stroke="url(#mh-right-grad)"
          strokeWidth="14"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Specular 3D Highlight Ribs on Left Crest */}
        <path
          d="M 23 60 L 23 42 C 23 30, 29 23, 38 24"
          fill="none"
          stroke="url(#mh-specular)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Specular 3D Highlight Ribs on Right Crest */}
        <path
          d="M 77 60 L 77 42 C 77 30, 71 23, 62 24"
          fill="none"
          stroke="url(#mh-specular)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Center V Glint */}
        <circle cx="50" cy="33" r="2.5" fill="#ffffff" opacity="0.9" />
      </svg>
    </div>
  );
}

export default MegaHubRibbonLogo;
