import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, Download } from 'lucide-react';
import type { Locale } from '../data/types';
import { portfolioData } from '../utils/portfolio';
import { clampPointerToBounds, normalizePointerOffset } from '../utils/heroMotion';
import { bstring, uiCopy } from '../data/translations';
import { usePrefersReducedMotion } from './MotionPrimitives';
import { HeroBackgroundField } from './HeroBackgroundField';
import { HeroFigmaHeadline } from './HeroFigmaHeadline';
import { HeroWireframeIllustration } from './HeroWireframeIllustration';

interface HeroSectionProps {
  locale: Locale;
  theme: 'light' | 'dark';
  onJumpToWork: () => void;
  onNavigateContact: () => void;
}

export function HeroSection({
  locale,
  theme,
  onJumpToWork,
  onNavigateContact,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();
  const [isPointerActive, setIsPointerActive] = useState(false);

  const { hero } = portfolioData;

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
      className="relative overflow-hidden hero-figma-grid border-b border-[#E4E4E7] dark:border-[#27272A] touch-pan-y transition-colors duration-300"
    >
      <HeroBackgroundField
        sectionRef={sectionRef}
        prefersReduced={prefersReduced}
        isPointerActive={isPointerActive}
        theme={theme}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Monochrome Figma Multi-Cursor Typography */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p
              data-testid="hero-eyebrow"
              className="text-[12px] font-mono text-zinc-400 dark:text-[#71717A] tracking-normal mb-5 transition-colors duration-300"
            >
              {bstring(hero.eyebrow, locale)}
            </p>

            <HeroFigmaHeadline locale={locale} />

            <p className="font-sans text-[15px] sm:text-base text-zinc-600 dark:text-[#A1A1AA] leading-[1.65] max-w-[54ch] mb-4 transition-colors duration-300">
              {bstring(hero.sub, locale)}
            </p>

            <p
              data-testid="hero-open-to-work"
              className="text-[13px] text-zinc-700 dark:text-[#D4D4D8] font-medium flex items-center gap-2 mb-7 transition-colors duration-300"
            >
              <span
                aria-hidden="true"
                className="inline-block w-1.5 h-1.5 bg-[#0D0D0F] dark:bg-[#F4F4F5] shrink-0 transition-colors duration-300"
              />
              <span>{bstring(hero.openToWork, locale)}</span>
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4 pt-1">
              <button
                type="button"
                onClick={onJumpToWork}
                className="inline-flex items-center justify-center gap-2 bg-[#0D0D0F] dark:bg-[#F4F4F5] text-white dark:text-[#0B0B0D] border-[1.5px] border-[#0D0D0F] dark:border-[#F4F4F5] hover:bg-white hover:text-[#0D0D0F] dark:hover:bg-transparent dark:hover:text-[#F4F4F5] px-6 py-3 text-sm font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer min-h-[44px]"
              >
                <span>{bstring(hero.buttons.primary, locale)}</span>
                <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href={hero.buttons.secondary.target}
                download="Dena_Elmasry_CV.pdf"
                className="inline-flex items-center justify-center gap-2 bg-white dark:bg-transparent text-[#0D0D0F] dark:text-[#F4F4F5] border-[1.5px] border-[#0D0D0F] dark:border-[#F4F4F5] hover:bg-[#0D0D0F] hover:text-white dark:hover:bg-[#F4F4F5] dark:hover:text-[#0B0B0D] px-6 py-3 text-sm font-medium transition-colors duration-150 whitespace-nowrap min-h-[44px]"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{bstring(hero.buttons.secondary, locale)}</span>
              </a>

              <a
                href={locale === 'ar' ? '/ar/contact' : '/contact'}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateContact();
                }}
                data-testid="hero-get-in-touch-link"
                className="group text-[13px] font-medium text-zinc-600 dark:text-zinc-400 hover:text-[#0D0D0F] dark:hover:text-white inline-flex items-center justify-center sm:justify-start gap-1.5 transition-colors duration-150 whitespace-nowrap min-h-[44px] px-1 cursor-pointer"
              >
                <span>{uiCopy.contact.getInTouch[locale]}</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                >
                  →
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Original Interactive Figma Multi-Frame Wireframe Illustration */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <HeroWireframeIllustration locale={locale} theme={theme} />
          </div>
        </div>
      </div>
    </section>
  );
}
