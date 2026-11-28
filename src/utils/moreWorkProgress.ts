export interface SectionScrollParams {
  scrollY: number;
  sectionTop: number;
  sectionHeight: number;
  viewportHeight: number;
  navbarHeight?: number;
}

/**
 * Computes bounded [0, 1] scroll progress through the #more-work section.
 * Returns 0 before the section top reaches the sticky navbar offset,
 * scales linearly until the section bottom reaches the viewport bottom,
 * and clamps at 1 once past the end (or immediately when the entire section fits in view).
 */
export function computeSectionScrollProgress({
  scrollY,
  sectionTop,
  sectionHeight,
  viewportHeight,
  navbarHeight = 64,
}: SectionScrollParams): number {
  if (sectionHeight <= 0 || viewportHeight <= 0) {
    return 0;
  }

  const start = sectionTop - navbarHeight;
  const end = sectionTop + sectionHeight - viewportHeight;

  if (end <= start) {
    return scrollY >= start ? 1 : 0;
  }

  const raw = (scrollY - start) / (end - start);
  return Math.min(1, Math.max(0, raw));
}

/**
 * Computes a human-readable archive progress count (e.g. 3 of 15 on initial desktop row,
 * advancing smoothly to 15 of 15 at the bottom of the section).
 */
export function computeArchiveProgressCount(
  progress: number,
  totalCount: number,
  columns = 3
): number {
  if (totalCount <= 0) return 0;
  const clamped = Math.min(1, Math.max(0, progress));
  const safeCols = Math.max(1, Math.floor(columns));
  const initialVisible = Math.min(totalCount, safeCols);
  const remaining = totalCount - initialVisible;
  return Math.min(totalCount, initialVisible + Math.round(clamped * remaining));
}

/**
 * Formats a zero-padded archive indicator like "03 / 15".
 */
export function formatArchiveProgressLabel(
  currentCount: number,
  totalCount: number
): string {
  const safeTotal = Math.max(0, totalCount);
  const safeCurrent = Math.min(safeTotal, Math.max(0, currentCount));
  return `${String(safeCurrent).padStart(2, '0')} / ${String(safeTotal).padStart(2, '0')}`;
}

/**
 * Computes the target window.scrollY so the top of the project grid sits
 * cleanly beneath the sticky navbar and sticky More Work filter bar.
 */
export function computeFilterScrollTargetY(
  gridTopInDocument: number,
  navbarHeight: number,
  stickyHeaderHeight: number,
  breathingGap = 24
): number {
  return Math.max(
    0,
    Math.round(gridTopInDocument - navbarHeight - stickyHeaderHeight - breathingGap)
  );
}
