import React, { useEffect, useRef } from 'react';

interface HeroEngineeringCanvasProps {
  sectionRef: React.RefObject<HTMLElement | null>;
  prefersReduced: boolean;
  theme: 'light' | 'dark';
}

interface GridNode {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  col: number;
  row: number;
  phase: number;
}

interface TravelingPulse {
  axis: 'h' | 'v';
  lineIndex: number;
  pos: number;
  speed: number;
  length: number;
  dir: 1 | -1;
}

const MAJOR_STEP = 72; // Aligns cleanly to 3 × 24px minor pixel grid
const MAGNET_RADIUS = 190;

export function HeroEngineeringCanvas({
  sectionRef,
  prefersReduced,
  theme,
}: HeroEngineeringCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDark = theme === 'dark';

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = section.clientWidth || 1200;
    let height = section.clientHeight || 620;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let cols = 0;
    let rows = 0;
    let nodes: GridNode[] = [];
    let pulses: TravelingPulse[] = [];
    let rafId: number | null = null;
    let isVisibleInViewport = true;
    let isTabVisible = !document.hidden;
    let lastTime = performance.now();

    const pointer = { x: -9999, y: -9999, active: false };

    const rebuild = () => {
      width = Math.max(1, section.clientWidth);
      height = Math.max(1, section.clientHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      cols = Math.ceil(width / MAJOR_STEP) + 1;
      rows = Math.ceil(height / MAJOR_STEP) + 1;

      const nextNodes: GridNode[] = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const baseX = c * MAJOR_STEP;
          const baseY = r * MAJOR_STEP;
          nextNodes.push({
            baseX,
            baseY,
            x: baseX,
            y: baseY,
            col: c,
            row: r,
            phase: (c * 1.13 + r * 1.79) % (Math.PI * 2),
          });
        }
      }
      nodes = nextNodes;

      // Curated monochrome traveling shimmer pulses along horizontal & vertical major gridlines
      const maxH = Math.max(1, rows - 1);
      const maxV = Math.max(1, cols - 1);
      pulses = [
        { axis: 'h', lineIndex: Math.min(2, maxH), pos: width * 0.15, speed: 68, length: 170, dir: 1 },
        { axis: 'h', lineIndex: Math.min(5, maxH), pos: width * 0.72, speed: 56, length: 150, dir: -1 },
        { axis: 'v', lineIndex: Math.min(5, maxV), pos: height * 0.25, speed: 52, length: 145, dir: 1 },
        { axis: 'v', lineIndex: Math.min(11, maxV), pos: height * 0.65, speed: 62, length: 160, dir: -1 },
        { axis: 'v', lineIndex: Math.min(Math.max(1, maxV - 3), maxV), pos: height * 0.45, speed: 46, length: 140, dir: 1 },
      ];
    };

    const drawWaves = (t: number) => {
      const waveCount = 5;
      ctx.save();
      ctx.lineWidth = 1;
      ctx.strokeStyle = isDark
        ? 'rgba(244, 244, 245, 0.06)'
        : 'rgba(13, 13, 15, 0.055)';

      for (let w = 0; w < waveCount; w++) {
        const yBase = height * (0.16 + w * 0.17);
        const amp = 14 + (w % 2) * 8;
        const freq = 0.0042 + w * 0.00055;
        const speed = (w % 2 === 0 ? 1 : -1) * (0.28 + w * 0.04);

        ctx.beginPath();
        for (let x = 0; x <= width; x += 20) {
          const y =
            yBase +
            Math.sin(x * freq + t * speed + w * 1.4) * amp +
            Math.cos(x * freq * 0.55 - t * speed * 0.7 + w) * (amp * 0.4);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawStaticFrame = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      drawWaves(0);

      // Static subtle crisp 2px grid intersection dots
      ctx.fillStyle = isDark
        ? 'rgba(161, 161, 170, 0.42)'
        : 'rgba(161, 161, 170, 0.55)';
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.beginPath();
        ctx.arc(n.baseX, n.baseY, 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const renderFrame = (now: number) => {
      if (!isVisibleInViewport || !isTabVisible) {
        rafId = null;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const t = now * 0.001;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // 1. Ultra-faint architectural undulating wave contours
      drawWaves(t);

      // 2. Luminous traveling monochrome hairline pulses along major grid lines
      const activeIntersections: Array<{ x: number; y: number; strength: number }> = [];
      for (let i = 0; i < pulses.length; i++) {
        const p = pulses[i];
        p.pos += p.speed * p.dir * dt;

        if (p.axis === 'h') {
          if (p.dir === 1 && p.pos - p.length > width + 40) p.pos = -40;
          if (p.dir === -1 && p.pos + p.length < -40) p.pos = width + 40;

          const y = p.lineIndex * MAJOR_STEP;
          const tail = p.pos - p.length * p.dir;
          const grad = ctx.createLinearGradient(tail, y, p.pos, y);
          if (isDark) {
            grad.addColorStop(0, 'rgba(244, 244, 245, 0)');
            grad.addColorStop(0.55, 'rgba(161, 161, 170, 0.24)');
            grad.addColorStop(1, 'rgba(244, 244, 245, 0.44)');
          } else {
            grad.addColorStop(0, 'rgba(228, 228, 231, 0)');
            grad.addColorStop(0.55, 'rgba(161, 161, 170, 0.28)');
            grad.addColorStop(1, 'rgba(13, 13, 15, 0.38)');
          }

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.15;
          ctx.beginPath();
          ctx.moveTo(tail, y);
          ctx.lineTo(p.pos, y);
          ctx.stroke();

          // Micro-glint when pulse head passes near a grid intersection
          const nearestCol = Math.round(p.pos / MAJOR_STEP);
          const dist = Math.abs(p.pos - nearestCol * MAJOR_STEP);
          if (dist < 18 && nearestCol >= 0 && nearestCol < cols) {
            activeIntersections.push({
              x: nearestCol * MAJOR_STEP,
              y,
              strength: 1 - dist / 18,
            });
          }
        } else {
          if (p.dir === 1 && p.pos - p.length > height + 40) p.pos = -40;
          if (p.dir === -1 && p.pos + p.length < -40) p.pos = height + 40;

          const x = p.lineIndex * MAJOR_STEP;
          const tail = p.pos - p.length * p.dir;
          const grad = ctx.createLinearGradient(x, tail, x, p.pos);
          if (isDark) {
            grad.addColorStop(0, 'rgba(244, 244, 245, 0)');
            grad.addColorStop(0.55, 'rgba(161, 161, 170, 0.22)');
            grad.addColorStop(1, 'rgba(244, 244, 245, 0.4)');
          } else {
            grad.addColorStop(0, 'rgba(228, 228, 231, 0)');
            grad.addColorStop(0.55, 'rgba(161, 161, 170, 0.26)');
            grad.addColorStop(1, 'rgba(13, 13, 15, 0.34)');
          }

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.15;
          ctx.beginPath();
          ctx.moveTo(x, tail);
          ctx.lineTo(x, p.pos);
          ctx.stroke();

          const nearestRow = Math.round(p.pos / MAJOR_STEP);
          const dist = Math.abs(p.pos - nearestRow * MAJOR_STEP);
          if (dist < 18 && nearestRow >= 0 && nearestRow < rows) {
            activeIntersections.push({
              x,
              y: nearestRow * MAJOR_STEP,
              strength: 1 - dist / 18,
            });
          }
        }
      }

      // 3. Magnetic pointer-reactive grid intersection dots & hairline connections
      const influenced: Array<{ node: GridNode; strength: number }> = [];

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        let targetX = n.baseX;
        let targetY = n.baseY;
        let strength = 0;

        if (pointer.active) {
          const dx = pointer.x - n.baseX;
          const dy = pointer.y - n.baseY;
          const dist = Math.hypot(dx, dy);
          if (dist < MAGNET_RADIUS && dist > 0.001) {
            strength = Math.pow(1 - dist / MAGNET_RADIUS, 1.5);
            const pull = Math.min(6, strength * 8);
            targetX += (dx / dist) * pull;
            targetY += (dy / dist) * pull;
            influenced.push({ node: n, strength });
          }
        }

        n.x += (targetX - n.x) * 0.16;
        n.y += (targetY - n.y) * 0.16;

        const pulseAlpha = 0.32 + (Math.sin(t * 1.4 + n.phase) + 1) * 0.16;
        const dotAlpha = Math.min(0.85, pulseAlpha + strength * 0.45);
        const dotRadius = 1.05 + strength * 1.05;

        ctx.fillStyle =
          strength > 0.15
            ? isDark
              ? `rgba(244, 244, 245, ${Math.min(0.92, dotAlpha + 0.08).toFixed(3)})`
              : `rgba(13, 13, 15, ${dotAlpha.toFixed(3)})`
            : isDark
              ? `rgba(161, 161, 170, ${(dotAlpha * 0.85).toFixed(3)})`
              : `rgba(161, 161, 170, ${dotAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, dotRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Connect nearby illuminated nodes with delicate 1px monochrome hairlines
      if (influenced.length > 0) {
        ctx.lineWidth = 1;
        const hairlineRgb = isDark ? '244, 244, 245' : '13, 13, 15';
        for (let i = 0; i < influenced.length; i++) {
          const a = influenced[i];

          // Subtle hairline to pointer
          ctx.strokeStyle = `rgba(${hairlineRgb}, ${(a.strength * (isDark ? 0.3 : 0.26)).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.node.x, a.node.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();

          // Subtle hairline between neighboring grid nodes
          for (let j = i + 1; j < influenced.length; j++) {
            const b = influenced[j];
            const manhattan =
              Math.abs(a.node.col - b.node.col) + Math.abs(a.node.row - b.node.row);
            if (manhattan === 1) {
              const alpha = Math.min(a.strength, b.strength) * (isDark ? 0.32 : 0.28);
              ctx.strokeStyle = `rgba(${hairlineRgb}, ${alpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.node.x, a.node.y);
              ctx.lineTo(b.node.x, b.node.y);
              ctx.stroke();
            }
          }
        }
      }

      // 4. Tiny circular monochrome micro-glints where traveling pulses hit intersections
      for (let i = 0; i < activeIntersections.length; i++) {
        const g = activeIntersections[i];
        ctx.fillStyle = isDark
          ? `rgba(244, 244, 245, ${(g.strength * 0.65).toFixed(3)})`
          : `rgba(13, 13, 15, ${(g.strength * 0.55).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(g.x, g.y, 1.5 + g.strength * 1.1, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = isDark
          ? `rgba(244, 244, 245, ${(g.strength * 0.32).toFixed(3)})`
          : `rgba(228, 228, 231, ${(g.strength * 0.85).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(g.x, g.y, 3 + g.strength * 4, 0, Math.PI * 2);
        ctx.stroke();
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (rafId === null && isVisibleInViewport && isTabVisible) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    rebuild();

    if (prefersReduced) {
      drawStaticFrame();
      const onResizeReduced = () => {
        rebuild();
        drawStaticFrame();
      };
      window.addEventListener('resize', onResizeReduced);
      return () => window.removeEventListener('resize', onResizeReduced);
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) startLoop();
      else stopLoop();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isVisibleInViewport = entry.isIntersecting;
          if (isVisibleInViewport) startLoop();
          else stopLoop();
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(section);

    const resizeObserver = new ResizeObserver(() => rebuild());
    resizeObserver.observe(section);

    section.addEventListener('pointermove', onPointerMove, { passive: true });
    section.addEventListener('pointerleave', onPointerLeave);
    section.addEventListener('pointercancel', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibilityChange);

    startLoop();

    return () => {
      stopLoop();
      observer.disconnect();
      resizeObserver.disconnect();
      section.removeEventListener('pointermove', onPointerMove);
      section.removeEventListener('pointerleave', onPointerLeave);
      section.removeEventListener('pointercancel', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [prefersReduced, sectionRef, isDark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="hero-engineering-canvas"
      className="pointer-events-none absolute inset-0 w-full h-full z-[4]"
    />
  );
}
