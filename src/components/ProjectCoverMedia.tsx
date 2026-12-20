import React, { useState } from 'react';
import type { Locale, ProjectItem } from '../data/types';
import { ArchitecturalFrame } from './ArchitecturalFrame';
import { usePrefersReducedMotion } from './MotionPrimitives';
import { getCoverFraming } from '../utils/coverFraming';

interface ProjectCoverMediaProps {
  project: ProjectItem;
  locale: Locale;
  variant: 'light' | 'dark';
  schematic: 'marketplace' | 'matrix' | 'mobile-split' | 'mobile' | 'website';
  slotLabel: string;
  caption: string;
  size?: 'md' | 'lg';
  fallbackAspectClass?: string;
  className?: string;
}

export function ProjectCoverMedia({
  project,
  locale,
  variant,
  schematic,
  slotLabel,
  caption,
  size = 'md',
  fallbackAspectClass = 'aspect-[16/9]',
  className = '',
}: ProjectCoverMediaProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const prefersReduced = usePrefersReducedMotion();
  const coverSrc = project.thumbnailImage ?? project.coverImage;

  if (coverSrc && !imageFailed) {
    const altText =
      project.coverAlt?.[locale] ?? `${project.title} — ${caption}`;
    const framing = getCoverFraming(project.slug);

    const defaultBorderSurfaceClass =
      project.coverBorder === 'light'
        ? 'border-zinc-200 dark:border-[#27272A] bg-zinc-100 dark:bg-[#18181B]'
        : 'border-zinc-800 bg-[#262626]';

    const borderSurfaceClass = framing.backdropClass
      ? `${framing.borderClass ?? (project.coverBorder === 'light' ? 'border-zinc-200 dark:border-[#27272A]' : 'border-zinc-800')} ${framing.backdropClass}`
      : defaultBorderSurfaceClass;

    const aspectClass = 'aspect-[16/9]';
    const hoverScaleClass = prefersReduced
      ? ''
      : `${project.slug === 'wessam' || project.slug === '3keys' ? 'group-hover:scale-[1.02]' : 'group-hover:scale-[1.03]'} transition-transform duration-500 ease-out`;

    return (
      <div
        data-testid={`project-cover-frame-${project.slug}`}
        data-fit={framing.isWideContain ? 'contain' : 'cover'}
        className={`relative w-full ${aspectClass} overflow-hidden rounded-lg border ${borderSurfaceClass} ${framing.paddingClass} ${className}`}
      >
        <img
          src={coverSrc}
          alt={altText}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className={`w-full h-full ${framing.fitClass} rounded-lg ${
            project.slug === '3keys' ? 'brightness-[1.08] ' : ''
          }${hoverScaleClass}`}
        />
      </div>
    );
  }

  return (
    <ArchitecturalFrame
      variant={variant}
      size={size}
      hoverScale
      aspectClass={imageFailed ? 'aspect-[16/9]' : fallbackAspectClass}
      schematic={schematic}
      slotLabel={slotLabel}
      caption={caption}
      className={className}
    />
  );
}
