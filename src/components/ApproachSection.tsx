import React, { useState } from 'react';
import type { Locale } from '../data/types';
import { portfolioData } from '../utils/portfolio';
import { bstring, uiCopy } from '../data/translations';
import { Reveal, usePrefersReducedMotion } from './MotionPrimitives';

interface ApproachSectionProps {
  locale: Locale;
}

function ApproachDiagram({ index }: { index: number }) {
  if (index === 0) {
    // 01: Roles and permissions first (row-scanning pulse + grid border glow on hover)
    return (
      <svg
        viewBox="0 0 220 96"
        className="w-full h-24 text-white"
        fill="none"
        aria-hidden="true"
        data-testid="approach-svg-0"
      >
        {/* Outer frame & grid borders */}
        <rect
          x="8"
          y="10"
          width="204"
          height="76"
          stroke="#27272A"
          strokeWidth="1"
          className="approach-matrix-grid-line"
        />
        <line
          x1="68"
          y1="10"
          x2="68"
          y2="86"
          stroke="#27272A"
          strokeWidth="1"
          className="approach-matrix-grid-line"
        />
        <line
          x1="8"
          y1="36"
          x2="212"
          y2="36"
          stroke="#27272A"
          strokeWidth="1"
          className="approach-matrix-grid-line"
        />
        <line
          x1="8"
          y1="61"
          x2="212"
          y2="61"
          stroke="#27272A"
          strokeWidth="1"
          className="approach-matrix-grid-line"
        />

        {/* Row 0: Full access */}
        <g
          className="approach-matrix-row"
          data-row="0"
          style={{ '--row-idx': 0 } as React.CSSProperties}
        >
          <line x1="18" y1="23" x2="54" y2="23" stroke="#FFFFFF" strokeWidth="1.5" className="approach-active-stroke" />
          <rect x="84" y="18" width="28" height="10" fill="#FFFFFF" />
          <rect x="124" y="18" width="28" height="10" fill="#FFFFFF" />
          <rect x="164" y="18" width="28" height="10" fill="#FFFFFF" />
        </g>

        {/* Row 1: Scoped role */}
        <g
          className="approach-matrix-row"
          data-row="1"
          style={{ '--row-idx': 1 } as React.CSSProperties}
        >
          <line x1="18" y1="48" x2="48" y2="48" stroke="#FFFFFF" strokeWidth="1.5" className="approach-active-stroke" />
          <rect x="84" y="43" width="28" height="10" fill="#FFFFFF" />
          <rect x="124" y="43" width="28" height="10" stroke="#52525B" strokeWidth="1" opacity="0.55" />
          <rect x="164" y="43" width="28" height="10" fill="#FFFFFF" />
        </g>

        {/* Row 2: Restricted role */}
        <g
          className="approach-matrix-row"
          data-row="2"
          style={{ '--row-idx': 2 } as React.CSSProperties}
        >
          <line x1="18" y1="73" x2="52" y2="73" stroke="#FFFFFF" strokeWidth="1.5" className="approach-active-stroke" />
          <rect x="84" y="68" width="28" height="10" fill="#FFFFFF" />
          <rect x="124" y="68" width="28" height="10" stroke="#52525B" strokeWidth="1" opacity="0.55" />
          <rect x="164" y="68" width="28" height="10" stroke="#52525B" strokeWidth="1" opacity="0.55" />
        </g>
      </svg>
    );
  }

  if (index === 1) {
    // 02: Systems that work in both directions (LTR <-> RTL Mirroring + outline trace)
    return (
      <svg
        viewBox="0 0 220 96"
        className="w-full h-24 text-white"
        fill="none"
        aria-hidden="true"
        data-testid="approach-svg-1"
      >
        {/* Left (LTR) Card Outline + Luminous Trace */}
        <rect x="8" y="10" width="88" height="76" stroke="#3F3F46" strokeWidth="1" />
        <rect
          x="8"
          y="10"
          width="88"
          height="76"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          className="approach-trace-rect"
        />
        <line
          x1="20"
          y1="26"
          x2="62"
          y2="26"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          className="approach-mirror-bar approach-active-stroke"
          style={{ '--mirror-dx': '22px' } as React.CSSProperties}
        />
        <line
          x1="20"
          y1="40"
          x2="80"
          y2="40"
          stroke="#71717A"
          strokeWidth="1"
          className="approach-mirror-bar"
          style={{ '--mirror-dx': '4px' } as React.CSSProperties}
        />
        <rect
          x="20"
          y="54"
          width="32"
          height="18"
          stroke="#FFFFFF"
          strokeWidth="1"
          className="approach-mirror-bar approach-active-stroke"
          style={{ '--mirror-dx': '32px' } as React.CSSProperties}
        />

        {/* Center Double-Arrow (<->) */}
        <g className="approach-mirror-arrow">
          <path
            d="M102 48 L118 48 M114 44 L118 48 L114 52 M106 44 L102 48 L106 52"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="approach-active-stroke"
          />
        </g>

        {/* Right (RTL) Card Outline + Luminous Trace */}
        <rect x="124" y="10" width="88" height="76" stroke="#3F3F46" strokeWidth="1" />
        <rect
          x="124"
          y="10"
          width="88"
          height="76"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          className="approach-trace-rect"
          style={{ animationDelay: '-2.4s' }}
        />
        <line
          x1="158"
          y1="26"
          x2="200"
          y2="26"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          className="approach-mirror-bar approach-active-stroke"
          style={{ '--mirror-dx': '-22px' } as React.CSSProperties}
        />
        <line
          x1="140"
          y1="40"
          x2="200"
          y2="40"
          stroke="#71717A"
          strokeWidth="1"
          className="approach-mirror-bar"
          style={{ '--mirror-dx': '-4px' } as React.CSSProperties}
        />
        <rect
          x="168"
          y="54"
          width="32"
          height="18"
          stroke="#FFFFFF"
          strokeWidth="1"
          className="approach-mirror-bar approach-active-stroke"
          style={{ '--mirror-dx': '-32px' } as React.CSSProperties}
        />
      </svg>
    );
  }

  // 03: AI speeds me up. The decisions stay mine. (Light pulse -> Human approval glow)
  return (
    <svg
      viewBox="0 0 220 96"
      className="w-full h-24 text-white"
      fill="none"
      aria-hidden="true"
      data-testid="approach-svg-2"
    >
      {/* Left AI Input Node */}
      <rect
        x="10"
        y="28"
        width="44"
        height="40"
        stroke="#FFFFFF"
        strokeWidth="1.2"
        className="approach-active-stroke"
      />
      <circle cx="32" cy="48" r="6" fill="#FFFFFF" opacity="0.9" />

      {/* Dashed connector line */}
      <line
        x1="54"
        y1="48"
        x2="88"
        y2="48"
        stroke="#A1A1AA"
        strokeWidth="1"
        strokeDasharray="3 3"
        className="approach-dash-line"
      />

      {/* Middle Wireframe Node */}
      <rect x="88" y="22" width="44" height="52" stroke="#52525B" strokeWidth="1" fill="#141417" fillOpacity="0.65" />
      <line x1="98" y1="36" x2="122" y2="36" stroke="#A1A1AA" strokeWidth="1" />
      <line x1="98" y1="48" x2="122" y2="48" stroke="#A1A1AA" strokeWidth="1" />
      <line x1="98" y1="60" x2="114" y2="60" stroke="#A1A1AA" strokeWidth="1" />

      {/* Right Connector into Decision Node */}
      <line
        x1="132"
        y1="48"
        x2="164"
        y2="48"
        stroke="#A1A1AA"
        strokeWidth="1"
        strokeDasharray="3 3"
        className="approach-dash-line"
      />

      {/* Continuous Traveling Glowing Light Pulse (AI -> Wireframe -> Human Decision) */}
      <g className="approach-ai-spark">
        <circle cx="32" cy="48" r="7" fill="#FFFFFF" fillOpacity="0.22" />
        <circle cx="32" cy="48" r="3" fill="#FFFFFF" />
      </g>

      {/* Right Human Approval Node [✓] */}
      <g className="approach-human-node">
        <rect
          x="164"
          y="24"
          width="46"
          height="48"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          className="approach-active-stroke"
        />
        <path
          d="M177 48 L184 55 L198 41"
          stroke="#FFFFFF"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="approach-active-stroke"
        />
      </g>
    </svg>
  );
}

function LuminousDiagramCard({ index }: { index: number }) {
  const prefersReduced = usePrefersReducedMotion();
  const [hovered, setHovered] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height, e.clientY - rect.top));
    e.currentTarget.style.setProperty('--spotlight-x', `${x.toFixed(1)}px`);
    e.currentTarget.style.setProperty('--spotlight-y', `${y.toFixed(1)}px`);
  };

  return (
    <div
      data-testid={`approach-card-${index}`}
      data-hovered={hovered ? 'true' : 'false'}
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={(e) => {
        setHovered(false);
        e.currentTarget.style.setProperty('--spotlight-x', '50%');
        e.currentTarget.style.setProperty('--spotlight-y', '50%');
      }}
      className="approach-diagram-card group relative overflow-hidden mb-6 bg-[#141417] dark:bg-[#121215] border border-[#27272A] p-4"
    >
      {/* Subtle ambient idle glow + cursor-tracking radial spotlight */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 approach-card-spotlight transition-opacity duration-300 ${
          hovered ? 'opacity-100' : 'opacity-50'
        }`}
      />

      {/* Diagonal metallic light sweep shimmer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 z-[1] approach-shimmer"
      />

      {/* Luminous SVG Diagram */}
      <div className="relative z-10">
        <ApproachDiagram index={index} />
      </div>
    </div>
  );
}

export function ApproachSection({ locale }: ApproachSectionProps) {
  return (
    <section
      id="approach"
      className="dark-section bg-[#0D0D0F] dark:bg-[#0B0B0D] text-white dark:text-[#F4F4F5] py-14 lg:py-24 border-b border-[#27272A] transition-colors duration-300"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        <Reveal className="mb-12 max-w-[70ch]">
          <p className="font-mono-label text-xs tracking-tight text-[#A1A1AA] mb-4">
            {uiCopy.sections.approachEyebrow[locale]}
          </p>
          <h2
            className="font-editorial type-h2 font-medium tracking-tight text-white"
            style={{ textWrap: 'balance' }}
          >
            {uiCopy.sections.approachTitle[locale]}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-[#27272A] divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-[#27272A]">
          {portfolioData.approach.map((pillar, idx) => (
            <Reveal
              key={pillar.n}
              delay={idx * 0.08}
              className="py-8 md:py-10 md:px-8 first:ps-0 last:pe-0 flex flex-col justify-between gap-6"
            >
              <div>
                <LuminousDiagramCard index={idx} />

                <span className="font-mono-label text-xs text-[#A1A1AA] block mb-4">
                  {pillar.n}
                </span>

                <h3 className="font-editorial type-h4 font-medium text-white tracking-tight mb-4">
                  {bstring(pillar.title, locale)}
                </h3>

                <p className="text-sm text-zinc-300 leading-relaxed max-w-[70ch]">
                  {bstring(pillar.body, locale)}
                </p>
              </div>

              <div className="pt-4 border-t border-[#27272A] flex flex-wrap gap-x-2 gap-y-1 text-xs font-mono-label text-[#A1A1AA]">
                {pillar.evidence.map((slug, i) => (
                  <React.Fragment key={slug}>
                    <span>{slug}</span>
                    {i < pillar.evidence.length - 1 && <span aria-hidden="true">·</span>}
                  </React.Fragment>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
