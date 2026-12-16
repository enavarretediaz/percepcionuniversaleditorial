import React from 'react';
import type { BookMotif } from '../data/editorial';

interface EmblemProps {
  className?: string;
  size?: number;
  animate?: boolean;
}

/**
 * Emblema geométrico del ojo solar/cósmico de Percepción Universal (PU.).
 * Utiliza `currentColor` para responder automáticamente entre #191919 y #FFFFFF.
 */
export const SolarEyeEmblem: React.FC<EmblemProps> = ({
  className = '',
  size = 44,
  animate = false,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g className={animate ? 'pu-orbit-slow' : undefined}>
        <circle
          cx="60"
          cy="60"
          r="52"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeOpacity="0.32"
          strokeDasharray="3 5"
        />
        <circle cx="60" cy="8" r="2.1" fill="currentColor" fillOpacity="0.85" />
        <circle cx="105" cy="86" r="1.5" fill="currentColor" fillOpacity="0.6" />
        <circle cx="15" cy="86" r="1.5" fill="currentColor" fillOpacity="0.6" />
      </g>

      <g stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeOpacity="0.72">
        <line x1="60" y1="16" x2="60" y2="25" />
        <line x1="60" y1="95" x2="60" y2="104" />
        <line x1="16" y1="60" x2="25" y2="60" />
        <line x1="95" y1="60" x2="104" y2="60" />
        <line x1="28.9" y1="28.9" x2="35.3" y2="35.3" />
        <line x1="84.7" y1="84.7" x2="91.1" y2="91.1" />
        <line x1="91.1" y1="28.9" x2="84.7" y2="35.3" />
        <line x1="35.3" y1="84.7" x2="28.9" y2="91.1" />
      </g>

      <path
        d="M22 60C32.5 41.5 45.2 33.5 60 33.5C74.8 33.5 87.5 41.5 98 60C87.5 78.5 74.8 86.5 60 86.5C45.2 86.5 32.5 78.5 22 60Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      <circle
        cx="60"
        cy="60"
        r="16.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeOpacity="0.9"
      />

      <path
        d="M62.5 49.5C56.7 49.5 52 54.2 52 60C52 65.8 56.7 70.5 62.5 70.5C64.6 70.5 66.5 69.9 68.1 68.8C64.2 68.4 61.1 64.6 61.1 60C61.1 55.4 64.2 51.6 68.1 51.2C66.5 50.1 64.6 49.5 62.5 49.5Z"
        fill="currentColor"
      />

      <circle cx="67.5" cy="56" r="1.4" fill="currentColor" fillOpacity="0.9" />
    </svg>
  );
};

export const ObraMotifSvg: React.FC<{
  motif: BookMotif;
  size?: number;
  className?: string;
}> = ({ motif, size = 104, className = '' }) => {
  if (motif === 'cuantico') {
    return (
      <svg width={size} height={size} viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
        <ellipse cx="60" cy="60" rx="46" ry="18" transform="rotate(-24 60 60)" stroke="currentColor" strokeWidth="1.2" />
        <ellipse cx="60" cy="60" rx="46" ry="18" transform="rotate(32 60 60)" stroke="currentColor" strokeWidth="1" strokeOpacity="0.55" />
        <circle cx="60" cy="60" r="11" stroke="currentColor" strokeWidth="1.35" />
        <circle cx="60" cy="60" r="3.2" fill="currentColor" />
      </svg>
    );
  }
  if (motif === 'brujula') {
    return (
      <svg width={size} height={size} viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
        <circle cx="60" cy="60" r="44" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45" />
        <polygon points="60,18 68,52 102,60 68,68 60,102 52,68 18,60 52,52" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="60" cy="60" r="4" fill="currentColor" />
      </svg>
    );
  }
  if (motif === 'ondas') {
    return (
      <svg width={size} height={size} viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
        <circle cx="60" cy="60" r="14" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="60" cy="60" r="28" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.7" />
        <circle cx="60" cy="60" r="43" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.4" strokeDasharray="4 4" />
        <circle cx="60" cy="60" r="3" fill="currentColor" />
      </svg>
    );
  }
  if (motif === 'horizonte') {
    return (
      <svg width={size} height={size} viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
        <circle cx="60" cy="60" r="44" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.35" />
        <path d="M20 72C36 58 48 56 60 56C72 56 84 58 100 72" stroke="currentColor" strokeWidth="1.35" />
        <path d="M28 84C42 75 52 73 60 73C68 73 78 75 92 84" stroke="currentColor" strokeWidth="1" strokeOpacity="0.55" />
        <circle cx="60" cy="39" r="9" stroke="currentColor" strokeWidth="1.25" />
      </svg>
    );
  }
  // 'espejo'
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <circle cx="48" cy="60" r="28" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="72" cy="60" r="28" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.7" />
      <circle cx="60" cy="60" r="3" fill="currentColor" />
    </svg>
  );
};
