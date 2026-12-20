import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Locale } from '../data/types';

interface ProjectCursorCardProps {
  locale: Locale;
  surface?: 'light' | 'dark';
  className?: string;
  children: React.ReactNode;
}

const LERP_FACTOR = 0.18;
const SETTLE_EPSILON = 0.25;

export function ProjectCursorCard({
  locale,
  surface = 'light',
  className = '',
  children,
}: ProjectCursorCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const pillRef = useRef<HTMLDivElement | null>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);
  const [canHover, setCanHover] = useState(false);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, []);

  const applyTransform = (x: number, y: number) => {
    const pill = pillRef.current;
    if (!pill) return;
    pill.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate(-50%, -50%)`;
  };

  const startLoop = () => {
    if (rafRef.current) return;
    const step = () => {
      const curr = currentRef.current;
      const target = targetRef.current;
      const dx = target.x - curr.x;
      const dy = target.y - curr.y;

      curr.x += dx * LERP_FACTOR;
      curr.y += dy * LERP_FACTOR;
      applyTransform(curr.x, curr.y);

      if (Math.abs(dx) < SETTLE_EPSILON && Math.abs(dy) < SETTLE_EPSILON) {
        curr.x = target.x;
        curr.y = target.y;
        applyTransform(curr.x, curr.y);
        rafRef.current = 0;
        return;
      }
      rafRef.current = window.requestAnimationFrame(step);
    };
    rafRef.current = window.requestAnimationFrame(step);
  };

  const getRelativeCoords = (e: React.MouseEvent<HTMLElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    if (!canHover) return;
    const coords = getRelativeCoords(e);
    targetRef.current = coords;
    currentRef.current = coords;
    applyTransform(coords.x, coords.y);
    setIsActive(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!canHover) return;
    targetRef.current = getRelativeCoords(e);
    if (!isActive) {
      setIsActive(true);
    }
    startLoop();
  };

  const handleMouseLeave = () => {
    if (!canHover) return;
    setIsActive(false);
  };

  const ArrowIcon = locale === 'ar' ? ArrowLeft : ArrowRight;
  const label = locale === 'ar' ? 'عرض الحالة' : 'View case';

  return (
    <article
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor-active={isActive ? 'true' : 'false'}
      className={`relative overflow-hidden ${className}`}
    >
      {children}

      {canHover && (
        <div
          ref={pillRef}
          aria-hidden="true"
          data-testid="view-case-cursor-pill"
          className="pointer-events-none absolute top-0 left-0 z-30 will-change-transform"
          style={{ transform: 'translate3d(-999px, -999px, 0) translate(-50%, -50%)' }}
        >
          <span
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0D0D0F] dark:bg-[#F4F4F5] text-white dark:text-[#0B0B0D] px-4 py-2 text-[12px] font-medium tracking-tight shadow-lg shadow-black/20 dark:shadow-black/50 transition-all duration-200 ease-out ${
              surface === 'dark' ? 'ring-1 ring-white/20 dark:ring-black/15' : ''
            } ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.85]'}`}
          >
            <span>{label}</span>
            <ArrowIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </span>
        </div>
      )}
    </article>
  );
}
