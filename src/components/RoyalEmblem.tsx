import React from 'react';

interface RoyalEmblemProps {
  size?: 'sm' | 'md' | 'lg' | 'hero';
  showMotto?: boolean;
  showLatin?: boolean;
  className?: string;
  variant?: 'shield' | 'seal' | 'minimal';
}

export const RoyalEmblem: React.FC<RoyalEmblemProps> = ({
  size = 'md',
  showMotto = true,
  showLatin = false,
  className = '',
  variant = 'shield',
}) => {
  const sizeMap = {
    sm: { box: 'w-24 h-28', svg: 'w-20 h-20', title: 'text-[10px]', motto: 'text-[9px]' },
    md: { box: 'w-36 h-44', svg: 'w-28 h-28', title: 'text-xs', motto: 'text-[10px]' },
    lg: { box: 'w-52 h-64', svg: 'w-44 h-44', title: 'text-sm', motto: 'text-xs' },
    hero: { box: 'w-72 h-84 sm:w-80 sm:h-96', svg: 'w-60 h-60 sm:w-68 sm:h-68', title: 'text-base sm:text-lg', motto: 'text-xs sm:text-sm' },
  };

  const current = sizeMap[size];

  return (
    <div className={`flex flex-col items-center text-center ${className}`}>
      {/* Heraldic Shield / Seal Device */}
      <div className={`relative ${current.box} flex items-center justify-center p-2`}>
        {variant === 'shield' && (
          <div
            className="absolute inset-0 rounded-b-[42%] border-2 border-[#C5A059]/70 bg-gradient-to-b from-[#18110D] via-[#100B09] to-[#070504] shadow-2xl overflow-hidden"
            style={{
              clipPath: 'polygon(0% 0%, 100% 0%, 100% 75%, 50% 100%, 0% 75%)',
            }}
          >
            {/* Subtle heraldic diapering pattern */}
            <div
              className="absolute inset-0 opacity-15"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 50% 50%, #C5A059 1px, transparent 1px)',
                backgroundSize: '16px 16px',
              }}
            />
            {/* Inner rim border */}
            <div
              className="absolute inset-2 border border-[#C5A059]/35"
              style={{
                clipPath: 'polygon(0% 0%, 100% 0%, 100% 75%, 50% 100%, 0% 75%)',
              }}
            />
          </div>
        )}

        {variant === 'seal' && (
          <div className="absolute inset-1 rounded-full border-2 border-dashed border-[#C5A059]/60 bg-[#140D0A] shadow-xl" />
        )}

        {/* SVG Heraldic Charge: Black Thorn Branch crossing a Silver Crown above Three Waves */}
        <svg
          viewBox="0 0 200 200"
          className={`relative z-10 ${current.svg} filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.85)]`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Royal Emblem of Æverwick: A black thorn branch crossing a silver crown above three waves"
        >
          {/* Subtle radiating aura */}
          <circle cx="100" cy="95" r="75" stroke="#C5A059" strokeWidth="0.75" strokeDasharray="3 3" opacity="0.3" />

          {/* 1. THE SILVER CROWN (Five points with pearl finials) */}
          <g id="silver-crown" className="text-[#E0E6ED]">
            {/* Crown Base Rim */}
            <path
              d="M52 108C75 113 125 113 148 108C148 115 143 121 100 123C57 121 52 115 52 108Z"
              fill="url(#silverGradient)"
              stroke="#CBD5E1"
              strokeWidth="1.5"
            />
            {/* Crown Jewels on rim */}
            <ellipse cx="100" cy="115" rx="3.5" ry="2" fill="#5C1D24" stroke="#CBD5E1" strokeWidth="0.8" />
            <ellipse cx="76" cy="114" rx="2.5" ry="1.5" fill="#C5A059" stroke="#CBD5E1" strokeWidth="0.8" />
            <ellipse cx="124" cy="114" rx="2.5" ry="1.5" fill="#C5A059" stroke="#CBD5E1" strokeWidth="0.8" />
            <circle cx="60" cy="111" r="1.5" fill="#E2E8F0" />
            <circle cx="140" cy="111" r="1.5" fill="#E2E8F0" />

            {/* Crown Spikes/Points (Center tallest, flanking pairs) */}
            <path
              d="M52 108L56 78L74 94L100 62L126 94L144 78L148 108C125 113 75 113 52 108Z"
              fill="url(#silverBodyGradient)"
              stroke="#CBD5E1"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />

            {/* Pearls / Finials on Crown points */}
            <circle cx="100" cy="62" r="4.5" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1" />
            <circle cx="56" cy="78" r="3.5" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1" />
            <circle cx="144" cy="78" r="3.5" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1" />
            <circle cx="74" cy="94" r="2.5" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="0.8" />
            <circle cx="126" cy="94" r="2.5" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="0.8" />
          </g>

          {/* 2. THE BLACK THORN BRANCH (Crossing diagonally across the crown) */}
          <g id="black-thorn-branch">
            {/* Main gnarled bramble/thorn stem */}
            <path
              d="M32 144 C 55 125, 78 112, 102 96 C 124 81, 148 64, 168 46"
              stroke="#0D0908"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {/* Inner highlight for wood texture */}
            <path
              d="M34 143 C 56 125, 79 113, 102 97 C 124 82, 147 65, 166 48"
              stroke="#4A3B32"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            {/* Sharp Thorns branching out */}
            {/* Thorn 1 - lower left */}
            <path d="M52 129 L 45 121 L 57 125 Z" fill="#0D0908" stroke="#78716C" strokeWidth="0.5" />
            {/* Thorn 2 - upward left */}
            <path d="M68 118 L 65 106 L 73 115 Z" fill="#0D0908" stroke="#78716C" strokeWidth="0.5" />
            {/* Thorn 3 - piercing through crown center */}
            <path d="M88 105 L 87 91 L 94 102 Z" fill="#0D0908" stroke="#78716C" strokeWidth="0.5" />
            {/* Thorn 4 - downward right */}
            <path d="M116 87 L 126 95 L 118 90 Z" fill="#0D0908" stroke="#78716C" strokeWidth="0.5" />
            {/* Thorn 5 - upper right */}
            <path d="M136 73 L 137 60 L 142 70 Z" fill="#0D0908" stroke="#78716C" strokeWidth="0.5" />
            {/* Thorn 6 - tip */}
            <path d="M154 58 L 165 52 L 158 55 Z" fill="#0D0908" stroke="#78716C" strokeWidth="0.5" />

            {/* Solitary briar-rose bud on the thorn stem */}
            <circle cx="102" cy="96" r="3.5" fill="#5C1D24" stroke="#C5A059" strokeWidth="0.8" />
          </g>

          {/* 3. THREE CRESTED OCEAN WAVES (Beneath the crown) */}
          <g id="three-waves" className="text-[#94A3B8]">
            {/* Wave 1 (Upper) */}
            <path
              d="M44 140 C 56 135, 68 135, 78 140 C 90 146, 110 146, 122 140 C 134 134, 146 135, 156 140"
              stroke="url(#silverGradient)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Wave 2 (Middle) */}
            <path
              d="M38 152 C 52 146, 66 146, 80 152 C 94 158, 108 158, 122 152 C 136 146, 150 147, 162 152"
              stroke="url(#silverGradient)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Wave 3 (Lower) */}
            <path
              d="M48 164 C 60 159, 74 159, 86 164 C 98 169, 114 169, 126 164 C 138 159, 146 160, 152 164"
              stroke="url(#silverGradient)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </g>

          {/* Gradients */}
          <defs>
            <linearGradient id="silverGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="35%" stopColor="#E2E8F0" />
              <stop offset="70%" stopColor="#94A3B8" />
              <stop offset="100%" stopColor="#64748B" />
            </linearGradient>
            <linearGradient id="silverBodyGradient" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#F8FAFC" />
              <stop offset="40%" stopColor="#CBD5E1" />
              <stop offset="85%" stopColor="#64748B" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Motto & Inscription */}
      {showMotto && (
        <div className="mt-3 space-y-1">
          <p className={`font-display tracking-[0.2em] uppercase text-[#EAD4A6] font-semibold ${current.title}`}>
            House of Thornrose
          </p>
          <div className="w-16 h-px bg-[#C5A059]/40 mx-auto" />
          <p className={`font-serif italic text-[#CDB896] leading-relaxed max-w-xs ${current.motto}`}>
            “What the tide conceals, time shall inherit.”
          </p>
          {showLatin && (
            <p className="text-[10px] font-serif italic text-[#8F775A] tracking-wider">
              Quod aestus occultat, tempus hereditabit.
            </p>
          )}
        </div>
      )}
    </div>
  );
};
