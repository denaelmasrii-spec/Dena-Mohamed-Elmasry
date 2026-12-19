import React from 'react';
import {
  getHeroNodeToneColor,
  HERO_BACKDROP_NODES,
  HERO_MONOCHROME_RADIAL_GRADIENT,
  type HeroBackdropNode,
} from '../utils/heroMotion';

interface HeroBackgroundFieldProps {
  prefersReduced: boolean;
  isPointerActive: boolean;
}

function HeroNodeGlyph({ node }: { node: HeroBackdropNode }) {
  const strokeColor = getHeroNodeToneColor(node.tone);

  if (node.kind === 'plus') {
    return (
      <svg
        width={node.sizePx}
        height={node.sizePx}
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="block"
      >
        <path
          d="M8 1.5V14.5M1.5 8H14.5"
          stroke={strokeColor}
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <circle cx="8" cy="8" r="1.35" fill="#FFFFFF" stroke={strokeColor} strokeWidth="0.65" />
      </svg>
    );
  }

  return (
    <svg
      width={node.sizePx}
      height={node.sizePx}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="block"
    >
      <path
        d="M8 0.5C8.55 5.15 10.85 7.45 15.5 8C10.85 8.55 8.55 10.85 8 15.5C7.45 10.85 5.15 8.55 0.5 8C5.15 7.45 7.45 5.15 8 0.5Z"
        fill={strokeColor}
      />
      <circle cx="8" cy="8" r="1.45" fill="#FFFFFF" />
    </svg>
  );
}

export function HeroBackgroundField({
  prefersReduced,
  isPointerActive,
}: HeroBackgroundFieldProps) {
  return (
    <>
      {/* 1. Subtle 24px x 24px drifting monochrome Figma canvas pixel grid */}
      <div
        aria-hidden="true"
        data-testid="hero-grid-drift"
        className={`pointer-events-none absolute -inset-6 z-0 hero-grid-drift-layer ${
          prefersReduced ? 'hero-motion-paused' : ''
        }`}
      />

      {/* 2. Pure monochrome silver-charcoal ambient radial glows in open spaces */}
      <div
        aria-hidden="true"
        data-testid="hero-monochrome-glow"
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      >
        <div
          className={`absolute -top-24 right-[4%] w-[540px] h-[540px] rounded-full hero-ambient-glow ${
            prefersReduced ? 'hero-motion-paused' : ''
          }`}
          style={{ background: HERO_MONOCHROME_RADIAL_GRADIENT }}
        />
        <div
          className={`hidden sm:block absolute -bottom-28 left-[14%] w-[460px] h-[460px] rounded-full hero-ambient-glow-alt ${
            prefersReduced ? 'hero-motion-paused' : ''
          }`}
          style={{ background: HERO_MONOCHROME_RADIAL_GRADIENT }}
        />
      </div>

      {/* 3. Illuminated monochrome pixel grid revealed inside cursor spotlight */}
      <div
        aria-hidden="true"
        data-testid="hero-grid-illuminated"
        className={`pointer-events-none absolute inset-0 z-[2] hero-figma-grid-illuminated transition-opacity duration-300 ${
          prefersReduced ? 'opacity-50' : isPointerActive ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* 4. Scattered luminous (+) crosshairs & 4-point vector sparkles */}
      <div
        aria-hidden="true"
        data-testid="hero-accent-nodes"
        className="pointer-events-none absolute inset-0 z-[3] overflow-hidden"
      >
        {HERO_BACKDROP_NODES.map((node) => (
          <span
            key={node.id}
            data-node-kind={node.kind}
            data-node-tone={node.tone}
            className={`hero-accent-node ${
              prefersReduced ? 'hero-motion-paused' : ''
            } ${node.desktopOnly ? 'hidden lg:inline-flex' : 'inline-flex'} items-center justify-center`}
            style={{
              left: `${node.xPct}%`,
              top: `${node.yPct}%`,
              animationDuration: prefersReduced ? undefined : `${node.durationSec}s`,
              animationDelay: prefersReduced ? undefined : `${node.delaySec}s`,
            }}
          >
            <HeroNodeGlyph node={node} />
          </span>
        ))}
      </div>

      {/* 5. Cursor-following monochrome frosted-glass spotlight lens */}
      <div
        aria-hidden="true"
        data-testid="hero-glass-spotlight"
        className={`pointer-events-none absolute top-0 left-0 z-[4] w-[300px] h-[300px] rounded-full transition-opacity duration-300 ${
          prefersReduced ? 'opacity-70' : isPointerActive ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          transform: prefersReduced
            ? 'translate3d(calc(68% - 150px), calc(48% - 150px), 0)'
            : 'translate3d(calc(var(--spotlight-x, 50%) - 150px), calc(var(--spotlight-y, 50%) - 150px), 0)',
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
          background: HERO_MONOCHROME_RADIAL_GRADIENT,
          border: '1px solid rgba(13, 13, 15, 0.08)',
          boxShadow:
            'inset 0 1px 1px rgba(255, 255, 255, 0.9), 0 8px 28px rgba(13, 13, 15, 0.04)',
        }}
      />
    </>
  );
}
