import React from 'react';

export type WoodcutType = 'crown' | 'rose' | 'sword' | 'key' | 'hourglass' | 'quill';

/**
 * Intricate Medieval Manuscript Divider with Central Filigree
 */
export const ManuscriptDivider: React.FC<{ className?: string }> = ({ className = 'w-48 h-6' }) => (
  <svg
    viewBox="0 0 240 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M8 14H92M148 14H232"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeOpacity="0.55"
    />
    <path
      d="M28 10L36 14L28 18M212 10L204 14L212 18"
      stroke="currentColor"
      strokeWidth="1"
      strokeOpacity="0.65"
    />
    <path
      d="M120 3L128 14L120 25L112 14L120 3Z"
      stroke="currentColor"
      strokeWidth="1.2"
      fill="currentColor"
      fillOpacity="0.14"
    />
    <circle cx="102" cy="14" r="2" fill="currentColor" fillOpacity="0.7" />
    <circle cx="138" cy="14" r="2" fill="currentColor" fillOpacity="0.7" />
    <circle cx="120" cy="14" r="2.2" fill="currentColor" />
  </svg>
);

/**
 * Corner Filigree Ornament for Leather Book Cover & Parchment Pages
 */
export const CornerFiligree: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M4 60V12C4 7.58172 7.58172 4 12 4H60"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeOpacity="0.75"
    />
    <path
      d="M10 52V16C10 12.6863 12.6863 10 16 10H52"
      stroke="currentColor"
      strokeWidth="1"
      strokeOpacity="0.45"
    />
    <path
      d="M4 22C14 22 22 14 22 4"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeOpacity="0.65"
    />
    <path
      d="M14 14L26 26M18 10L28 20M10 18L20 28"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeOpacity="0.45"
    />
    <circle cx="13" cy="13" r="2.5" fill="currentColor" fillOpacity="0.8" />
  </svg>
);

/**
 * Chapter-Specific 1575 Woodcut Emblem Illustration
 */
export const ChapterWoodcut: React.FC<{
  type: WoodcutType;
  className?: string;
}> = ({ type, className = 'w-24 h-24' }) => {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer Archival Medallion Ring */}
      <circle
        cx="60"
        cy="60"
        r="52"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.35"
        strokeDasharray="3 3"
      />
      <circle
        cx="60"
        cy="60"
        r="46"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.55"
      />
      <path
        d="M60 6L63 14L57 14L60 6ZM60 114L63 106L57 106L60 114ZM6 60L14 63L14 57L6 60ZM114 60L106 63L106 57L114 60Z"
        fill="currentColor"
        fillOpacity="0.5"
      />

      {type === 'crown' && (
        <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M32 76H88L82 46L68 60L60 36L52 60L38 46L32 76Z" fill="currentColor" fillOpacity="0.08" />
          <path d="M30 82H90" />
          <circle cx="60" cy="31" r="2.5" fill="currentColor" />
          <circle cx="37" cy="41" r="2" fill="currentColor" />
          <circle cx="83" cy="41" r="2" fill="currentColor" />
          <path d="M44 68H76" strokeOpacity="0.5" />
        </g>
      )}

      {type === 'rose' && (
        <g stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="60" cy="52" r="14" fill="currentColor" fillOpacity="0.08" />
          <path d="M60 38C66 42 68 50 60 56C52 50 54 42 60 38Z" />
          <path d="M46 52C50 45 58 45 60 52C62 45 70 45 74 52" />
          <path d="M49 61C54 67 66 67 71 61" />
          <path d="M60 66V92" strokeWidth="1.6" />
          <path d="M60 75L52 71M60 82L68 77" />
          <path d="M48 78C44 74 46 69 53 72" fill="currentColor" fillOpacity="0.12" />
        </g>
      )}

      {type === 'sword' && (
        <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M60 22V86" />
          <path d="M56 28L60 20L64 28V72H56V28Z" fill="currentColor" fillOpacity="0.08" />
          <path d="M40 72H80" strokeWidth="2" />
          <path d="M44 72C44 76 52 76 60 76C68 76 76 76 76 72" />
          <circle cx="60" cy="91" r="4" fill="currentColor" fillOpacity="0.25" />
          <path d="M36 48C46 52 74 52 84 48" strokeOpacity="0.45" strokeDasharray="2 2" />
        </g>
      )}

      {type === 'key' && (
        <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="60" cy="42" r="13" fill="currentColor" fillOpacity="0.08" />
          <circle cx="60" cy="42" r="5" />
          <path d="M60 55V90" strokeWidth="1.8" />
          <path d="M60 76H71M60 82H68M60 88H72" strokeWidth="1.6" />
        </g>
      )}

      {type === 'hourglass' && (
        <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M40 32H80M40 88H80" strokeWidth="1.8" />
          <path d="M44 32V88M76 32V88" strokeOpacity="0.4" />
          <path
            d="M46 32C46 48 60 56 60 60C60 64 46 72 46 88H74C74 72 60 64 60 60C60 56 74 48 74 32H46Z"
            fill="currentColor"
            fillOpacity="0.08"
          />
          <circle cx="60" cy="69" r="1" fill="currentColor" />
          <circle cx="60" cy="74" r="1" fill="currentColor" />
          <path d="M51 85H69L60 78L51 85Z" fill="currentColor" fillOpacity="0.3" />
        </g>
      )}

      {type === 'quill' && (
        <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M78 28C60 32 46 48 42 74L36 90L52 84C68 76 80 56 78 28Z"
            fill="currentColor"
            fillOpacity="0.08"
          />
          <path d="M76 30L36 90" />
          <path d="M65 48L75 46M56 60L69 57" strokeOpacity="0.6" />
        </g>
      )}
    </svg>
  );
};

/**
 * Authentic 1575 Embossed Wax Seal Component
 */
export const WaxSeal: React.FC<{
  initials?: string;
  variant?: 'crimson' | 'bronze' | 'obsidian';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}> = ({ initials = 'D · E', variant = 'crimson', size = 'md', className = '' }) => {
  const palette = {
    crimson: {
      outer: '#5C161E',
      inner: '#7A2029',
      rim: '#3D0C11',
      text: '#F2DEC4',
    },
    bronze: {
      outer: '#593E25',
      inner: '#735131',
      rim: '#362312',
      text: '#F5E6CE',
    },
    obsidian: {
      outer: '#1F1916',
      inner: '#2E2520',
      rim: '#0F0C0A',
      text: '#D4AF6A',
    },
  }[variant];

  const dimensions = {
    sm: 'w-12 h-12 text-[10px]',
    md: 'w-16 h-16 text-xs',
    lg: 'w-20 h-20 text-sm',
  }[size];

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none shrink-0 ${dimensions} ${className}`}
      aria-label={`Embossed wax seal bearing initials ${initials}`}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
        <path
          d="M50 4C61 3 72 8 81 15C89 22 96 34 96 47C96 59 92 71 84 81C76 90 63 96 50 96C37 96 25 91 16 82C8 73 4 61 4 49C4 36 10 23 19 15C28 7 39 5 50 4Z"
          fill={palette.outer}
          stroke={palette.rim}
          strokeWidth="2.5"
        />
        <circle
          cx="50"
          cy="50"
          r="34"
          fill={palette.inner}
          stroke={palette.rim}
          strokeWidth="1.8"
        />
        <circle
          cx="50"
          cy="50"
          r="29"
          fill="none"
          stroke={palette.text}
          strokeOpacity="0.4"
          strokeWidth="0.9"
          strokeDasharray="2 2"
        />
      </svg>
      <span
        className="absolute font-display font-semibold tracking-widest"
        style={{ color: palette.text }}
      >
        {initials}
      </span>
    </div>
  );
};

/**
 * Calligraphic Ink Signature SVG for Daanish
 */
export const CalligraphicSignature: React.FC<{
  name?: string;
  className?: string;
}> = ({ name = 'Daanish', className = '' }) => (
  <div className={`inline-flex flex-col items-end ${className}`}>
    <span className="font-serif italic text-2xl sm:text-3xl tracking-wide pr-2">
      — {name}
    </span>
    <svg
      viewBox="0 0 220 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-44 h-6 -mt-1 opacity-75"
      aria-hidden="true"
    >
      <path
        d="M6 16C48 6 118 4 198 12C212 13.5 214 18 194 20C164 22 118 18 86 22"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <circle cx="204" cy="15" r="1.5" fill="currentColor" />
    </svg>
  </div>
);

/**
 * 1575 Woodcut Author Portrait Engraving Placeholder
 */
export const PoetEngravingPlaceholder: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => (
  <svg
    viewBox="0 0 320 400"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="1575 Archival Woodcut Portrait Placeholder"
  >
    <rect width="320" height="400" fill="#17110D" />
    {/* Archival Etched Frame */}
    <rect
      x="14"
      y="14"
      width="292"
      height="372"
      stroke="#C5A059"
      strokeOpacity="0.45"
      strokeWidth="1.2"
    />
    <rect
      x="22"
      y="22"
      width="276"
      height="356"
      stroke="#C5A059"
      strokeOpacity="0.25"
      strokeWidth="0.8"
    />
    {/* Gothic Arch Frame */}
    <path
      d="M42 350V145C42 78 95 36 160 36C225 36 278 78 278 145V350H42Z"
      stroke="#C5A059"
      strokeOpacity="0.4"
      strokeWidth="1"
      fill="#120C09"
    />
    {/* Subtle Hatching Lines */}
    <g stroke="#C5A059" strokeOpacity="0.12" strokeWidth="0.8">
      <line x1="60" y1="90" x2="260" y2="90" />
      <line x1="50" y1="120" x2="270" y2="120" />
      <line x1="46" y1="150" x2="274" y2="150" />
      <line x1="46" y1="180" x2="274" y2="180" />
      <line x1="46" y1="210" x2="274" y2="210" />
    </g>
    {/* Cloaked Scholar & Quill Silhouette */}
    <circle
      cx="160"
      cy="142"
      r="36"
      stroke="#D7BE88"
      strokeOpacity="0.65"
      strokeWidth="1.5"
      fill="#1D1410"
    />
    <path
      d="M92 332C96 254 122 212 160 212C198 212 224 254 228 332"
      stroke="#D7BE88"
      strokeOpacity="0.65"
      strokeWidth="1.6"
      fill="#1A120E"
    />
    {/* Feather Quill & Manuscript in Foreground */}
    <path
      d="M198 220C180 245 162 275 148 312"
      stroke="#C5A059"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M198 220C212 226 214 248 188 268C175 278 164 286 156 292"
      stroke="#C5A059"
      strokeOpacity="0.7"
      strokeWidth="1.2"
    />
    <text
      x="160"
      y="368"
      textAnchor="middle"
      fill="#C5A059"
      fillOpacity="0.75"
      fontSize="10"
      letterSpacing="3"
      fontFamily="Cinzel, Georgia, serif"
    >
      ANNO DOMINI · MDLXXV
    </text>
  </svg>
);
