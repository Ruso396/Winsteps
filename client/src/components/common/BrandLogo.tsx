import React from 'react';
import { BRAND } from '../../constants/brand';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  showInitiative?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  showInitiative = false,
}) => {
  const isLight = variant === 'light';

  return (
    <div className="flex items-center gap-3">
      {/* Custom Winsteps "W!" mark inspired by the brand posters */}
      <svg
        width="44"
        height="40"
        viewBox="0 0 88 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="ws-blue" x1="8" y1="10" x2="72" y2="70" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0B2545" />
          </linearGradient>
          <linearGradient id="ws-gold" x1="16" y1="20" x2="46" y2="66" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>
        {/* Left leg of W */}
        <path
          d="M6 16L22 66C23.5 70 28.5 70 30.5 66L42 36L52 66C53.8 70 59 70 61 66L76 20H62L55 44L46 18C44.5 14 39.5 14 38 18L27 44L20 16H6Z"
          fill="url(#ws-blue)"
        />
        {/* Warm gold ribbon highlight */}
        <path
          d="M17 16L27 48L36 22C37 19 34 16 30 16H17Z"
          fill="url(#ws-gold)"
          opacity="0.92"
        />
        {/* Rising stepped exclamation mark */}
        <rect x="74" y="14" width="10" height="32" rx="4" fill="#0EA5E9" />
        <rect x="74" y="52" width="10" height="12" rx="4" fill="#F59E0B" />
      </svg>

      <div className="leading-tight">
        <div className="flex items-baseline gap-1.5">
          <span
            className={`font-display text-lg font-extrabold tracking-wide ${
              isLight ? 'text-white' : 'text-navy-900'
            }`}
          >
            WINSTEPS
          </span>
          <span
            className={`text-xs font-bold uppercase tracking-[0.2em] ${
              isLight ? 'text-sky-300' : 'text-sky-600'
            }`}
          >
            Academy
          </span>
        </div>
        <p
          className={`text-[11px] font-medium ${
            isLight ? 'text-gold-300' : 'text-slate-600'
          }`}
        >
          {BRAND.tagline}
        </p>
        {showInitiative && (
          <p
            className={`text-[10px] font-semibold uppercase tracking-wider ${
              isLight ? 'text-sky-200/90' : 'text-navy-700'
            }`}
          >
            {BRAND.initiative}
          </p>
        )}
      </div>
    </div>
  );
};
