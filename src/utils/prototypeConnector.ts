export interface OrthogonalSegmentInput {
  cardEdgeX: number;
  yStart: number;
  yEnd: number;
  stepOut: number;
  side: 'left' | 'right';
}

export interface OrthogonalSegmentGeometry {
  pathD: string;
  totalLength: number;
  outerX: number;
  yStart: number;
  yEnd: number;
  yMid: number;
  cardEdgeX: number;
  side: 'left' | 'right';
}

/**
 * Builds a strictly 90-degree orthogonal SVG path (M and L commands only, zero curves)
 * exiting a card's vertical border, stepping straight into the empty side margin,
 * dropping vertically, and stepping straight back into the next card's border.
 */
export function buildOrthogonalSegment(
  input: OrthogonalSegmentInput
): OrthogonalSegmentGeometry {
  const { cardEdgeX, yStart, yEnd, stepOut, side } = input;
  const dir = side === 'right' ? 1 : -1;
  const outerX = cardEdgeX + dir * stepOut;

  const pathD = [
    `M ${cardEdgeX} ${yStart}`,
    `L ${outerX} ${yStart}`,
    `L ${outerX} ${yEnd}`,
    `L ${cardEdgeX} ${yEnd}`,
  ].join(' ');

  const totalLength = Math.abs(stepOut) * 2 + Math.abs(yEnd - yStart);
  const yMid = (yStart + yEnd) / 2;

  return {
    pathD,
    totalLength,
    outerX,
    yStart,
    yEnd,
    yMid,
    cardEdgeX,
    side,
  };
}

/**
 * Computes clamped [0, 1] drawing progress for a vertical connector span
 * based on where a reading-line coordinate sits relative to [yStart, yEnd].
 */
export function computeConnectorProgress(
  readingLineY: number,
  yStart: number,
  yEnd: number
): number {
  const span = yEnd - yStart;
  if (span <= 0) return readingLineY >= yStart ? 1 : 0;
  const raw = (readingLineY - yStart) / span;
  if (raw <= 0) return 0;
  if (raw >= 1) return 1;
  return raw;
}

/**
 * Computes the horizontal step-out distance inside the open side margin,
 * ensuring the vertical line never touches cards or clips off the viewport edge.
 */
export function computeStepOutOffset(sideMarginPx: number): number {
  return Math.min(52, Math.max(18, Math.floor(sideMarginPx - 16)));
}
