import React from 'react';

interface ArchitecturalFrameProps {
  caption: string;
  slotLabel?: string;
  aspectClass?: string;
  variant?: 'light' | 'dark';
  schematic?: 'marketplace' | 'matrix' | 'mobile-split' | 'mobile' | 'website' | 'portrait';
  size?: 'md' | 'lg';
  hoverScale?: boolean;
  hideCaption?: boolean;
  className?: string;
}

export function ArchitecturalFrame({
  caption,
  slotLabel,
  aspectClass = 'aspect-[16/10]',
  variant = 'light',
  schematic = 'marketplace',
  size = 'md',
  hoverScale = false,
  hideCaption = false,
  className = '',
}: ArchitecturalFrameProps) {
  const isDark = variant === 'dark';
  const bgClass = isDark
    ? 'bg-[#18181B] border-[#27272A] text-[#A1A1AA]'
    : 'bg-[#F7F7F7] dark:bg-[#121215] border-[#E4E4E7] dark:border-[#27272A] text-[#52525B] dark:text-[#A1A1AA]';
  const gridClass = isDark ? 'arch-grid-dark' : 'arch-grid';
  const strokeColor = isDark ? 'rgba(255,255,255,0.22)' : 'rgba(13,13,15,0.22)';
  const subtleFill = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(13,13,15,0.05)';
  const strongStroke = isDark ? 'rgba(255,255,255,0.45)' : 'rgba(13,13,15,0.4)';

  const svgSizeClass = size === 'lg' ? 'w-full max-w-[440px] h-auto' : 'w-full max-w-[260px] h-auto';

  return (
    <figure className={`flex flex-col ${className}`}>
      <div
        className={`relative w-full overflow-hidden border ${bgClass} ${gridClass} ${aspectClass} flex items-center justify-center p-6`}
      >
        {/* Corner registration crosshairs */}
        <span
          aria-hidden="true"
          className={`absolute top-2.5 start-2.5 w-3 h-3 border-t border-s ${
            isDark ? 'border-zinc-500' : 'border-zinc-400'
          }`}
        />
        <span
          aria-hidden="true"
          className={`absolute top-2.5 end-2.5 w-3 h-3 border-t border-e ${
            isDark ? 'border-zinc-500' : 'border-zinc-400'
          }`}
        />
        <span
          aria-hidden="true"
          className={`absolute bottom-2.5 start-2.5 w-3 h-3 border-b border-s ${
            isDark ? 'border-zinc-500' : 'border-zinc-400'
          }`}
        />
        <span
          aria-hidden="true"
          className={`absolute bottom-2.5 end-2.5 w-3 h-3 border-b border-e ${
            isDark ? 'border-zinc-500' : 'border-zinc-400'
          }`}
        />

        {slotLabel && (
          <span
            className={`absolute top-3 start-5 font-mono-label text-[11px] tracking-tight ${
              isDark ? 'text-[#A1A1AA]' : 'text-[#52525B]'
            }`}
          >
            {slotLabel}
          </span>
        )}

        {/* Domain-matched architectural wireframe schematic */}
        <div
          className={`w-full h-full flex items-center justify-center pointer-events-none select-none ${
            hoverScale
              ? 'transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]'
              : ''
          }`}
        >
          {schematic === 'portrait' && (
            <svg viewBox="0 0 180 220" className="w-36 h-44" fill="none" aria-hidden="true">
              <rect x="16" y="16" width="148" height="188" stroke={strokeColor} strokeWidth="1" />
              <circle cx="90" cy="82" r="28" stroke={strongStroke} strokeWidth="1.2" fill={subtleFill} />
              <path d="M40 184 C40 144, 140 144, 140 184" stroke={strongStroke} strokeWidth="1.2" fill={subtleFill} />
              <line x1="16" y1="16" x2="164" y2="204" stroke={strokeColor} strokeWidth="0.6" strokeDasharray="3 4" />
              <line x1="164" y1="16" x2="16" y2="204" stroke={strokeColor} strokeWidth="0.6" strokeDasharray="3 4" />
            </svg>
          )}

          {schematic === 'marketplace' && (
            <svg viewBox="0 0 320 180" className={svgSizeClass} fill="none" aria-hidden="true">
              <rect x="12" y="14" width="296" height="152" stroke={strokeColor} strokeWidth="1" fill={subtleFill} />
              <line x1="12" y1="40" x2="308" y2="40" stroke={strokeColor} strokeWidth="1" />
              <rect x="26" y="23" width="48" height="8" stroke={strongStroke} strokeWidth="1" />
              <rect x="236" y="22" width="58" height="10" fill={strongStroke} />
              <rect x="26" y="54" width="128" height="96" stroke={strongStroke} strokeWidth="1" />
              <rect x="168" y="54" width="126" height="42" stroke={strokeColor} strokeWidth="1" />
              <rect x="168" y="108" width="126" height="42" stroke={strokeColor} strokeWidth="1" />
            </svg>
          )}

          {schematic === 'matrix' && (
            <svg viewBox="0 0 320 180" className={svgSizeClass} fill="none" aria-hidden="true">
              <rect x="12" y="14" width="296" height="152" stroke={strokeColor} strokeWidth="1" fill={subtleFill} />
              <line x1="78" y1="14" x2="78" y2="166" stroke={strokeColor} strokeWidth="1" />
              <line x1="12" y1="46" x2="308" y2="46" stroke={strokeColor} strokeWidth="1" />
              <line x1="12" y1="86" x2="308" y2="86" stroke={strokeColor} strokeWidth="0.8" />
              <line x1="12" y1="126" x2="308" y2="126" stroke={strokeColor} strokeWidth="0.8" />
              <rect x="96" y="58" width="46" height="16" stroke={strongStroke} strokeWidth="1" />
              <rect x="156" y="58" width="46" height="16" fill={strongStroke} />
              <rect x="216" y="58" width="46" height="16" stroke={strongStroke} strokeWidth="1" />
              <rect x="96" y="98" width="46" height="16" fill={strongStroke} />
              <rect x="216" y="98" width="46" height="16" stroke={strongStroke} strokeWidth="1" />
              <rect x="96" y="136" width="46" height="16" stroke={strongStroke} strokeWidth="1" />
            </svg>
          )}

          {schematic === 'mobile-split' && (
            <svg viewBox="0 0 320 180" className={svgSizeClass} fill="none" aria-hidden="true">
              <rect x="24" y="20" width="76" height="140" rx="6" stroke={strongStroke} strokeWidth="1.2" fill={subtleFill} />
              <rect x="34" y="36" width="56" height="36" stroke={strokeColor} strokeWidth="1" />
              <line x1="34" y1="86" x2="90" y2="86" stroke={strongStroke} strokeWidth="1" />
              <line x1="34" y1="98" x2="76" y2="98" stroke={strokeColor} strokeWidth="1" />
              <rect x="34" y="128" width="56" height="16" fill={strongStroke} />
              <rect x="120" y="26" width="176" height="128" stroke={strokeColor} strokeWidth="1" fill={subtleFill} />
              <line x1="120" y1="54" x2="296" y2="54" stroke={strokeColor} strokeWidth="1" />
              <rect x="134" y="68" width="68" height="30" stroke={strongStroke} strokeWidth="1" />
              <rect x="214" y="68" width="68" height="30" stroke={strokeColor} strokeWidth="1" />
              <line x1="134" y1="116" x2="282" y2="116" stroke={strokeColor} strokeWidth="1" />
              <line x1="134" y1="132" x2="246" y2="132" stroke={strokeColor} strokeWidth="1" />
            </svg>
          )}

          {schematic === 'mobile' && (
            <svg viewBox="0 0 320 180" className={size === 'lg' ? 'w-full max-w-[380px] h-auto' : 'w-full max-w-[240px] h-auto'} fill="none" aria-hidden="true">
              <rect x="58" y="18" width="78" height="144" rx="6" stroke={strongStroke} strokeWidth="1.2" fill={subtleFill} />
              <rect x="70" y="34" width="54" height="42" stroke={strokeColor} strokeWidth="1" />
              <line x1="70" y1="90" x2="124" y2="90" stroke={strongStroke} strokeWidth="1" />
              <line x1="70" y1="104" x2="108" y2="104" stroke={strokeColor} strokeWidth="1" />
              <rect x="184" y="18" width="78" height="144" rx="6" stroke={strokeColor} strokeWidth="1" fill={subtleFill} />
              <circle cx="223" cy="64" r="18" stroke={strongStroke} strokeWidth="1" />
              <line x1="198" y1="98" x2="248" y2="98" stroke={strokeColor} strokeWidth="1" />
              <rect x="198" y="120" width="50" height="18" stroke={strongStroke} strokeWidth="1" />
            </svg>
          )}

          {schematic === 'website' && (
            <svg viewBox="0 0 320 180" className={svgSizeClass} fill="none" aria-hidden="true">
              <rect x="18" y="18" width="284" height="144" stroke={strokeColor} strokeWidth="1" fill={subtleFill} />
              <line x1="18" y1="42" x2="302" y2="42" stroke={strokeColor} strokeWidth="1" />
              <line x1="34" y1="68" x2="160" y2="68" stroke={strongStroke} strokeWidth="2" />
              <line x1="34" y1="84" x2="136" y2="84" stroke={strokeColor} strokeWidth="1" />
              <rect x="34" y="102" width="64" height="18" stroke={strongStroke} strokeWidth="1" />
              <rect x="184" y="58" width="100" height="86" stroke={strokeColor} strokeWidth="1" />
            </svg>
          )}
        </div>

        {!hideCaption && (
          <span
            className={`absolute bottom-3 inset-x-5 text-center text-[11px] font-mono-label truncate ${
              isDark ? 'text-[#A1A1AA]' : 'text-[#52525B]'
            }`}
          >
            {caption}
          </span>
        )}
      </div>
    </figure>
  );
}
