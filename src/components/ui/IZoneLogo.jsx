import React from 'react';

export default function IZoneLogo({ mode = 'full', className = '', height = 40 }) {
  // SVG proportions: 
  // Icon only aspect ratio: 1:1
  // Full logo aspect ratio: ~3.5:1
  
  if (mode === 'icon') {
    return (
      <svg
        viewBox="0 0 120 120"
        className={className}
        style={{ height }}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Swirling Outer Circle - Left/Top Cyan-Blue Loop */}
        <path
          d="M 50 12 C 22 15, 6 36, 8 62 C 10 82, 22 98, 42 104 C 47 106, 52 108, 48 102 C 40 92, 22 75, 20 58 C 18 38, 30 22, 50 18 C 55 17, 57 15, 50 12 Z"
          fill="url(#izone-cyan-blue-grad)"
        />
        
        {/* Swirling Outer Circle - Right/Bottom Orange-Amber Loop */}
        <path
          d="M 70 108 C 98 105, 114 84, 112 58 C 110 38, 98 22, 78 16 C 73 14, 68 12, 72 18 C 80 28, 98 45, 100 62 C 102 82, 90 98, 70 102 C 65 103, 63 105, 70 108 Z"
          fill="url(#izone-orange-grad)"
        />
        
        {/* Smartphone Icon in Center */}
        <g transform="translate(10, 0)">
          {/* Phone body */}
          <rect
            x="38"
            y="35"
            width="24"
            height="44"
            rx="5"
            fill="none"
            stroke="#0b3c95"
            strokeWidth="3.5"
          />
          {/* Screen highlight/content */}
          <rect
            x="41.5"
            y="38.5"
            width="17"
            height="37"
            rx="2.5"
            fill="#ffffff"
            className="dark:fill-gray-950"
            opacity="0.9"
          />
          {/* Camera dot */}
          <circle cx="50" cy="30" r="2.5" fill="#0b3c95" />
          {/* Home button / speaker indicator */}
          <line x1="47" y1="74" x2="53" y2="74" stroke="#0b3c95" strokeWidth="2" strokeLinecap="round" />
        </g>
        
        {/* Sharp Stylized Z overlapping */}
        <path
          d="M 22 84 L 32 84 L 75 42 L 56 42 L 86 35 L 76 35 L 32 78 L 22 84 Z"
          fill="url(#izone-cyan-blue-grad)"
          stroke="#ffffff"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Gradients */}
        <defs>
          <linearGradient id="izone-cyan-blue-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00c4cc" />
            <stop offset="50%" stopColor="#0080ff" />
            <stop offset="100%" stopColor="#0b3c95" />
          </linearGradient>
          <linearGradient id="izone-orange-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fca311" />
            <stop offset="100%" stopColor="#ef4444" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  // Full Brand Logo with text: iZone + Subtitles
  return (
    <div className={`flex items-center gap-3 select-none ${className}`} style={{ height }}>
      {/* Icon portion */}
      <svg
        viewBox="0 0 120 120"
        className="h-full w-auto shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M 50 12 C 22 15, 6 36, 8 62 C 10 82, 22 98, 42 104 C 47 106, 52 108, 48 102 C 40 92, 22 75, 20 58 C 18 38, 30 22, 50 18 C 55 17, 57 15, 50 12 Z"
          fill="url(#izone-cyan-blue-grad)"
        />
        <path
          d="M 70 108 C 98 105, 114 84, 112 58 C 110 38, 98 22, 78 16 C 73 14, 68 12, 72 18 C 80 28, 98 45, 100 62 C 102 82, 90 98, 70 102 C 65 103, 63 105, 70 108 Z"
          fill="url(#izone-orange-grad)"
        />
        <g transform="translate(10, 0)">
          <rect
            x="38"
            y="35"
            width="24"
            height="44"
            rx="5"
            fill="none"
            stroke="#0b3c95"
            strokeWidth="3.5"
          />
          <rect
            x="41.5"
            y="38.5"
            width="17"
            height="37"
            rx="2.5"
            fill="#ffffff"
            className="dark:fill-gray-950"
            opacity="0.9"
          />
          <circle cx="50" cy="30" r="2.5" fill="#0b3c95" />
          <line x1="47" y1="74" x2="53" y2="74" stroke="#0b3c95" strokeWidth="2" strokeLinecap="round" />
        </g>
        <path
          d="M 22 84 L 32 84 L 75 42 L 56 42 L 86 35 L 76 35 L 32 78 L 22 84 Z"
          fill="url(#izone-cyan-blue-grad)"
          stroke="#ffffff"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <defs>
          <linearGradient id="izone-cyan-blue-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00c4cc" />
            <stop offset="50%" stopColor="#0080ff" />
            <stop offset="100%" stopColor="#0b3c95" />
          </linearGradient>
          <linearGradient id="izone-orange-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fca311" />
            <stop offset="100%" stopColor="#ef4444" />
          </linearGradient>
        </defs>
      </svg>
      
      {/* Text portion */}
      <div className="flex flex-col justify-center gap-0.5">
        <div className="flex items-baseline">
          <span className="font-display font-black text-2xl text-blue-900 dark:text-blue-400">i</span>
          <span className="font-display font-black text-2xl text-blue-900 dark:text-white">Zone</span>
        </div>
        <span className="text-[10px] text-gray-500 dark:text-gray-400 font-bold uppercase tracking-wider">
          Mobile Phone Shop
        </span>
      </div>
    </div>
  );
}
