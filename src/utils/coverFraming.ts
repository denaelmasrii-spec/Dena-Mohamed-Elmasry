export interface CoverFramingConfig {
  fitClass: 'object-contain object-center' | 'object-cover object-center';
  paddingClass: string;
  backdropClass: string | null;
  borderClass: string | null;
  isWideContain: boolean;
}

const DEFAULT_FRAMING: CoverFramingConfig = {
  fitClass: 'object-cover object-center',
  paddingClass: '',
  backdropClass: null,
  borderClass: null,
  isWideContain: false,
};

const WIDE_COVER_FRAMING: Record<string, CoverFramingConfig> = {
  '3keys': {
    fitClass: 'object-contain object-center',
    paddingClass: 'px-2',
    backdropClass: 'bg-[#111010]',
    borderClass: 'border-zinc-800',
    isWideContain: true,
  },
  buyzo: {
    fitClass: 'object-contain object-center',
    paddingClass: 'px-2',
    backdropClass: 'bg-[#161547]',
    borderClass: 'border-zinc-800/80 dark:border-[#27272A]',
    isWideContain: true,
  },
  wessam: {
    fitClass: 'object-contain object-center',
    paddingClass: '',
    backdropClass: 'bg-[#11162B]',
    borderClass: 'border-zinc-800',
    isWideContain: true,
  },
  'skills-bank': {
    fitClass: 'object-contain object-center',
    paddingClass: '',
    backdropClass: 'bg-[#EFF3FC]',
    borderClass: 'border-zinc-200 dark:border-[#27272A]',
    isWideContain: true,
  },
  glimsy: {
    fitClass: 'object-contain object-center',
    paddingClass: '',
    backdropClass: 'bg-gradient-to-r from-[#5E1FD0] to-[#D93AB5]',
    borderClass: 'border-zinc-200/70 dark:border-[#27272A]',
    isWideContain: true,
  },
  peip: {
    fitClass: 'object-contain object-center',
    paddingClass: '',
    backdropClass: 'bg-[#E3EFF5]',
    borderClass: 'border-zinc-200 dark:border-[#27272A]',
    isWideContain: true,
  },
  'mixed-miles': {
    fitClass: 'object-contain object-center',
    paddingClass: '',
    backdropClass: 'bg-[#F3EDF7]',
    borderClass: 'border-zinc-200 dark:border-[#27272A]',
    isWideContain: true,
  },
};

export function getCoverFraming(slug: string): CoverFramingConfig {
  return WIDE_COVER_FRAMING[slug] ?? DEFAULT_FRAMING;
}
