declare const __AVAILABLE_PROJECT_MEDIA__: string[] | undefined;

export const availableProjectMedia: ReadonlySet<string> = new Set(
  typeof __AVAILABLE_PROJECT_MEDIA__ !== 'undefined' ? __AVAILABLE_PROJECT_MEDIA__ : []
);

export function hasProjectMediaFile(src: string): boolean {
  return availableProjectMedia.has(src);
}

/**
 * Builds responsive 800w / 1600w srcset pointing to -800.webp / -1600.webp variants
 * when exported, or falling back safely to the base .webp file so no broken 404 occurs.
 */
export function buildResponsiveSrcSet(src: string): string {
  const extMatch = src.match(/(\.[^.]+)$/);
  if (!extMatch) return `${src} 800w, ${src} 1600w`;
  const ext = extMatch[1];
  const base = src.slice(0, -ext.length);
  const src800 = `${base}-800${ext}`;
  const src1600 = `${base}-1600${ext}`;

  const resolved800 = availableProjectMedia.has(src800) ? src800 : src;
  const resolved1600 = availableProjectMedia.has(src1600) ? src1600 : src;
  return `${resolved800} 800w, ${resolved1600} 1600w`;
}
