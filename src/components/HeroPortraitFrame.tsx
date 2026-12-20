import React, { useEffect, useRef, useState } from 'react';
import type { Locale } from '../data/types';
import { usePrefersReducedMotion } from './MotionPrimitives';

interface HeroPortraitFrameProps {
  locale: Locale;
  defaultWidth?: number;
  defaultHeight?: number;
  minWidth?: number;
  maxWidth?: number;
  minHeight?: number;
  maxHeight?: number;
}

type HandleId = 'nw' | 'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w';

interface CommentStop {
  id: string;
  handle: HandleId;
  cursorStyle: { left: string; top: string };
  bubbleClass: string;
  tailClass: string;
  text: { en: string; ar: string };
}

const DEFAULT_WIDTH = 370;
const DEFAULT_HEIGHT = 463;
const MIN_WIDTH = 230;
const MAX_WIDTH = 440;
const MIN_HEIGHT = 280;
const MAX_HEIGHT = 510;

const COMMENT_STOPS: CommentStop[] = [
  {
    id: 'test-users',
    handle: 'sw',
    cursorStyle: { left: '1%', top: '99%' },
    bubbleClass: 'left-4 bottom-8',
    tailClass: 'rounded-bl-none',
    text: {
      en: 'Can we test this with users?',
      ar: 'ممكن نختبر دي مع المستخدمين؟',
    },
  },
  {
    id: 'pixel-perfect',
    handle: 'e',
    cursorStyle: { left: '99%', top: '50%' },
    bubbleClass: 'right-5 top-[46%] -translate-y-full',
    tailClass: 'rounded-br-none',
    text: {
      en: 'Pixel perfect',
      ar: 'دقة متناهية',
    },
  },
  {
    id: 'design-system',
    handle: 'nw',
    cursorStyle: { left: '1%', top: '1%' },
    bubbleClass: 'left-4 top-7',
    tailClass: 'rounded-tl-none',
    text: {
      en: 'Add it to the design system?',
      ar: 'نضيفها لنظام التصميم؟',
    },
  },
];

const HANDLE_CONFIG: Array<{
  id: HandleId;
  posClass: string;
  cursorClass: string;
  signX: -1 | 0 | 1;
  signY: -1 | 0 | 1;
}> = [
  { id: 'nw', posClass: '-top-2.5 -left-2.5', cursorClass: 'cursor-nwse-resize', signX: -1, signY: -1 },
  { id: 'n', posClass: '-top-2.5 left-1/2 -translate-x-1/2', cursorClass: 'cursor-ns-resize', signX: 0, signY: -1 },
  { id: 'ne', posClass: '-top-2.5 -right-2.5', cursorClass: 'cursor-nesw-resize', signX: 1, signY: -1 },
  { id: 'e', posClass: 'top-1/2 -translate-y-1/2 -right-2.5', cursorClass: 'cursor-ew-resize', signX: 1, signY: 0 },
  { id: 'se', posClass: '-bottom-2.5 -right-2.5', cursorClass: 'cursor-nwse-resize', signX: 1, signY: 1 },
  { id: 's', posClass: '-bottom-2.5 left-1/2 -translate-x-1/2', cursorClass: 'cursor-ns-resize', signX: 0, signY: 1 },
  { id: 'sw', posClass: '-bottom-2.5 -left-2.5', cursorClass: 'cursor-nesw-resize', signX: -1, signY: 1 },
  { id: 'w', posClass: 'top-1/2 -translate-y-1/2 -left-2.5', cursorClass: 'cursor-ew-resize', signX: -1, signY: 0 },
];

function FigmaPointerSvg() {
  return (
    <svg
      width="14"
      height="16"
      viewBox="0 0 14 16"
      fill="none"
      aria-hidden="true"
      className="shrink-0 drop-shadow-md"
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

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(value)));
}

export function HeroPortraitFrame({
  locale,
  defaultWidth = DEFAULT_WIDTH,
  defaultHeight = DEFAULT_HEIGHT,
  minWidth = MIN_WIDTH,
  maxWidth = MAX_WIDTH,
  minHeight = MIN_HEIGHT,
  maxHeight = MAX_HEIGHT,
}: HeroPortraitFrameProps) {
  const prefersReduced = usePrefersReducedMotion();
  const isAr = locale === 'ar';

  const [portraitMissing, setPortraitMissing] = useState(false);
  const [size, setSize] = useState({ width: defaultWidth, height: defaultHeight });
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [activeHandle, setActiveHandle] = useState<HandleId | null>(null);
  const [stopIndex, setStopIndex] = useState(0);
  const [commentVisible, setCommentVisible] = useState(true);

  const dragRef = useRef<{
    handle: HandleId;
    signX: -1 | 0 | 1;
    signY: -1 | 0 | 1;
    startX: number;
    startY: number;
    startW: number;
    startH: number;
  } | null>(null);

  // Orchestrate smooth UX collaborator cursor orbit & cycling comment bubbles
  useEffect(() => {
    if (prefersReduced || isDragging) return;

    // Show comment card once cursor approaches the waypoint
    const showTimer = window.setTimeout(() => {
      setCommentVisible(true);
    }, 520);

    // Hide comment card cleanly before moving to next waypoint
    const hideTimer = window.setTimeout(() => {
      setCommentVisible(false);
    }, 3150);

    // Advance to next perimeter stop
    const nextTimer = window.setTimeout(() => {
      setStopIndex((prev) => (prev + 1) % COMMENT_STOPS.length);
    }, 3650);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
      window.clearTimeout(nextTimer);
    };
  }, [stopIndex, prefersReduced, isDragging]);

  const currentStop = COMMENT_STOPS[stopIndex];

  const handlePointerDown =
    (id: HandleId, signX: -1 | 0 | 1, signY: -1 | 0 | 1) =>
    (e: React.PointerEvent<HTMLButtonElement>) => {
      e.preventDefault();
      e.stopPropagation();
      e.currentTarget.setPointerCapture(e.pointerId);
      dragRef.current = {
        handle: id,
        signX,
        signY,
        startX: e.clientX,
        startY: e.clientY,
        startW: size.width,
        startH: size.height,
      };
      setActiveHandle(id);
      setIsDragging(true);
      setCommentVisible(false);
    };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;

    setSize({
      width: drag.signX === 0 ? drag.startW : clamp(drag.startW + dx * drag.signX, minWidth, maxWidth),
      height: drag.signY === 0 ? drag.startH : clamp(drag.startH + dy * drag.signY, minHeight, maxHeight),
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragRef.current) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore release errors when pointer was canceled
    }
    dragRef.current = null;
    setActiveHandle(null);
    setIsDragging(false);
  };

  const resetSize = () => setSize({ width: defaultWidth, height: defaultHeight });

  return (
    <div
      data-testid="about-portrait-frame"
      dir="ltr"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative flex flex-col items-start justify-center w-full select-none py-1"
    >
      <div className="relative flex flex-col items-center max-w-full">
        {/* Top-Left Monospace Filename Label */}
        <div className="w-full flex items-center justify-start mb-2 px-0.5">
          <span
            data-testid="portrait-filename-label"
            className="text-[11px] font-mono text-zinc-400 dark:text-[#71717A] tracking-tight"
          >
            # dena_elmasry.png
          </span>
        </div>

        {/* Interactive 8-Handle Monochrome Figma Bounding Box (light studio backdrop preserves cutout contrast) */}
        <div
          data-testid="portrait-bounding-box"
          className={`relative border-[1.5px] bg-[#F3F4F6] dark:bg-[#E4E4E7] max-w-full transition-colors duration-200 ${
            isHovered || isDragging
              ? 'border-[#0D0D0F] dark:border-[#F4F4F5]'
              : 'border-[#D4D4D8] dark:border-[#27272A]'
          } ${isDragging ? '' : 'transition-[width,height,border-color] duration-150 ease-out'}`}
          style={{
            width: `${size.width}px`,
            height: `${size.height}px`,
          }}
        >
          {!portraitMissing ? (
            <img
              data-testid="about-portrait-img"
              src="/assets/aistudio/236e1be8-1ccc-4632-8bf0-cb16d4930796_removalai_preview_5eebd84d.png"
              alt={
                isAr
                  ? 'صورة شخصية لدينا المصري، مصممة منتجات أولى'
                  : 'Portrait of Dena Elmasry, Senior Product Designer'
              }
              onError={() => setPortraitMissing(true)}
              draggable={false}
              className="w-full h-full object-cover object-bottom block pointer-events-none"
            />
          ) : (
            <div
              data-testid="about-portrait-fallback"
              role="img"
              aria-label={isAr ? 'صورة شخصية لدينا المصري' : 'Portrait of Dena Elmasry'}
              className="relative w-full h-full bg-[#F7F7F7] arch-grid overflow-hidden flex flex-col items-center justify-center p-6 text-[#52525B]"
            >
              <svg viewBox="0 0 180 220" className="w-32 h-40" fill="none" aria-hidden="true">
                <rect x="16" y="16" width="148" height="188" stroke="rgba(13,13,15,0.22)" strokeWidth="1" />
                <circle cx="90" cy="82" r="28" stroke="rgba(13,13,15,0.4)" strokeWidth="1.2" fill="rgba(13,13,15,0.05)" />
                <path d="M40 184 C40 144, 140 144, 140 184" stroke="rgba(13,13,15,0.4)" strokeWidth="1.2" fill="rgba(13,13,15,0.05)" />
                <line x1="16" y1="16" x2="164" y2="204" stroke="rgba(13,13,15,0.22)" strokeWidth="0.6" strokeDasharray="3 4" />
                <line x1="164" y1="16" x2="16" y2="204" stroke="rgba(13,13,15,0.22)" strokeWidth="0.6" strokeDasharray="3 4" />
              </svg>
            </div>
          )}

          {/* 8 Square Selection Handles (4 corners + 4 edge midpoints) */}
          {HANDLE_CONFIG.map(({ id, posClass, cursorClass, signX, signY }) => {
            const isHighlighted =
              activeHandle === id || (!prefersReduced && !isDragging && currentStop.handle === id);
            return (
              <button
                key={id}
                type="button"
                data-testid={`portrait-handle-${id}`}
                data-handle-active={isHighlighted ? 'true' : 'false'}
                aria-label={
                  isAr
                    ? 'اسحب لتغيير حجم إطار الصورة'
                    : `Drag ${id} handle to resize portrait frame`
                }
                onPointerDown={handlePointerDown(id, signX, signY)}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onDoubleClick={resetSize}
                className={`absolute ${posClass} w-5 h-5 flex items-center justify-center bg-transparent z-20 touch-none group ${cursorClass} focus-visible:outline-2 focus-visible:outline-[#0D0D0F] dark:focus-visible:outline-[#F4F4F5]`}
              >
                <span
                  className={`block w-2 h-2 border-[1.5px] border-[#0D0D0F] dark:border-[#F4F4F5] transition-all duration-200 ${
                    isHighlighted
                      ? 'bg-[#0D0D0F] dark:bg-[#F4F4F5] scale-125'
                      : 'bg-white dark:bg-[#121215] group-hover:bg-[#0D0D0F] dark:group-hover:bg-[#F4F4F5] group-hover:scale-125'
                  }`}
                />
              </button>
            );
          })}

          {/* Animated Monochrome UX Collaborator Cursor */}
          {!prefersReduced && (
            <div
              aria-hidden="true"
              data-testid="portrait-ux-cursor"
              style={{
                left: currentStop.cursorStyle.left,
                top: currentStop.cursorStyle.top,
              }}
              className={`pointer-events-none hidden sm:inline-flex items-start gap-0.5 absolute z-30 transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isDragging ? 'opacity-0' : 'opacity-100'
              }`}
            >
              <FigmaPointerSvg />
              <span className="mt-2.5 bg-[#0D0D0F] dark:bg-[#F4F4F5] text-white dark:text-[#0B0B0D] text-[10px] leading-none font-medium px-2 py-0.5 rounded-full shadow-md tracking-tight">
                UX
              </span>
            </div>
          )}

          {/* Cycling Figma-Style Monochrome Comment Bubble (authored by UX) */}
          {!prefersReduced && (
            <div
              aria-hidden="true"
              data-testid="portrait-ux-comment"
              dir={isAr ? 'rtl' : 'ltr'}
              className={`pointer-events-none hidden sm:flex items-center gap-2 absolute z-30 max-w-[245px] bg-white dark:bg-[#121215] border border-zinc-200 dark:border-[#27272A] shadow-lg shadow-black/10 dark:shadow-black/50 rounded-xl px-3.5 py-2.5 text-[12px] text-[#0D0D0F] dark:text-[#F4F4F5] leading-snug transition-all duration-300 ease-out ${
                currentStop.bubbleClass
              } ${currentStop.tailClass} ${
                commentVisible && !isDragging
                  ? 'opacity-100 scale-100 translate-y-0'
                  : 'opacity-0 scale-95 translate-y-1.5'
              }`}
            >
              <span className="inline-flex items-center justify-center shrink-0 bg-[#0D0D0F] dark:bg-[#F4F4F5] text-white dark:text-[#0B0B0D] text-[9px] font-mono font-semibold leading-none px-1.5 py-1 rounded-full">
                UX
              </span>
              <span className="font-sans font-medium whitespace-nowrap">
                {currentStop.text[locale]}
              </span>
            </div>
          )}
        </div>

        {/* Centered Monochrome Dimension Pill (live updates, click to reset) */}
        <button
          type="button"
          dir="ltr"
          onClick={resetSize}
          title={isAr ? 'انقر لإعادة الحجم الافتراضي' : 'Click to reset default size'}
          data-testid="portrait-dimensions-pill"
          className="mt-3 bg-[#0D0D0F] dark:bg-[#F4F4F5] text-white dark:text-[#0B0B0D] text-[11px] font-mono px-2.5 py-0.5 rounded tabular-nums cursor-pointer hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
        >
          {size.width} × {size.height}
        </button>

        {/* Muted Resize Hint */}
        <span className="mt-1.5 text-[11px] text-zinc-400 dark:text-[#71717A] font-sans">
          {isAr ? 'اسحب أي مقبض لتغيير الحجم' : 'Drag a handle to resize me'}
        </span>
      </div>
    </div>
  );
}
