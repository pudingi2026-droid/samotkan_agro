import React from 'react';

interface WheatLogoProps {
  light?: boolean;
  className?: string;
}

export const WheatLogo: React.FC<WheatLogoProps> = ({ light = false, className = 'w-8 h-8' }) => {
  const strokeColor = light ? '#E9C46A' : '#1B4332';
  const grainColor = light ? '#E9C46A' : '#D4A373';

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="8"
        stroke={light ? 'rgba(233,196,106,0.35)' : 'rgba(27,67,50,0.16)'}
        strokeWidth="1.25"
        fill={light ? 'rgba(255,255,255,0.06)' : '#F2F5F3'}
      />
      {/* Stem */}
      <path
        d="M18 29V9"
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      {/* Left & Right Wheat Grains */}
      <path
        d="M18 11.5C18 11.5 14 9.5 13 6.5C15.8 6.8 18 9 18 11.5Z"
        fill={grainColor}
      />
      <path
        d="M18 11.5C18 11.5 22 9.5 23 6.5C20.2 6.8 18 9 18 11.5Z"
        fill={grainColor}
      />
      <path
        d="M18 17C18 17 12.8 14.8 11.8 11.4C15 11.8 18 14.3 18 17Z"
        fill={grainColor}
      />
      <path
        d="M18 17C18 17 23.2 14.8 24.2 11.4C21 11.8 18 14.3 18 17Z"
        fill={grainColor}
      />
      <path
        d="M18 22.5C18 22.5 12.8 20.3 11.8 16.9C15 17.3 18 19.8 18 22.5Z"
        fill={grainColor}
      />
      <path
        d="M18 22.5C18 22.5 23.2 20.3 24.2 16.9C21 17.3 18 19.8 18 22.5Z"
        fill={grainColor}
      />
      {/* Top Tip */}
      <path
        d="M18 5.5C19.4 7.3 19.4 9.4 18 11C16.6 9.4 16.6 7.3 18 5.5Z"
        fill={strokeColor}
      />
    </svg>
  );
};
