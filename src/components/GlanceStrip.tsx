import React, { useEffect, useRef, useState } from 'react';
import type { Locale } from '../data/types';
import { portfolioData } from '../utils/portfolio';
import { bstring } from '../data/translations';
import {
  computeCountUpValue,
  formatAnimatedGlanceNumber,
  GLANCE_COUNT_DURATION_MS,
  GLANCE_STAGGER_MS,
  parseGlanceValue,
} from '../utils/glanceAnimation';
import { usePrefersReducedMotion } from './MotionPrimitives';

interface GlanceStripProps {
  locale: Locale;
}

export function GlanceStrip({ locale }: GlanceStripProps) {
  const prefersReduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasTriggered, setHasTriggered] = useState<boolean>(prefersReduced);
  const [elapsedMs, setElapsedMs] = useState<number>(
    prefersReduced ? GLANCE_COUNT_DURATION_MS : 0
  );

  // Sync reduced motion immediately
  useEffect(() => {
    if (prefersReduced) {
      setHasTriggered(true);
      setElapsedMs(GLANCE_COUNT_DURATION_MS);
    }
  }, [prefersReduced]);

  // Trigger once when 30% of the strip enters the viewport
  useEffect(() => {
    if (prefersReduced || hasTriggered) return;

    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setHasTriggered(true);
      setElapsedMs(GLANCE_COUNT_DURATION_MS);
      return;
    }

    // If user jumped past this section already, trigger cleanly
    const rect = el.getBoundingClientRect();
    if (rect.bottom < 0) {
      setHasTriggered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.3) {
            setHasTriggered(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReduced, hasTriggered]);

  // Animate numeric count-up smoothly over 1.2s
  useEffect(() => {
    if (prefersReduced || !hasTriggered) return;

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const nextElapsed = now - startTime;
      setElapsedMs(nextElapsed);

      if (nextElapsed < GLANCE_COUNT_DURATION_MS) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setElapsedMs(GLANCE_COUNT_DURATION_MS);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReduced, hasTriggered]);

  const splitRevealed = prefersReduced || (hasTriggered && elapsedMs >= 420);

  return (
    <section
      ref={sectionRef}
      data-testid="glance-strip"
      data-triggered={hasTriggered ? 'true' : 'false'}
      aria-label={locale === 'en' ? 'At a glance' : 'نظرة سريعة'}
      className="bg-[#F7F7F7] dark:bg-[#121215] border-b border-[#E4E4E7] dark:border-[#27272A] transition-colors duration-300"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {portfolioData.glance.map((item, index) => {
            const borderClasses =
              index === 0
                ? 'py-8 lg:py-10 pe-4 lg:pe-6 border-b border-e lg:border-b-0 border-[#E4E4E7] dark:border-[#27272A]'
                : index === 1
                ? 'py-8 lg:py-10 ps-4 lg:px-6 border-b lg:border-b-0 lg:border-e border-[#E4E4E7] dark:border-[#27272A]'
                : index === 2
                ? 'py-8 lg:py-10 pe-4 lg:px-6 border-e border-[#E4E4E7] dark:border-[#27272A]'
                : 'py-8 lg:py-10 ps-4 lg:ps-6';

            const rawValue = bstring(item.value, locale);
            const parsed = parseGlanceValue(rawValue);
            const isVisible = prefersReduced || hasTriggered;

            return (
              <div
                key={index}
                data-testid={`glance-col-${index}`}
                className={borderClasses}
                style={
                  prefersReduced
                    ? undefined
                    : {
                        opacity: isVisible ? 1 : 0,
                        transform: isVisible
                          ? 'translate3d(0, 0, 0)'
                          : 'translate3d(0, 12px, 0)',
                        transitionProperty: 'opacity, transform',
                        transitionDuration: '520ms',
                        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                        transitionDelay: `${index * GLANCE_STAGGER_MS}ms`,
                      }
                }
              >
                {parsed.kind === 'numeric' ? (
                  <div
                    data-testid={`glance-value-${index}`}
                    className="font-editorial type-h2 font-medium tracking-tight text-[#0D0D0F] dark:text-[#F4F4F5] tabular-nums mb-2 transition-colors duration-300"
                    style={{ fontVariantNumeric: 'tabular-nums' }}
                  >
                    <span
                      className="inline-block tabular-nums"
                      style={{
                        fontVariantNumeric: 'tabular-nums',
                        minWidth: `${String(parsed.target).length}ch`,
                      }}
                    >
                      {formatAnimatedGlanceNumber(
                        prefersReduced
                          ? parsed.target
                          : computeCountUpValue(
                              elapsedMs,
                              GLANCE_COUNT_DURATION_MS,
                              parsed.target
                            ),
                        parsed.useArabicIndic
                      )}
                    </span>
                    {parsed.suffix && <span>{parsed.suffix}</span>}
                  </div>
                ) : (
                  <div
                    dir="ltr"
                    data-testid={`glance-value-${index}`}
                    className="font-editorial type-h2 font-medium tracking-tight text-[#0D0D0F] dark:text-[#F4F4F5] tabular-nums mb-2 inline-flex items-center gap-2.5 transition-colors duration-300"
                    style={{ fontVariantNumeric: 'tabular-nums' }}
                  >
                    <span
                      data-testid="glance-split-left"
                      className="inline-block"
                      style={
                        prefersReduced
                          ? undefined
                          : {
                              opacity: splitRevealed ? 1 : 0,
                              transform: splitRevealed
                                ? 'translate3d(0, 0, 0)'
                                : 'translate3d(-14px, 0, 0)',
                              transitionProperty: 'opacity, transform',
                              transitionDuration: '680ms',
                              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                            }
                      }
                    >
                      {parsed.left}
                    </span>
                    {parsed.separator && (
                      <span
                        aria-hidden="true"
                        className="inline-block"
                        style={
                          prefersReduced
                            ? undefined
                            : {
                                opacity: splitRevealed ? 1 : 0,
                                transform: splitRevealed ? 'scale(1)' : 'scale(0.8)',
                                transitionProperty: 'opacity, transform',
                                transitionDuration: '520ms',
                                transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                                transitionDelay: '80ms',
                              }
                        }
                      >
                        {parsed.separator}
                      </span>
                    )}
                    {parsed.right && (
                      <span
                        data-testid="glance-split-right"
                        className="inline-block"
                        style={
                          prefersReduced
                            ? undefined
                            : {
                                opacity: splitRevealed ? 1 : 0,
                                transform: splitRevealed
                                  ? 'translate3d(0, 0, 0)'
                                  : 'translate3d(14px, 0, 0)',
                                transitionProperty: 'opacity, transform',
                                transitionDuration: '680ms',
                                transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                              }
                        }
                      >
                        {parsed.right}
                      </span>
                    )}
                  </div>
                )}

                <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] leading-snug max-w-[32ch] transition-colors duration-300">
                  {bstring(item.label, locale)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
