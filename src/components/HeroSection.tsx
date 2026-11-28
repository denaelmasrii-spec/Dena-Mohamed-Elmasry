import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, Download } from 'lucide-react';
import type { Locale } from '../data/types';
import { portfolioData } from '../utils/portfolio';
import { clampPointerToBounds, normalizePointerOffset } from '../utils/heroMotion';
import { bstring } from '../data/translations';
import { usePrefersReducedMotion } from './MotionPrimitives';
import { HeroWireframeIllustration } from './HeroWireframeIllustration';

interface HeroSectionProps {
  locale: Locale;
  onJumpToWork: () => void;
}

export function HeroSection({ locale, onJumpToWork }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();
  const [isPointerActive, setIsPointerActive] = useState(false);

  const { hero } = portfolioData;
  const headline = hero.headlineOptions[hero.headlineDefault];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (prefersReduced) {
      section.style.setProperty('--spotlight-x', '68%');
      section.style.setProperty('--spotlight-y', '48%');
      section.style.setProperty('--px-norm-x', '0');
      section.style.setProperty('--px-norm-y', '0');
      return;
    }

    let rafId: number | null = null;
    let active = false;
    const rect0 = section.getBoundingClientRect();
    const initX = rect0.width * 0.68 || 640;
    const initY = rect0.height * 0.48 || 260;

    let currentX = initX;
    let currentY = initY;
    let targetX = initX;
    let targetY = initY;
    let currentNormX = 0;
    let currentNormY = 0;
    let targetNormX = 0;
    let targetNormY = 0;

    const applyVars = () => {
      section.style.setProperty('--spotlight-x', `${currentX.toFixed(1)}px`);
      section.style.setProperty('--spotlight-y', `${currentY.toFixed(1)}px`);
      section.style.setProperty('--px-norm-x', currentNormX.toFixed(4));
      section.style.setProperty('--px-norm-y', currentNormY.toFixed(4));
    };

    applyVars();

    const tick = () => {
      currentX += (targetX - currentX) * 0.24;
      currentY += (targetY - currentY) * 0.24;
      currentNormX += (targetNormX - currentNormX) * 0.16;
      currentNormY += (targetNormY - currentNormY) * 0.16;

      applyVars();

      const remaining =
        Math.abs(targetX - currentX) +
        Math.abs(targetY - currentY) +
        Math.abs(targetNormX - currentNormX) * 50 +
        Math.abs(targetNormY - currentNormY) * 50;

      if (remaining > 0.35 || active) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const ensureLoop = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const updateTargetFromPointer = (clientX: number, clientY: number) => {
      const rect = section.getBoundingClientRect();
      const clamped = clampPointerToBounds(
        clientX - rect.left,
        clientY - rect.top,
        rect.width,
        rect.height
      );
      const norm = normalizePointerOffset(clamped.x, clamped.y, rect.width, rect.height);
      targetX = clamped.x;
      targetY = clamped.y;
      targetNormX = norm.x;
      targetNormY = norm.y;
      if (!active) {
        active = true;
        setIsPointerActive(true);
      }
      ensureLoop();
    };

    const onPointerMove = (e: PointerEvent) => {
      updateTargetFromPointer(e.clientX, e.clientY);
    };

    const onPointerEnter = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      const clamped = clampPointerToBounds(
        e.clientX - rect.left,
        e.clientY - rect.top,
        rect.width,
        rect.height
      );
      currentX = clamped.x;
      currentY = clamped.y;
      updateTargetFromPointer(e.clientX, e.clientY);
    };

    const onPointerLeave = () => {
      active = false;
      targetNormX = 0;
      targetNormY = 0;
      setIsPointerActive(false);
      ensureLoop();
    };

    section.addEventListener('pointerenter', onPointerEnter, { passive: true });
    section.addEventListener('pointermove', onPointerMove, { passive: true });
    section.addEventListener('pointerleave', onPointerLeave);
    section.addEventListener('pointercancel', onPointerLeave);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      section.removeEventListener('pointerenter', onPointerEnter);
      section.removeEventListener('pointermove', onPointerMove);
      section.removeEventListener('pointerleave', onPointerLeave);
      section.removeEventListener('pointercancel', onPointerLeave);
    };
  }, [prefersReduced]);

  return (
    <section
      ref={sectionRef}
      data-testid="hero-section"
      data-spotlight-active={prefersReduced ? 'reduced' : isPointerActive ? 'true' : 'false'}
      className="relative overflow-hidden hero-figma-grid border-b border-[#E4E4E7] touch-pan-y"
    >
      {/* Illuminated & magnified Figma pixel grid revealed inside spotlight */}
      <div
        aria-hidden="true"
        data-testid="hero-grid-illuminated"
        className={`pointer-events-none absolute inset-0 z-[1] hero-figma-grid-illuminated transition-opacity duration-300 ${
          prefersReduced ? 'opacity-50' : isPointerActive ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Full-hero cursor-following Frosted Glass Spotlight Lens (static subtle sheen under reduced motion) */}
      <div
        aria-hidden="true"
        data-testid="hero-glass-spotlight"
        className={`pointer-events-none absolute top-0 left-0 z-[2] w-[300px] h-[300px] rounded-full transition-opacity duration-300 ${
          prefersReduced ? 'opacity-70' : isPointerActive ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          transform: prefersReduced
            ? 'translate3d(calc(68% - 150px), calc(48% - 150px), 0)'
            : 'translate3d(calc(var(--spotlight-x, 50%) - 150px), calc(var(--spotlight-y, 50%) - 150px), 0)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          background:
            'radial-gradient(circle at 38% 35%, rgba(255, 255, 255, 0.65) 0%, rgba(255, 255, 255, 0.34) 52%, rgba(255, 255, 255, 0.06) 82%, rgba(255, 255, 255, 0) 100%)',
          border: '1px solid rgba(13, 13, 15, 0.08)',
          boxShadow:
            'inset 0 1px 1px rgba(255, 255, 255, 0.9), 0 8px 32px rgba(13, 13, 15, 0.04)',
        }}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-8 py-14 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="py-2">
              <p className="font-mono-label text-xs sm:text-[13px] tracking-tight text-[#52525B] mb-6">
                {bstring(hero.eyebrow, locale)}
              </p>

              <h1
                className="font-editorial text-[#0D0D0F] type-display tracking-[-0.025em] font-medium mb-6"
                style={{ textWrap: 'balance' }}
              >
                {bstring(headline, locale)}
              </h1>

              <p className="text-base sm:text-lg text-[#52525B] leading-[1.65] max-w-[56ch] mb-8">
                {bstring(hero.sub, locale)}
              </p>

              {/* Monochrome availability line */}
              <div className="flex items-center gap-3 text-sm text-[#0D0D0F] font-medium mb-8">
                <span
                  aria-hidden="true"
                  className="inline-block w-2 h-2 bg-[#0D0D0F] shrink-0"
                />
                <span>{bstring(hero.openToWork, locale)}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onJumpToWork}
                className="inline-flex items-center justify-center gap-2 bg-[#0D0D0F] text-white border-[1.5px] border-[#0D0D0F] hover:bg-white hover:text-[#0D0D0F] px-6 py-3 text-sm font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer min-h-[44px]"
              >
                <span>{bstring(hero.buttons.primary, locale)}</span>
                <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href={hero.buttons.secondary.target}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#0D0D0F] border-[1.5px] border-[#0D0D0F] hover:bg-[#0D0D0F] hover:text-white px-6 py-3 text-sm font-medium transition-colors duration-150 whitespace-nowrap min-h-[44px]"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{bstring(hero.buttons.secondary, locale)}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Figma Pen-Tool & Responsive Wireframe Architectural Illustration */}
          <div className="lg:col-span-5 flex flex-col">
            <HeroWireframeIllustration locale={locale} />
          </div>
        </div>
      </div>
    </section>
  );
}
