export interface Point2D {
  x: number;
  y: number;
}

export interface ParallaxOffsets {
  desktop: Point2D;
  mobile: Point2D;
  vector: Point2D;
}

export const HERO_GRID_CELL_PX = 20;
export const HERO_SPOTLIGHT_RADIUS_PX = 150;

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
