import React, { useEffect, useState } from 'react';
import type { Locale } from '../data/types';
import {
  buildOrthogonalSegment,
  computeConnectorProgress,
  computeStepOutOffset,
  type OrthogonalSegmentGeometry,
} from '../utils/prototypeConnector';
import { usePrefersReducedMotion } from './MotionPrimitives';

interface SelectedWorkConnectorProps {
  stackRef: React.RefObject<HTMLDivElement | null>;
  slotRefs: React.MutableRefObject<Array<HTMLDivElement | null>>;
  cardCount: number;
  locale: Locale;
}

interface MeasuredLayout {
  width: number;
  height: number;
  segments: OrthogonalSegmentGeometry[];
  showLabels: boolean;
}

export function SelectedWorkConnector({
  stackRef,
  slotRefs,
  cardCount,
  locale,
}: SelectedWorkConnectorProps) {
  const prefersReduced = usePrefersReducedMotion();
  const [layout, setLayout] = useState<MeasuredLayout | null>(null);
  const [progresses, setProgresses] = useState<number[]>([]);

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack || cardCount < 2) return;

    const isRtl = locale === 'ar';

    const measure = () => {
      const stackRect = stack.getBoundingClientRect();
      if (stackRect.width === 0 || stackRect.height === 0) return;

      const availableLeft = Math.max(0, stackRect.left);
      const availableRight = Math.max(0, window.innerWidth - stackRect.right);
      const sideMargin = Math.min(availableLeft, availableRight);
      const stepOut = computeStepOutOffset(sideMargin);
      // Show the horizontal "On scroll" label when there is comfortable empty margin beyond the vertical line
      const showLabels = sideMargin - stepOut >= 72;

      const segments: OrthogonalSegmentGeometry[] = [];
      for (let i = 0; i < cardCount - 1; i++) {
        const fromEl = slotRefs.current[i];
        const toEl = slotRefs.current[i + 1];
        if (!fromEl || !toEl) continue;

        const fromRect = fromEl.getBoundingClientRect();
        const toRect = toEl.getBoundingClientRect();

        // Alternate side margins: Card 1->2 on right (left in RTL), Card 2->3 on left (right in RTL)
        const naturalSide: 'right' | 'left' = i % 2 === 0 ? 'right' : 'left';
        const side: 'right' | 'left' = isRtl
          ? naturalSide === 'right'
            ? 'left'
            : 'right'
          : naturalSide;

        const cardEdgeX = side === 'right' ? stackRect.width : 0;
        const fromTop = fromRect.top - stackRect.top;
        const toTop = toRect.top - stackRect.top;

        // Exit lower side of source card, enter upper side of target card
        const yStart = Math.round(fromTop + fromRect.height * 0.68);
        const yEnd = Math.round(toTop + toRect.height * 0.3);

        segments.push(
          buildOrthogonalSegment({
            cardEdgeX,
            yStart,
            yEnd,
            stepOut,
            side,
          })
        );
      }

      setLayout({
        width: stackRect.width,
        height: stackRect.height,
        segments,
        showLabels,
      });
    };

    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(stack);
    for (let i = 0; i < cardCount; i++) {
      const el = slotRefs.current[i];
      if (el) ro.observe(el);
    }
    window.addEventListener('resize', measure, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [stackRef, slotRefs, cardCount, locale]);

  useEffect(() => {
    if (!layout || layout.segments.length === 0) return;

    if (prefersReduced) {
      setProgresses(layout.segments.map(() => 1));
      return;
    }

    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const stack = stackRef.current;
      if (!stack) return;

      const stackTop = stack.getBoundingClientRect().top;
      const readingLineY = window.innerHeight * 0.6 - stackTop;

      const next = layout.segments.map((seg) =>
        computeConnectorProgress(readingLineY, seg.yStart, seg.yEnd)
      );

      setProgresses((prev) => {
        if (
          prev.length === next.length &&
          next.every((val, idx) => Math.abs(val - prev[idx]) < 0.002)
        ) {
          return prev;
        }
        return next;
      });
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [layout, stackRef, prefersReduced]);

  if (!layout || layout.segments.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      data-testid="selected-work-connector"
      className="hidden lg:block pointer-events-none absolute inset-0 z-20 overflow-visible"
    >
      <svg
        width={layout.width}
        height={layout.height}
        viewBox={`0 0 ${layout.width} ${layout.height}`}
        fill="none"
        className="absolute inset-0 overflow-visible"
      >
        {layout.segments.map((seg, idx) => {
          const p = progresses[idx] ?? 0;
          const dashOffset = seg.totalLength * (1 - p);
          const startFilled = p > 0.01;
          const endFilled = p >= 0.985;

          return (
            <g key={`seg-${idx}`} data-connector-segment={idx}>
              {/* Subtle guide track */}
              <path
                d={seg.pathD}
                stroke="#27272A"
                strokeWidth="1.5"
                strokeLinejoin="miter"
                strokeLinecap="square"
                fill="none"
              />

              {/* Scroll-driven active line */}
              <path
                d={seg.pathD}
                stroke="#F4F4F5"
                strokeWidth="1.5"
                strokeLinejoin="miter"
                strokeLinecap="square"
                fill="none"
                strokeDasharray={seg.totalLength}
                strokeDashoffset={dashOffset}
              />

              {/* Start 8x8 Figma hollow/filled anchor square at card exit edge */}
              <rect
                x={seg.cardEdgeX - 4}
                y={seg.yStart - 4}
                width={8}
                height={8}
                strokeWidth={1.5}
                className={`transition-colors duration-200 ${
                  startFilled
                    ? 'fill-[#F4F4F5] stroke-[#F4F4F5]'
                    : 'fill-[#0D0D0F] dark:fill-[#0B0B0D] stroke-[#52525B]'
                }`}
              />

              {/* End 8x8 Figma hollow/filled anchor square at card entry edge */}
              <rect
                x={seg.cardEdgeX - 4}
                y={seg.yEnd - 4}
                width={8}
                height={8}
                strokeWidth={1.5}
                className={`transition-colors duration-200 ${
                  endFilled
                    ? 'fill-[#F4F4F5] stroke-[#F4F4F5]'
                    : 'fill-[#0D0D0F] dark:fill-[#0B0B0D] stroke-[#52525B]'
                }`}
              />
            </g>
          );
        })}
      </svg>

      {/* Minimalist monospace trigger labels in open side margins */}
      {layout.showLabels &&
        layout.segments.map((seg, idx) => {
          const p = progresses[idx] ?? 0;
          const visible = p >= 0.35;
          const labelOffsetX = seg.side === 'right' ? seg.outerX + 12 : seg.outerX - 12;

          return (
            <span
              key={`label-${idx}`}
              style={{
                left: `${labelOffsetX}px`,
                top: `${seg.yMid}px`,
                transform:
                  seg.side === 'right'
                    ? 'translate(0, -50%)'
                    : 'translate(-100%, -50%)',
              }}
              className={`absolute font-mono text-[10px] tracking-wide whitespace-nowrap text-zinc-400 transition-opacity duration-300 ${
                visible ? 'opacity-100' : 'opacity-0'
              }`}
            >
              On scroll
            </span>
          );
        })}
    </div>
  );
}
