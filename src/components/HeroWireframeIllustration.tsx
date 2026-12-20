import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { Locale } from '../data/types';

interface HeroWireframeIllustrationProps {
  locale: Locale;
  theme: 'light' | 'dark';
}

export function HeroWireframeIllustration({ locale, theme }: HeroWireframeIllustrationProps) {
  const isRtl = locale === 'ar';
  const isDark = theme === 'dark';

  const ink = isDark ? '#F4F4F5' : '#0D0D0F';
  const muted = isDark ? '#A1A1AA' : '#71717A';
  const surfaceBg = isDark ? '#0B0B0D' : '#FFFFFF';

  const ariaDescription = isRtl
    ? 'رسم معماري تفاعلي لإطار سلكي لسطح المكتب والهاتف بأداة القلم ونقاط بيزييه في Figma'
    : 'Architectural Figma wireframe illustration showing a 16:10 desktop frame, an overlapping frosted mobile screen, Bezier anchor nodes, and pen tool paths';

  return (
    <div
      data-testid="hero-wireframe-illustration"
      role="img"
      aria-label={ariaDescription}
      className="relative w-full h-full min-h-[340px] sm:min-h-[390px] flex items-center justify-center select-none py-4 px-2 sm:px-3"
    >
      {/* Dashed Selection Bounding Box wrapping the responsive composition */}
      <div
        data-testid="figma-selection-box"
        aria-hidden="true"
        className="relative w-full max-w-[490px] border border-dashed border-[#71717A]/75 dark:border-zinc-600 p-4 sm:p-6 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
      >
        {/* 4 Corner Bezier / Frame Anchor Nodes */}
        <span className="absolute -top-1 -start-1 w-2 h-2 bg-white dark:bg-[#0B0B0D] border-[1.5px] border-[#0D0D0F] dark:border-[#F4F4F5]" />
        <span className="absolute -top-1 -end-1 w-2 h-2 bg-white dark:bg-[#0B0B0D] border-[1.5px] border-[#0D0D0F] dark:border-[#F4F4F5]" />
        <span className="absolute -bottom-1 -start-1 w-2 h-2 bg-white dark:bg-[#0B0B0D] border-[1.5px] border-[#0D0D0F] dark:border-[#F4F4F5]" />
        <span className="absolute -bottom-1 -end-1 w-2 h-2 bg-white dark:bg-[#0B0B0D] border-[1.5px] border-[#0D0D0F] dark:border-[#F4F4F5]" />

        {/* Floating Monochrome Pills (top edge) */}
        <div
          className="absolute -top-3.5 start-4 z-30 flex items-center gap-1.5 bg-white/95 dark:bg-[#121215]/95 backdrop-blur-sm border border-[#0D0D0F]/25 dark:border-[#27272A] px-2.5 py-0.5 text-[11px] font-mono-label text-[#0D0D0F] dark:text-[#F4F4F5] shadow-[0_2px_8px_rgba(13,13,15,0.04)] dark:shadow-black/40 transition-colors duration-300"
          style={{
            transform:
              'translate3d(calc(var(--px-norm-x, 0) * 5px), calc(var(--px-norm-y, 0) * 4px), 0)',
          }}
        >
          <span className="inline-block w-1.5 h-1.5 border border-[#0D0D0F] dark:border-[#F4F4F5]" />
          <span>Auto Layout</span>
        </div>

        <div
          className="absolute -top-3.5 end-4 z-30 bg-white/95 dark:bg-[#121215]/95 backdrop-blur-sm border border-[#0D0D0F]/25 dark:border-[#27272A] px-2.5 py-0.5 text-[11px] font-mono-label text-[#52525B] dark:text-[#A1A1AA] shadow-[0_2px_8px_rgba(13,13,15,0.04)] dark:shadow-black/40 transition-colors duration-300"
          style={{
            transform:
              'translate3d(calc(var(--px-norm-x, 0) * 5px), calc(var(--px-norm-y, 0) * 4px), 0)',
          }}
        >
          RTL / LTR
        </div>

        {/* Background Layer: 16:10 Desktop Browser / Screen Outline */}
        <div
          data-testid="wireframe-desktop-layer"
          className="relative z-10 w-[92%] me-auto aspect-[16/10] bg-white/85 dark:bg-[#121215]/90 backdrop-blur-sm border-[1.5px] border-[#0D0D0F] dark:border-[#F4F4F5] flex flex-col overflow-hidden transition-colors duration-300"
          style={{
            transform:
              'translate3d(calc(var(--px-norm-x, 0) * 4px), calc(var(--px-norm-y, 0) * 3px), 0)',
          }}
        >
          {/* Browser Window Top Bar */}
          <div className="h-7 border-b border-[#0D0D0F]/20 dark:border-[#27272A] bg-[#F7F7F7]/80 dark:bg-[#18181B]/90 px-3 flex items-center justify-between gap-3 shrink-0 transition-colors duration-300">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full border border-[#71717A] dark:border-zinc-500" />
              <span className="w-2 h-2 rounded-full border border-[#71717A] dark:border-zinc-500" />
              <span className="w-2 h-2 rounded-full border border-[#71717A] dark:border-zinc-500" />
            </div>
            <div className="h-2.5 w-28 sm:w-36 border border-[#71717A]/40 dark:border-zinc-700 bg-white/80 dark:bg-[#0B0B0D]/70" />
            <div className="w-6 h-1.5 bg-[#71717A]/40 dark:bg-zinc-600" />
          </div>

          {/* Desktop Wireframe Content SVG (animated stroke-dashoffset draw-in) */}
          <svg
            viewBox="0 0 320 175"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Sidebar divider */}
            <line
              x1="76"
              y1="0"
              x2="76"
              y2="175"
              stroke={muted}
              strokeOpacity="0.35"
              strokeWidth="1"
              className="hero-vector-stroke"
              style={{ '--dash-length': '180', '--draw-delay': '60ms' } as React.CSSProperties}
            />

            {/* Sidebar wireframe nav items */}
            <rect
              x="14"
              y="18"
              width="48"
              height="9"
              stroke={ink}
              strokeWidth="1.2"
              className="hero-vector-stroke"
              style={{ '--dash-length': '130', '--draw-delay': '120ms' } as React.CSSProperties}
            />
            {[40, 56, 72, 88, 104].map((y, idx) => (
              <line
                key={y}
                x1="14"
                y1={y}
                x2={idx === 1 ? '56' : '48'}
                y2={y}
                stroke={idx === 1 ? ink : muted}
                strokeOpacity={idx === 1 ? '0.9' : '0.45'}
                strokeWidth="1.5"
                className="hero-vector-stroke"
                style={{ '--dash-length': '60', '--draw-delay': `${160 + idx * 45}ms` } as React.CSSProperties}
              />
            ))}

            {/* Main content header bar */}
            <line
              x1="94"
              y1="22"
              x2="176"
              y2="22"
              stroke={ink}
              strokeWidth="2"
              className="hero-vector-stroke"
              style={{ '--dash-length': '100', '--draw-delay': '180ms' } as React.CSSProperties}
            />
            <line
              x1="94"
              y1="32"
              x2="218"
              y2="32"
              stroke={muted}
              strokeOpacity="0.55"
              strokeWidth="1.2"
              className="hero-vector-stroke"
              style={{ '--dash-length': '140', '--draw-delay': '220ms' } as React.CSSProperties}
            />

            {/* Top two wireframe layout cards */}
            <rect
              x="94"
              y="46"
              width="96"
              height="48"
              stroke={ink}
              strokeOpacity="0.75"
              strokeWidth="1.2"
              className="hero-vector-stroke"
              style={{ '--dash-length': '300', '--draw-delay': '260ms' } as React.CSSProperties}
            />
            <rect
              x="200"
              y="46"
              width="102"
              height="48"
              stroke={muted}
              strokeOpacity="0.65"
              strokeWidth="1.2"
              className="hero-vector-stroke"
              style={{ '--dash-length': '310', '--draw-delay': '320ms' } as React.CSSProperties}
            />

            {/* Mini inner strokes inside top cards */}
            <line
              x1="104"
              y1="60"
              x2="146"
              y2="60"
              stroke={ink}
              strokeWidth="1.5"
              className="hero-vector-stroke"
              style={{ '--dash-length': '50', '--draw-delay': '360ms' } as React.CSSProperties}
            />
            <line
              x1="104"
              y1="72"
              x2="174"
              y2="72"
              stroke={muted}
              strokeOpacity="0.5"
              strokeWidth="1.2"
              className="hero-vector-stroke"
              style={{ '--dash-length': '80', '--draw-delay': '400ms' } as React.CSSProperties}
            />
            <line
              x1="210"
              y1="60"
              x2="256"
              y2="60"
              stroke={muted}
              strokeWidth="1.5"
              className="hero-vector-stroke"
              style={{ '--dash-length': '50', '--draw-delay': '420ms' } as React.CSSProperties}
            />

            {/* Lower content data table wireframe grid */}
            <rect
              x="94"
              y="106"
              width="208"
              height="52"
              stroke={muted}
              strokeOpacity="0.55"
              strokeWidth="1.1"
              className="hero-vector-stroke"
              style={{ '--dash-length': '540', '--draw-delay': '440ms' } as React.CSSProperties}
            />
            <line
              x1="94"
              y1="123"
              x2="302"
              y2="123"
              stroke={muted}
              strokeOpacity="0.35"
              strokeWidth="1"
              className="hero-vector-stroke"
              style={{ '--dash-length': '220', '--draw-delay': '490ms' } as React.CSSProperties}
            />
            <line
              x1="94"
              y1="140"
              x2="302"
              y2="140"
              stroke={muted}
              strokeOpacity="0.35"
              strokeWidth="1"
              className="hero-vector-stroke"
              style={{ '--dash-length': '220', '--draw-delay': '530ms' } as React.CSSProperties}
            />
          </svg>
        </div>

        {/* Foreground Overlapping Layer: Frosted Glass Mobile App Screen Outline */}
        <div
          data-testid="wireframe-mobile-layer"
          className="relative z-20 -mt-20 sm:-mt-24 ms-auto w-[142px] sm:w-[160px] bg-white/80 dark:bg-[#121215]/90 backdrop-blur-md border-[1.5px] border-[#0D0D0F] dark:border-[#F4F4F5] shadow-[0_14px_34px_rgba(13,13,15,0.08)] dark:shadow-black/50 p-3 flex flex-col gap-2.5 transition-colors duration-300"
          style={{
            transform:
              'translate3d(calc(var(--px-norm-x, 0) * 10px), calc(var(--px-norm-y, 0) * 8px), 0)',
          }}
        >
          {/* Mobile corner anchor dots */}
          <span className="absolute -top-1 -start-1 w-1.5 h-1.5 bg-white dark:bg-[#0B0B0D] border border-[#0D0D0F] dark:border-[#F4F4F5]" />
          <span className="absolute -bottom-1 -end-1 w-1.5 h-1.5 bg-white dark:bg-[#0B0B0D] border border-[#0D0D0F] dark:border-[#F4F4F5]" />

          {/* Status notch / header */}
          <div className="flex items-center justify-between pb-1.5 border-b border-[#0D0D0F]/15 dark:border-[#27272A]">
            <span className="w-8 h-1 bg-[#0D0D0F] dark:bg-[#F4F4F5]" />
            <span className="w-3 h-3 border border-[#0D0D0F] dark:border-[#F4F4F5]" />
          </div>

          {/* Mobile wireframe blocks */}
          <div className="border border-[#0D0D0F]/80 dark:border-zinc-500 bg-white/75 dark:bg-[#0B0B0D]/60 p-2 space-y-1.5">
            <div className="h-1.5 w-14 bg-[#0D0D0F] dark:bg-[#F4F4F5]" />
            <div className="h-1 w-20 bg-[#71717A]/55 dark:bg-zinc-500" />
            <div className="h-8 w-full border border-dashed border-[#71717A]/60 dark:border-zinc-600 mt-1" />
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <div className="h-9 border border-[#71717A]/65 dark:border-zinc-600 bg-white/70 dark:bg-[#0B0B0D]/50 p-1.5 flex flex-col justify-between">
              <span className="h-1 w-6 bg-[#0D0D0F]/80 dark:bg-[#F4F4F5]/80" />
              <span className="h-1 w-8 bg-[#71717A]/45 dark:bg-zinc-500" />
            </div>
            <div className="h-9 border border-[#71717A]/65 dark:border-zinc-600 bg-white/70 dark:bg-[#0B0B0D]/50 p-1.5 flex flex-col justify-between">
              <span className="h-1 w-7 bg-[#0D0D0F]/80 dark:bg-[#F4F4F5]/80" />
              <span className="h-1 w-5 bg-[#71717A]/45 dark:bg-zinc-500" />
            </div>
          </div>

          {/* Mobile bottom nav bar stroke */}
          <div className="pt-1.5 border-t border-[#0D0D0F]/15 dark:border-[#27272A] flex items-center justify-around">
            <span className="w-2.5 h-2.5 bg-[#0D0D0F] dark:bg-[#F4F4F5]" />
            <span className="w-2.5 h-2.5 border border-[#71717A] dark:border-zinc-500" />
            <span className="w-2.5 h-2.5 border border-[#71717A] dark:border-zinc-500" />
          </div>
        </div>

        {/* Vector Pen-Tool Overlay connecting Desktop canvas to Mobile screen */}
        <div
          className="pointer-events-none absolute inset-0 w-full h-full z-25 transition-transform duration-200 ease-out"
          aria-hidden="true"
          style={{
            transform:
              'translate3d(calc(var(--px-norm-x, 0) * 7px), calc(var(--px-norm-y, 0) * 5px), 0)',
          }}
        >
          <svg
            viewBox="0 0 440 280"
            className="w-full h-full overflow-visible rtl:-scale-x-100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Bezier tangent handle lines */}
            <line
              x1="106"
              y1="212"
              x2="178"
              y2="212"
              stroke={muted}
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <line
              x1="264"
              y1="152"
              x2="202"
              y2="152"
              stroke={muted}
              strokeWidth="1"
              strokeDasharray="3 3"
            />

            {/* Primary smooth Bezier vector path animated on load */}
            <path
              d="M 106 212 C 178 212, 184 152, 264 152"
              stroke={ink}
              strokeWidth="1.5"
              strokeLinecap="round"
              className="hero-vector-stroke"
              style={{ '--dash-length': '250', '--draw-delay': '420ms' } as React.CSSProperties}
            />

            {/* Tangent control handle circles */}
            <circle cx="178" cy="212" r="3" fill={surfaceBg} stroke={muted} strokeWidth="1.2" />
            <circle cx="202" cy="152" r="3" fill={surfaceBg} stroke={muted} strokeWidth="1.2" />

            {/* Bezier anchor square nodes at curve endpoints */}
            <rect
              x="102.5"
              y="208.5"
              width="7"
              height="7"
              fill={surfaceBg}
              stroke={ink}
              strokeWidth="1.5"
            />
            <rect
              x="260.5"
              y="148.5"
              width="7"
              height="7"
              fill={ink}
              stroke={ink}
              strokeWidth="1.5"
            />

            {/* Iconic Figma Pen Tool Nib positioned cleanly at curve endpoint */}
            <g transform="translate(263, 151) scale(1.05)">
              <path
                d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"
                fill={surfaceBg}
                stroke={ink}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 19l7-7 3 3-7 7-3-3z"
                fill={ink}
                stroke={ink}
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M2 2l7.586 7.586"
                stroke={ink}
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <circle cx="11" cy="11" r="2" fill={surfaceBg} stroke={ink} strokeWidth="1.4" />
            </g>
          </svg>
        </div>

        {/* Bottom Floating Monochrome Dimension Pill */}
        <div
          className="absolute -bottom-3.5 start-4 z-30 inline-flex items-center gap-1.5 bg-white/95 dark:bg-[#121215]/95 backdrop-blur-sm border border-[#0D0D0F]/25 dark:border-[#27272A] px-2.5 py-0.5 text-[11px] font-mono-label text-[#0D0D0F] dark:text-[#F4F4F5] tabular-nums shadow-[0_2px_8px_rgba(13,13,15,0.04)] dark:shadow-black/40 transition-colors duration-300"
          style={{
            transform:
              'translate3d(calc(var(--px-norm-x, 0) * 5px), calc(var(--px-norm-y, 0) * 4px), 0)',
          }}
        >
          <span>1440px</span>
          <ArrowRight className="w-3 h-3 rtl:rotate-180" aria-hidden="true" />
          <span>390px</span>
        </div>
      </div>
    </div>
  );
}
