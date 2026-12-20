import React, { useEffect, useState } from 'react';
import type { Locale } from '../data/types';
import {
  buildOrthogonalSegment,
  computeConnectorProgress,
  computeStepOutOffset,
  type OrthogonalSegmentGeometry,
} from '../utils/prototypeConnector';
import { usePrefersReducedMotion } from './MotionPrimitives';

interface MoreWorkConnectorProps {
  gridRef: React.RefObject<HTMLDivElement | null>;
  itemCount: number;
  filterKey: string;
  locale: Locale;
}

interface RowSpan {
  top: number;
  height: number;
}

interface MeasuredLayout {
  width: number;
  height: number;
  segments: OrthogonalSegmentGeometry[];
  showLabels: boolean;
}

export function MoreWorkConnector({
  gridRef,
  itemCount,
  filterKey,
  locale,
}: MoreWorkConnectorProps) {
  const prefersReduced = usePrefersReducedMotion();
  const [layout, setLayout] = useState<MeasuredLayout | null>(null);
  const [progresses, setProgresses] = useState<number[]>([]);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || itemCount < 2) {
      setLayout(null);
      return;
    }

    const isRtl = locale === 'ar';

    const measure = () => {
      const gridRect = grid.getBoundingClientRect();
      if (gridRect.width === 0 || gridRect.height === 0) return;

      // Group grid card wrappers into visual rows using offsetTop/offsetHeight
      // so entrance transforms and hover lifts never jitter the connector coordinates.
      const children = Array.from(grid.children) as HTMLElement[];
      const rows: RowSpan[] = [];
      for (const child of children) {
        const top = child.offsetTop;
        const height = child.offsetHeight;
        if (height <= 0) continue;

        const existing = rows.find((r) => Math.abs(r.top - top) < 8);
        if (existing) {
          existing.height = Math.max(existing.height, height);
        } else {
          rows.push({ top, height });
        }
      }

      rows.sort((a, b) => a.top - b.top);

      if (rows.length < 2) {
        setLayout(null);
        return;
      }

      const availableLeft = Math.max(0, gridRect.left);
      const availableRight = Math.max(0, window.innerWidth - gridRect.right);
      const sideMargin = Math.min(availableLeft, availableRight);
      const stepOut = computeStepOutOffset(sideMargin);
      const showLabels = sideMargin - stepOut >= 72;

      const segments: OrthogonalSegmentGeometry[] = [];
      for (let i = 0; i < rows.length - 1; i++) {
        const fromRow = rows[i];
        const toRow = rows[i + 1];

        // Alternate outer side margins across rows (mirrored automatically in Arabic RTL)
        const naturalSide: 'right' | 'left' = i % 2 === 0 ? 'right' : 'left';
        const side: 'right' | 'left' = isRtl
          ? naturalSide === 'right'
            ? 'left'
            : 'right'
          : naturalSide;

        const cardEdgeX = side === 'right' ? gridRect.width : 0;
        const yStart = Math.round(fromRow.top + fromRow.height * 0.68);
        const yEnd = Math.round(toRow.top + toRow.height * 0.3);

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
        width: gridRect.width,
        height: gridRect.height,
        segments,
        showLabels,
      });
    };

    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(grid);
    window.addEventListener('resize', measure, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [gridRef, itemCount, filterKey, locale]);

  useEffect(() => {
    if (!layout || layout.segments.length === 0) return;

    if (prefersReduced) {
      setProgresses(layout.segments.map(() => 1));
      return;
    }

    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const grid = gridRef.current;
      if (!grid) return;

      const gridTop = grid.getBoundingClientRect().top;
      const readingLineY = window.innerHeight * 0.62 - gridTop;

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
  }, [layout, gridRef, prefersReduced]);

  if (!layout || layout.segments.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      data-testid="more-work-connector"
      className="hidden xl:block pointer-events-none absolute inset-0 z-10 overflow-visible"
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
            <g key={`mw-seg-${filterKey}-${idx}`} data-connector-segment={idx}>
              {/* Faint architectural guide track */}
              <path
                d={seg.pathD}
                strokeWidth="1.5"
                strokeLinejoin="miter"
                strokeLinecap="square"
                fill="none"
                className="stroke-[#E4E4E7] dark:stroke-[#27272A] transition-colors duration-300"
              />

              {/* Scroll-driven active line */}
              <path
                d={seg.pathD}
                strokeWidth="1.5"
                strokeLinejoin="miter"
                strokeLinecap="square"
                fill="none"
                strokeDasharray={seg.totalLength}
                strokeDashoffset={dashOffset}
                className="stroke-[#0D0D0F] dark:stroke-[#F4F4F5] transition-colors duration-300"
              />

              {/* Start 8x8 Figma hollow/filled anchor square */}
              <rect
                x={seg.cardEdgeX - 4}
                y={seg.yStart - 4}
                width={8}
                height={8}
                strokeWidth={1.5}
                className={`transition-colors duration-200 ${
                  startFilled
                    ? 'fill-[#0D0D0F] stroke-[#0D0D0F] dark:fill-[#F4F4F5] dark:stroke-[#F4F4F5]'
                    : 'fill-white stroke-zinc-400 dark:fill-[#0B0B0D] dark:stroke-[#52525B]'
                }`}
              />

              {/* End 8x8 Figma hollow/filled anchor square */}
              <rect
                x={seg.cardEdgeX - 4}
                y={seg.yEnd - 4}
                width={8}
                height={8}
                strokeWidth={1.5}
                className={`transition-colors duration-200 ${
                  endFilled
                    ? 'fill-[#0D0D0F] stroke-[#0D0D0F] dark:fill-[#F4F4F5] dark:stroke-[#F4F4F5]'
                    : 'fill-white stroke-zinc-400 dark:fill-[#0B0B0D] dark:stroke-[#52525B]'
                }`}
              />
            </g>
          );
        })}
      </svg>

      {/* Subtle monospace trigger labels outside the vertical margin lines */}
      {layout.showLabels &&
        layout.segments.map((seg, idx) => {
          const p = progresses[idx] ?? 0;
          const visible = p >= 0.35;
          const labelOffsetX = seg.side === 'right' ? seg.outerX + 12 : seg.outerX - 12;

          return (
            <span
              key={`mw-label-${filterKey}-${idx}`}
              style={{
                left: `${labelOffsetX}px`,
                top: `${seg.yMid}px`,
                transform:
                  seg.side === 'right'
                    ? 'translate(0, -50%)'
                    : 'translate(-100%, -50%)',
              }}
              className={`absolute font-mono text-[10px] tracking-wide whitespace-nowrap text-zinc-400 dark:text-zinc-500 transition-opacity duration-300 ${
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
