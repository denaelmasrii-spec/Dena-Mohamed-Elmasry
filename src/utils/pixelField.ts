import type { DiagramRole, DiagramWidget, RoleId } from '../data/types';

export interface PixelGridDimensions {
  cellSize: number;
  cols: number;
  rows: number;
  count: number;
}

export interface PixelNode {
  index: number;
  col: number;
  row: number;
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  matrixRow: number; // 0: admin, 1: owner, 2: head
  matrixCol: number; // 0..4 widgets
  isPermitted: boolean;
  phase: number;
  scale: number;
  opacity: number;
}

export interface TextMaskRect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export const MAX_PIXEL_COUNT = 4000;
export const POINTER_RADIUS = 140;
export const POINTER_RELEASE_MS = 600;
export const TEXT_CLEAR_OPACITY = 0.08;

/**
 * Computes responsive grid cell size and counts capped at MAX_PIXEL_COUNT (4000).
 * Desktop (>= 768px): starts at 16px (within 12-16px).
 * Mobile (< 768px): starts at 20px (within 18-22px).
 */
export function computePixelGridDimensions(
  width: number,
  height: number
): PixelGridDimensions {
  const safeW = Math.max(1, Math.floor(width));
  const safeH = Math.max(1, Math.floor(height));
  let cellSize = safeW >= 768 ? 16 : 20;

  let cols = Math.max(1, Math.floor(safeW / cellSize));
  let rows = Math.max(1, Math.floor(safeH / cellSize));

  while (cols * rows > MAX_PIXEL_COUNT) {
    cellSize += 2;
    cols = Math.max(1, Math.floor(safeW / cellSize));
    rows = Math.max(1, Math.floor(safeH / cellSize));
  }

  return {
    cellSize,
    cols,
    rows,
    count: cols * rows,
  };
}

/**
 * Lightweight smooth 2D trigonometric noise in range [-1, 1].
 */
export function smoothNoise2D(x: number, y: number, t: number): number {
  const n1 = Math.sin(x * 0.27 + t * 0.45) * Math.cos(y * 0.31 - t * 0.35);
  const n2 = Math.sin((x + y) * 0.19 - t * 0.25) * 0.5;
  return (n1 + n2) / 1.5;
}

/**
 * Computes how much a pixel near text must fade so headline/body text remains legible.
 * Returns a multiplier in [0, 1] where inside textMask => 0 (<= 0.08 opacity ceiling).
 */
export function computeTextMaskAttenuation(
  px: number,
  py: number,
  mask: TextMaskRect | null,
  feather = 56
): number {
  if (!mask) return 1;
  const dx = Math.max(mask.left - px, 0, px - mask.right);
  const dy = Math.max(mask.top - py, 0, py - mask.bottom);
  const dist = Math.hypot(dx, dy);
  if (dist <= 0) return 0;
  if (dist >= feather) return 1;
  return dist / feather;
}

/**
 * Builds pixel nodes mapped to the 3x5 roles-by-permissions matrix target layout.
 * Target grid sits cleanly in the visual field away from the headline/body text column
 * (respecting LTR and RTL direction) and distributes pixels evenly inside each cell.
 */
export function createPixelNodes(
  width: number,
  height: number,
  roles: DiagramRole[],
  widgets: DiagramWidget[],
  isRtl = false
): { dims: PixelGridDimensions; nodes: PixelNode[] } {
  const dims = computePixelGridDimensions(width, height);
  const { cellSize, cols, rows } = dims;
  const nodes: PixelNode[] = [];

  const numMatrixRows = Math.max(1, roles.length);
  const numMatrixCols = Math.max(1, widgets.length);

  // Place the 3x5 target matrix in the diagram side of the hero on desktop
  // (right side in LTR, left side in RTL) so attracted pixels never pile behind text.
  const isDesktop = width >= 1024;
  const targetLeft = isDesktop
    ? isRtl
      ? width * 0.04
      : width * 0.56
    : width * 0.08;
  const targetWidth = isDesktop ? width * 0.4 : width * 0.84;
  const targetTop = height * 0.12;
  const targetHeight = height * 0.76;

  const matrixCellW = targetWidth / numMatrixCols;
  const matrixCellH = targetHeight / numMatrixRows;

  const offsetX = (width - cols * cellSize) / 2;
  const offsetY = (height - rows * cellSize) / 2;

  let index = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const homeX = offsetX + c * cellSize + cellSize * 0.5;
      const homeY = offsetY + r * cellSize + cellSize * 0.5;

      const matrixRow = Math.min(
        numMatrixRows - 1,
        Math.floor((r / rows) * numMatrixRows)
      );
      const matrixCol = Math.min(
        numMatrixCols - 1,
        Math.floor((c / cols) * numMatrixCols)
      );

      const role = roles[matrixRow];
      const widget = widgets[matrixCol];
      const isPermitted =
        role && widget ? role.sees.includes(widget.id) : false;

      // Distribute intra-cell targets smoothly across 76% of each matrix cell
      const subU = ((c / cols) * numMatrixCols) - matrixCol;
      const subV = ((r / rows) * numMatrixRows) - matrixRow;

      const cellLeft = targetLeft + matrixCol * matrixCellW;
      const cellTop = targetTop + matrixRow * matrixCellH;
      const padX = matrixCellW * 0.12;
      const padY = matrixCellH * 0.12;

      const targetX = cellLeft + padX + subU * (matrixCellW - padX * 2);
      const targetY = cellTop + padY + subV * (matrixCellH - padY * 2);

      const phase = ((c * 37 + r * 53) % 100) / 100 * Math.PI * 2;

      nodes.push({
        index,
        col: c,
        row: r,
        homeX,
        homeY,
        x: homeX,
        y: homeY,
        targetX,
        targetY,
        matrixRow,
        matrixCol,
        isPermitted,
        phase,
        scale: 1,
        opacity: 0.1,
      });
      index++;
    }
  }

  return { dims, nodes };
}

/**
 * Pure helper returning role index for a given RoleId.
 */
export function getRoleRowIndex(roles: DiagramRole[], roleId: RoleId | null): number {
  if (!roleId) return -1;
  return roles.findIndex((r) => r.id === roleId);
}
