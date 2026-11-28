import React, { useEffect, useRef } from 'react';
import type { DiagramRole, DiagramWidget, RoleId } from '../data/types';
import {
  computeTextMaskAttenuation,
  createPixelNodes,
  getRoleRowIndex,
  POINTER_RADIUS,
  POINTER_RELEASE_MS,
  smoothNoise2D,
  TEXT_CLEAR_OPACITY,
  type PixelNode,
  type TextMaskRect,
} from '../utils/pixelField';
import { usePrefersReducedMotion } from './MotionPrimitives';

interface HeroPixelCanvasProps {
  sectionRef: React.RefObject<HTMLElement | null>;
  textSafeRef: React.RefObject<HTMLDivElement | null>;
  roles: DiagramRole[];
  widgets: DiagramWidget[];
  highlightedRole: RoleId | null;
  isRtl?: boolean;
}

export function HeroPixelCanvas({
  sectionRef,
  textSafeRef,
  roles,
  widgets,
  highlightedRole,
  isRtl = false,
}: HeroPixelCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();

  const highlightedRoleRef = useRef<RoleId | null>(highlightedRole);
  highlightedRoleRef.current = highlightedRole;

  const pointerRef = useRef<{
    x: number;
    y: number;
    active: boolean;
    lastMoveAt: number;
    releaseAt: number;
  }>({
    x: -9999,
    y: -9999,
    active: false,
    lastMoveAt: 0,
    releaseAt: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = section.clientWidth || 1200;
    let height = section.clientHeight || 600;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes: PixelNode[] = [];
    let cellSize = 16;
    let textMask: TextMaskRect | null = null;
    let rafId: number | null = null;
    let isVisibleInViewport = true;
    let isTabVisible = !document.hidden;
    let mountTime = performance.now();

    const measureMask = () => {
      const textEl = textSafeRef.current;
      if (!textEl || !section) {
        textMask = null;
        return;
      }
      const sRect = section.getBoundingClientRect();
      const tRect = textEl.getBoundingClientRect();
      textMask = {
        left: tRect.left - sRect.left - 12,
        top: tRect.top - sRect.top - 12,
        right: tRect.right - sRect.left + 12,
        bottom: tRect.bottom - sRect.top + 12,
      };
    };

    const rebuildGrid = () => {
      width = Math.max(1, section.clientWidth);
      height = Math.max(1, section.clientHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const built = createPixelNodes(width, height, roles, widgets, isRtl);
      nodes = built.nodes;
      cellSize = built.dims.cellSize;
      measureMask();
    };

    const drawStaticFrame = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#0D0D0F';
      const baseSquare = Math.max(2, Math.round(cellSize * 0.2));

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const maskFactor = computeTextMaskAttenuation(n.homeX, n.homeY, textMask);
        const alpha = maskFactor <= 0.01 ? 0.05 : Math.min(0.12, 0.05 + maskFactor * 0.07);
        ctx.globalAlpha = alpha;
        ctx.fillRect(
          n.homeX - baseSquare * 0.5,
          n.homeY - baseSquare * 0.5,
          baseSquare,
          baseSquare
        );
      }
      ctx.globalAlpha = 1;
    };

    rebuildGrid();

    if (prefersReduced) {
      drawStaticFrame();
      const onResizeReduced = () => {
        rebuildGrid();
        drawStaticFrame();
      };
      window.addEventListener('resize', onResizeReduced);
      return () => {
        window.removeEventListener('resize', onResizeReduced);
      };
    }

    const renderFrame = (now: number) => {
      if (!isVisibleInViewport || !isTabVisible) {
        rafId = null;
        return;
      }

      const t = now * 0.001;
      const elapsedSinceMount = now - mountTime;
      // Gentle automatic intro wave over the first 1.9 seconds
      const waveProgress = elapsedSinceMount < 1900 ? elapsedSinceMount / 1900 : -1;

      const ptr = pointerRef.current;
      const pointerSettledReleased =
        !ptr.active && ptr.releaseAt > 0 && now - ptr.releaseAt >= POINTER_RELEASE_MS;
      const pointerStillHolding =
        ptr.active || (ptr.releaseAt > 0 && now - ptr.releaseAt < POINTER_RELEASE_MS);

      const releaseDecay =
        !ptr.active && ptr.releaseAt > 0
          ? Math.max(0, 1 - (now - ptr.releaseAt) / POINTER_RELEASE_MS)
          : ptr.active
          ? 1
          : 0;

      const activeRoleIdx = getRoleRowIndex(roles, highlightedRoleRef.current);
      const baseSquare = Math.max(2, Math.round(cellSize * 0.2));

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#0D0D0F';

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        // Very slow, almost still 2D noise drift
        const nx = smoothNoise2D(n.col * 0.35, n.row * 0.35, t * 0.25);
        const ny = smoothNoise2D(n.col * 0.35 + 19.7, n.row * 0.35 - 11.3, t * 0.25);
        const driftX = n.homeX + nx * (cellSize * 0.22);
        const driftY = n.homeY + ny * (cellSize * 0.22);

        const homeMaskFactor = computeTextMaskAttenuation(n.homeX, n.homeY, textMask);

        // Pointer proximity influence (within ~140px)
        let pointerInfluence = 0;
        if (pointerStillHolding && !pointerSettledReleased) {
          const dist = Math.hypot(n.homeX - ptr.x, n.homeY - ptr.y);
          if (dist < POINTER_RADIUS) {
            pointerInfluence = Math.pow(1 - dist / POINTER_RADIUS, 1.35) * releaseDecay;
          }
        }

        // Gentle initial wave across x + y for touch & first-paint presence
        let waveInfluence = 0;
        if (waveProgress >= 0) {
          const normDiag = (n.homeX / width) * 0.7 + (n.homeY / height) * 0.3;
          const distFromWave = Math.abs(normDiag - waveProgress * 1.15);
          if (distFromWave < 0.22) {
            const bell = 1 - distFromWave / 0.22;
            const fadeOut = 1 - Math.max(0, (waveProgress - 0.65) / 0.35);
            waveInfluence = bell * fadeOut * 0.7;
          }
        }

        // Role highlight from HTML role hover/focus
        let roleRowScale = 0;
        let roleRowOpacityBoost = 0;
        let roleRowDim = 1;
        let roleAttract = 0;

        if (activeRoleIdx !== -1) {
          if (n.matrixRow === activeRoleIdx) {
            roleAttract = n.isPermitted ? 0.65 : 0.2;
            roleRowScale = n.isPermitted ? 1.45 : 0.45;
            roleRowOpacityBoost = n.isPermitted ? 0.38 : 0.08;
          } else {
            roleRowDim = 0.35;
          }
        }

        // Prevent pixels over text area from moving/piling into clusters
        const totalAttract =
          Math.min(
            1,
            Math.max(pointerInfluence * (n.isPermitted ? 0.85 : 0.4), roleAttract)
          ) * homeMaskFactor;

        const desiredX = driftX + (n.targetX - driftX) * totalAttract;
        const desiredY = driftY + (n.targetY - driftY) * totalAttract;

        n.x += (desiredX - n.x) * 0.12;
        n.y += (desiredY - n.y) * 0.12;

        // Scale 1 to 3
        const targetScale =
          1 +
          Math.min(
            2,
            pointerInfluence * 2 + waveInfluence * 1.1 + roleRowScale
          ) *
            homeMaskFactor;
        n.scale += (targetScale - n.scale) * 0.16;

        // Text-safe opacity attenuation (max 8% near/under headline & copy)
        const maskFactor = Math.min(
          homeMaskFactor,
          computeTextMaskAttenuation(n.x, n.y, textMask)
        );

        const baseDriftOpacity = 0.09 + (Math.sin(t * 0.4 + n.phase) + 1) * 0.025;
        const activeOpacity =
          baseDriftOpacity * roleRowDim +
          pointerInfluence * (n.isPermitted ? 0.5 : 0.18) +
          waveInfluence * (n.isPermitted ? 0.2 : 0.07) +
          roleRowOpacityBoost;

        const textSafeCeiling = Math.min(activeOpacity, TEXT_CLEAR_OPACITY) * 0.75;
        const cappedOpacity =
          activeOpacity * maskFactor + textSafeCeiling * (1 - maskFactor);
        const finalOpacity = Math.min(0.75, Math.max(0.03, cappedOpacity));
        n.opacity += (finalOpacity - n.opacity) * 0.18;

        const size = baseSquare * n.scale;

        ctx.globalAlpha = n.opacity;
        ctx.fillRect(n.x - size * 0.5, n.y - size * 0.5, size, size);
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (rafId === null && isVisibleInViewport && isTabVisible) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const updatePointerFromEvent = (clientX: number, clientY: number) => {
      const rect = section.getBoundingClientRect();
      pointerRef.current.x = clientX - rect.left;
      pointerRef.current.y = clientY - rect.top;
      pointerRef.current.active = true;
      pointerRef.current.lastMoveAt = performance.now();
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointerFromEvent(e.clientX, e.clientY);
    };

    const onPointerDown = (e: PointerEvent) => {
      updatePointerFromEvent(e.clientX, e.clientY);
    };

    const onPointerLeaveOrUp = () => {
      pointerRef.current.active = false;
      pointerRef.current.releaseAt = performance.now();
    };

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isVisibleInViewport = entry.isIntersecting;
          if (isVisibleInViewport) {
            startLoop();
          } else {
            stopLoop();
          }
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(section);

    const resizeObserver = new ResizeObserver(() => {
      rebuildGrid();
    });
    resizeObserver.observe(section);
    if (textSafeRef.current) {
      resizeObserver.observe(textSafeRef.current);
    }

    section.addEventListener('pointermove', onPointerMove, { passive: true });
    section.addEventListener('pointerdown', onPointerDown, { passive: true });
    section.addEventListener('pointerleave', onPointerLeaveOrUp);
    section.addEventListener('pointerup', onPointerLeaveOrUp);
    section.addEventListener('pointercancel', onPointerLeaveOrUp);
    document.addEventListener('visibilitychange', onVisibilityChange);

    startLoop();

    return () => {
      stopLoop();
      observer.disconnect();
      resizeObserver.disconnect();
      section.removeEventListener('pointermove', onPointerMove);
      section.removeEventListener('pointerdown', onPointerDown);
      section.removeEventListener('pointerleave', onPointerLeaveOrUp);
      section.removeEventListener('pointerup', onPointerLeaveOrUp);
      section.removeEventListener('pointercancel', onPointerLeaveOrUp);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [prefersReduced, roles, widgets, sectionRef, textSafeRef, isRtl]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="hero-pixel-canvas"
      className="absolute inset-0 w-full h-full pointer-events-none select-none z-0"
    />
  );
}
