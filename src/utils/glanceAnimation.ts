export type ParsedGlanceValue =
  | {
      kind: 'numeric';
      target: number;
      suffix: string;
      useArabicIndic: boolean;
    }
  | {
      kind: 'split';
      left: string;
      separator: string;
      right: string;
    };

const ARABIC_INDIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'] as const;

const ARABIC_TO_ASCII: Record<string, string> = {
  '٠': '0',
  '١': '1',
  '٢': '2',
  '٣': '3',
  '٤': '4',
  '٥': '5',
  '٦': '6',
  '٧': '7',
  '٨': '8',
  '٩': '9',
};

export const GLANCE_COUNT_DURATION_MS = 1200;
export const GLANCE_STAGGER_MS = 90;

/**
 * Evaluates cubic-bezier(0.16, 1, 0.3, 1) at normalized time x in [0, 1].
 */
export function cubicBezierEaseOut(x: number): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;

  const p1x = 0.16;
  const p1y = 1.0;
  const p2x = 0.3;
  const p2y = 1.0;

  const sampleCurveX = (t: number) =>
    ((1 - 3 * p2x + 3 * p1x) * t + (3 * p2x - 6 * p1x)) * t * t + 3 * p1x * t;
  const sampleCurveY = (t: number) =>
    ((1 - 3 * p2y + 3 * p1y) * t + (3 * p2y - 6 * p1y)) * t * t + 3 * p1y * t;

  let lo = 0;
  let hi = 1;
  let t = x;

  for (let i = 0; i < 16; i++) {
    t = (lo + hi) / 2;
    const xEst = sampleCurveX(t);
    if (Math.abs(xEst - x) < 1e-5) break;
    if (xEst < x) {
      lo = t;
    } else {
      hi = t;
    }
  }

  return Math.min(1, Math.max(0, sampleCurveY(t)));
}

/**
 * Parses a localized glance value into either a countable numeric metric
 * (preserving suffix and ASCII vs Arabic-Indic numerals) or a split token ("RTL + LTR").
 */
export function parseGlanceValue(raw: string): ParsedGlanceValue {
  const trimmed = raw.trim();
  const numericMatch = trimmed.match(/^([0-9٠-٩]+)(.*)$/);

  if (numericMatch) {
    const digitsToken = numericMatch[1];
    const suffix = numericMatch[2] ?? '';
    const useArabicIndic = /[٠-٩]/.test(digitsToken);
    const asciiDigits = digitsToken.replace(/[٠-٩]/g, (ch) => ARABIC_TO_ASCII[ch] ?? ch);
    const target = Number.parseInt(asciiDigits, 10);

    return {
      kind: 'numeric',
      target: Number.isFinite(target) ? target : 0,
      suffix,
      useArabicIndic,
    };
  }

  const splitMatch = trimmed.match(/^(\S+)\s*(\+)\s*(\S+)$/);
  if (splitMatch) {
    return {
      kind: 'split',
      left: splitMatch[1],
      separator: splitMatch[2],
      right: splitMatch[3],
    };
  }

  return {
    kind: 'split',
    left: trimmed,
    separator: '',
    right: '',
  };
}

/**
 * Formats a non-negative integer using ASCII or Eastern Arabic-Indic numerals.
 */
export function formatAnimatedGlanceNumber(value: number, useArabicIndic: boolean): string {
  const safe = Math.max(0, Math.round(value));
  const ascii = String(safe);
  if (!useArabicIndic) return ascii;
  return ascii.replace(/\d/g, (digit) => ARABIC_INDIC_DIGITS[Number(digit)] ?? digit);
}

/**
 * Computes the eased count-up integer value at elapsedMs over durationMs.
 */
export function computeCountUpValue(
  elapsedMs: number,
  durationMs: number,
  target: number
): number {
  if (target <= 0) return 0;
  if (elapsedMs <= 0) return 0;
  if (durationMs <= 0 || elapsedMs >= durationMs) return target;

  const eased = cubicBezierEaseOut(elapsedMs / durationMs);
  return Math.min(target, Math.max(0, Math.round(eased * target)));
}
