import React from 'react';

export default function Logo({ light = false, className = '' }) {
  const strokeColor = light ? '#FBF8F3' : '#261811';
  const leafColor = light ? '#A3AF8B' : '#566043';
  const accentColor = light ? '#D8C7B3' : '#6F5342';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="flex-shrink-0"
      >
        <path
          d="M14 25h26v14c0 7.18-5.82 13-13 13h0c-7.18 0-13-5.82-13-13V25Z"
          stroke={strokeColor}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M40 29h4.5a5.5 5.5 0 0 1 0 11H40"
          stroke={strokeColor}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path d="M28 19c0-4.5 4-8 9-8-0.5 4.5-4 8-9 8Z" fill={leafColor} />
        <path d="M26 19c0-3.5-3-6.5-7-6.5 0.4 3.5 3 6.5 7 6.5Z" fill={accentColor} />
        <line
          x1="10"
          y1="56"
          x2="44"
          y2="56"
          stroke={accentColor}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-xl font-semibold tracking-tight ${
            light ? 'text-cream-50' : 'text-espresso-950'
          }`}
        >
          Brew &amp; Bloom
        </span>
        <span
          className={`text-[9px] uppercase tracking-[0.22em] font-medium mt-0.5 ${
            light ? 'text-cream-200/80' : 'text-espresso-500'
          }`}
        >
          Café &amp; Bakery
        </span>
      </span>
    </span>
  );
}
