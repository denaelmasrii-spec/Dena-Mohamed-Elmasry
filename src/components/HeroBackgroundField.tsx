import React from 'react';
import {
  HERO_MONOCHROME_RADIAL_GRADIENT,
  HERO_MONOCHROME_RADIAL_GRADIENT_DARK,
} from '../utils/heroMotion';
import { HeroEngineeringCanvas } from './HeroEngineeringCanvas';

interface HeroBackgroundFieldProps {
  sectionRef: React.RefObject<HTMLElement | null>;
  prefersReduced: boolean;
  isPointerActive: boolean;
  theme: 'light' | 'dark';
}

export function HeroBackgroundField({
  sectionRef,
  prefersReduced,
  isPointerActive,
  theme,
}: HeroBackgroundFieldProps) {
  const isDark = theme === 'dark';
  const radialGradient = isDark
    ? HERO_MONOCHROME_RADIAL_GRADIENT_DARK
    : HERO_MONOCHROME_RADIAL_GRADIENT;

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
          style={{ background: radialGradient }}
        />
        <div
          className={`hidden sm:block absolute -bottom-28 left-[14%] w-[460px] h-[460px] rounded-full hero-ambient-glow-alt ${
            prefersReduced ? 'hero-motion-paused' : ''
          }`}
          style={{ background: radialGradient }}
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

      {/* 4. Subtle cursor-following monochrome spotlight glow (behind crisp canvas nodes) */}
      <div
        aria-hidden="true"
        data-testid="hero-glass-spotlight"
        className={`pointer-events-none absolute top-0 left-0 z-[3] w-[280px] h-[280px] rounded-full transition-opacity duration-300 ${
          prefersReduced ? 'opacity-50' : isPointerActive ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          transform: prefersReduced
            ? 'translate3d(calc(68% - 140px), calc(48% - 140px), 0)'
            : 'translate3d(calc(var(--spotlight-x, 50%) - 140px), calc(var(--spotlight-y, 50%) - 140px), 0)',
          background: radialGradient,
          border: isDark
            ? '1px solid rgba(255, 255, 255, 0.06)'
            : '1px solid rgba(13, 13, 15, 0.05)',
        }}
      />

      {/* 5. Interactive architectural contour waves, magnetic grid dots & traveling hairline pulses */}
      <HeroEngineeringCanvas
        sectionRef={sectionRef}
        prefersReduced={prefersReduced}
        theme={theme}
      />
    </>
  );
}
