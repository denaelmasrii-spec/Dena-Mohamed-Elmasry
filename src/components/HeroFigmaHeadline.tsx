import React, { useEffect, useState } from 'react';
import type { Locale } from '../data/types';
import { usePrefersReducedMotion } from './MotionPrimitives';

interface HeroFigmaHeadlineProps {
  locale: Locale;
}

type AnimPhase = 'idle' | 'select' | 'erase' | 'type' | 'settle';

function FigmaPointerSvg() {
  return (
    <svg
      width="14"
      height="16"
      viewBox="0 0 14 16"
      fill="none"
      aria-hidden="true"
      className="shrink-0 drop-shadow-sm"
    >
      <path
        d="M1.5 1L12.5 7.4L7.2 8.7L4.7 14.2L1.5 1Z"
        className="fill-[#0D0D0F] stroke-white dark:fill-[#F4F4F5] dark:stroke-[#0B0B0D] transition-colors duration-300"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeroFigmaHeadline({ locale }: HeroFigmaHeadlineProps) {
  const prefersReduced = usePrefersReducedMotion();
  const isAr = locale === 'ar';

  const fullWord = isAr ? 'مصممة منتجات' : 'Product Designer';
  const [phase, setPhase] = useState<AnimPhase>('idle');
  const [visibleChars, setVisibleChars] = useState<number>(fullWord.length);
  const [tagIndex, setTagIndex] = useState<number>(0);

  const cursorTag = tagIndex % 2 === 0 ? 'UX' : 'PM';

  // Reset typed string cleanly when locale switches
  useEffect(() => {
    setPhase('idle');
    setVisibleChars(fullWord.length);
  }, [fullWord]);

  // Smooth looping Figma selection & typing animation
  useEffect(() => {
    if (prefersReduced) {
      setPhase('idle');
      setVisibleChars(fullWord.length);
      return;
    }

    let timer: number;

    if (phase === 'idle') {
      timer = window.setTimeout(() => setPhase('select'), 1800);
    } else if (phase === 'select') {
      timer = window.setTimeout(() => setPhase('erase'), 1050);
    } else if (phase === 'erase') {
      timer = window.setTimeout(() => {
        setVisibleChars(0);
        setPhase('type');
      }, 280);
    } else if (phase === 'type') {
      if (visibleChars < fullWord.length) {
        timer = window.setTimeout(() => {
          setVisibleChars((prev) => Math.min(fullWord.length, prev + 1));
        }, isAr ? 80 : 68);
      } else {
        timer = window.setTimeout(() => setPhase('settle'), 450);
      }
    } else {
      timer = window.setTimeout(() => {
        setTagIndex((prev) => prev + 1);
        setPhase('idle');
      }, 2200);
    }

    return () => window.clearTimeout(timer);
  }, [phase, visibleChars, fullWord, isAr, prefersReduced]);

  const showSelectionBox = !prefersReduced && phase === 'select';
  const showCursor = !prefersReduced && (phase === 'select' || phase === 'erase' || phase === 'type' || phase === 'settle');
  const displayWord =
    prefersReduced || phase === 'idle' || phase === 'select' || phase === 'settle'
      ? fullWord
      : fullWord.slice(0, visibleChars);

  return (
    <h1
      data-testid="hero-figma-headline"
      className="tracking-[-0.03em] leading-[1.08] mb-6"
    >
      {/* Line 1: Sculpted Frosted Translucent Glass Text in Newsreader */}
      <span className="block w-fit mb-2.5 font-newsreader font-semibold text-[48px] md:text-[62px] leading-[1.08] tracking-[-0.02em] bg-gradient-to-b from-zinc-400/75 via-zinc-500/45 to-zinc-300/30 dark:from-white/60 dark:via-zinc-300/35 dark:to-white/15 bg-clip-text text-transparent drop-shadow-[0_1px_1px_rgba(255,255,255,0.85)] dark:drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)] hero-glass-text transition-colors duration-300">
        {isAr ? 'أهلاً، أنا' : 'Hello, I am'}
      </span>

      {/* Line 2: Newsreader Editorial Display */}
      <span className="block font-newsreader font-semibold text-[#0D0D0F] dark:text-[#F4F4F5] text-[48px] md:text-[62px] leading-[1.08] tracking-[-0.02em] transition-colors duration-300">
        {isAr ? 'دينا المصري،' : 'Dena Elmasry,'}
      </span>

      {/* Line 3: Interactive Figma Selection & Typing Loop in Newsreader */}
      <span className="block font-newsreader font-semibold text-[#0D0D0F] dark:text-[#F4F4F5] text-[48px] md:text-[62px] leading-[1.08] tracking-[-0.02em] min-h-[1.12em] transition-colors duration-300">
        {!isAr && <span>a </span>}
        <span className="relative inline-grid align-baseline">
          {/* Preserve layout width during typing so subheadline never jumps */}
          <span
            className="col-start-1 row-start-1 invisible select-none pointer-events-none px-0.5 whitespace-nowrap"
            aria-hidden="true"
          >
            {fullWord}
          </span>

          {/* Active typed text with caret, selection highlight, and tracking UX/PM cursor */}
          <span className="col-start-1 row-start-1 flex items-baseline justify-start whitespace-nowrap">
            <span
              className={`relative inline-block px-0.5 -mx-0.5 transition-colors duration-200 border-e-2 ${
                showSelectionBox
                  ? 'bg-zinc-900/10 border-[#0D0D0F] dark:bg-white/15 dark:border-[#F4F4F5]'
                  : prefersReduced
                    ? 'border-transparent'
                    : 'border-[#0D0D0F] dark:border-[#F4F4F5] figma-caret'
              }`}
            >
              {displayWord || '\u200b'}

              {/* Monochrome Figma Collaborator Cursor & Tag (UX / PM) */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -bottom-7 z-20 inline-flex items-start gap-0.5 transition-all duration-300 ease-out ${
                  isAr ? '-left-2' : '-right-2'
                } ${
                  showCursor
                    ? phase === 'settle'
                      ? 'opacity-0 translate-y-2 translate-x-2'
                      : phase === 'select'
                        ? 'opacity-100 translate-y-0 translate-x-0'
                        : 'opacity-100 translate-y-0 -translate-x-1'
                    : 'opacity-0 translate-y-2 translate-x-2'
                }`}
              >
                <FigmaPointerSvg />
                <span className="mt-2.5 bg-[#0D0D0F] text-white dark:bg-[#F4F4F5] dark:text-[#0B0B0D] text-[10px] leading-none font-mono font-medium px-1.5 py-1 rounded shadow-sm tracking-tight transition-colors duration-300">
                  {cursorTag}
                </span>
              </span>
            </span>
          </span>
        </span>
      </span>
    </h1>
  );
}
