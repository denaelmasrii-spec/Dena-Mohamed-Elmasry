export interface Point2D {
  x: number;
  y: number;
}

export interface ParallaxOffsets {
  desktop: Point2D;
  mobile: Point2D;
  vector: Point2D;
}

export type HeroAccentKind = 'plus' | 'sparkle';
export type HeroAccentTone = 'ink' | 'silver';

export interface HeroBackdropNode {
  id: string;
  kind: HeroAccentKind;
  tone: HeroAccentTone;
  xPct: number;
  yPct: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  desktopOnly?: boolean;
}

export const HERO_GRID_CELL_PX = 24;
export const HERO_GRID_DRIFT_DURATION_SEC = 20;
export const HERO_SPOTLIGHT_RADIUS_PX = 150;

export const HERO_MONOCHROME_RADIAL_GRADIENT =
  'radial-gradient(circle, rgba(13, 13, 15, 0.055) 0%, rgba(161, 161, 170, 0.03) 45%, transparent 75%)';

export const HERO_MONOCHROME_RADIAL_GRADIENT_DARK =
  'radial-gradient(circle, rgba(255, 255, 255, 0.055) 0%, rgba(161, 161, 170, 0.025) 45%, transparent 75%)';

export const HERO_BACKDROP_NODES: readonly HeroBackdropNode[] = [
  { id: 'hero-node-01', kind: 'sparkle', tone: 'ink', xPct: 5, yPct: 4.5, sizePx: 14, durationSec: 5.2, delaySec: -0.8 },
  { id: 'hero-node-02', kind: 'plus', tone: 'silver', xPct: 21, yPct: 4, sizePx: 12, durationSec: 4.6, delaySec: -2.1 },
  { id: 'hero-node-03', kind: 'sparkle', tone: 'silver', xPct: 39, yPct: 9.5, sizePx: 11, durationSec: 5.8, delaySec: -3.4, desktopOnly: true },
  { id: 'hero-node-04', kind: 'plus', tone: 'ink', xPct: 51, yPct: 15, sizePx: 14, durationSec: 4.8, delaySec: -1.3, desktopOnly: true },
  { id: 'hero-node-05', kind: 'sparkle', tone: 'ink', xPct: 55.5, yPct: 29, sizePx: 15, durationSec: 5.6, delaySec: -4.2, desktopOnly: true },
  { id: 'hero-node-06', kind: 'plus', tone: 'silver', xPct: 54, yPct: 58, sizePx: 12, durationSec: 6.2, delaySec: -2.7, desktopOnly: true },
  { id: 'hero-node-07', kind: 'sparkle', tone: 'silver', xPct: 57, yPct: 78, sizePx: 12, durationSec: 5.0, delaySec: -0.5, desktopOnly: true },
  { id: 'hero-node-08', kind: 'plus', tone: 'ink', xPct: 68, yPct: 4.2, sizePx: 13, durationSec: 5.4, delaySec: -1.9 },
  { id: 'hero-node-09', kind: 'sparkle', tone: 'ink', xPct: 87, yPct: 5.2, sizePx: 16, durationSec: 4.9, delaySec: -3.1 },
  { id: 'hero-node-10', kind: 'plus', tone: 'silver', xPct: 95, yPct: 26, sizePx: 12, durationSec: 6.0, delaySec: -4.5, desktopOnly: true },
  { id: 'hero-node-11', kind: 'sparkle', tone: 'silver', xPct: 93.5, yPct: 55, sizePx: 14, durationSec: 5.3, delaySec: -2.0, desktopOnly: true },
  { id: 'hero-node-12', kind: 'plus', tone: 'ink', xPct: 89, yPct: 94.5, sizePx: 13, durationSec: 4.7, delaySec: -0.9 },
  { id: 'hero-node-13', kind: 'sparkle', tone: 'silver', xPct: 71, yPct: 95.5, sizePx: 11, durationSec: 6.4, delaySec: -3.8 },
  { id: 'hero-node-14', kind: 'plus', tone: 'silver', xPct: 39, yPct: 94, sizePx: 12, durationSec: 5.5, delaySec: -2.4, desktopOnly: true },
  { id: 'hero-node-15', kind: 'sparkle', tone: 'ink', xPct: 12, yPct: 94.5, sizePx: 13, durationSec: 5.1, delaySec: -1.5 },
  { id: 'hero-node-16', kind: 'plus', tone: 'silver', xPct: 3.5, yPct: 48, sizePx: 11, durationSec: 6.1, delaySec: -3.6, desktopOnly: true },
  { id: 'hero-node-17', kind: 'sparkle', tone: 'silver', xPct: 4.5, yPct: 76, sizePx: 12, durationSec: 5.7, delaySec: -4.9, desktopOnly: true },
  { id: 'hero-node-18', kind: 'plus', tone: 'ink', xPct: 61, yPct: 14, sizePx: 11, durationSec: 4.5, delaySec: -2.9, desktopOnly: true },
];

export function getHeroNodeToneColor(tone: HeroAccentTone): '#0D0D0F' | '#71717A' {
  return tone === 'ink' ? '#0D0D0F' : '#71717A';
}

export function isStrictMonochromeHex(hex: string): boolean {
  const normalized = hex.trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{6}$/.test(normalized)) return false;
  const r = parseInt(normalized.slice(0, 2), 16);
  const g = parseInt(normalized.slice(2, 4), 16);
  const b = parseInt(normalized.slice(4, 6), 16);
  return Math.max(r, g, b) - Math.min(r, g, b) <= 10;
}

/**
 * Clamps pointer coordinates inside a container rectangle.
 */
export function clampPointerToBounds(
  x: number,
  y: number,
  width: number,
  height: number
): Point2D {
  const safeWidth = Math.max(1, width);
  const safeHeight = Math.max(1, height);
  return {
    x: Math.min(safeWidth, Math.max(0, x)),
    y: Math.min(safeHeight, Math.max(0, y)),
  };
}

/**
 * Computes normalized pointer coordinates in [-1, 1] relative to container center.
 */
export function normalizePointerOffset(
  x: number,
  y: number,
  width: number,
  height: number
): Point2D {
  const safeWidth = Math.max(1, width);
  const safeHeight = Math.max(1, height);
  const clamped = clampPointerToBounds(x, y, safeWidth, safeHeight);
  return {
    x: (clamped.x / safeWidth - 0.5) * 2,
    y: (clamped.y / safeHeight - 0.5) * 2,
  };
}

/**
 * Computes layered GPU-composited parallax offsets (in px) for the Hero wireframe layers.
 * Returns zero offsets when reduced motion is preferred or pointer is inactive.
 */
export function computeWireframeParallax(
  normX: number,
  normY: number,
  active: boolean,
  reducedMotion: boolean
): ParallaxOffsets {
  if (!active || reducedMotion) {
    return {
      desktop: { x: 0, y: 0 },
      mobile: { x: 0, y: 0 },
      vector: { x: 0, y: 0 },
    };
  }

  return {
    desktop: {
      x: Math.round(normX * 4 * 100) / 100,
      y: Math.round(normY * 3 * 100) / 100,
    },
    mobile: {
      x: Math.round(normX * 10 * 100) / 100,
      y: Math.round(normY * 8 * 100) / 100,
    },
    vector: {
      x: Math.round(normX * 7 * 100) / 100,
      y: Math.round(normY * 5 * 100) / 100,
    },
  };
}
