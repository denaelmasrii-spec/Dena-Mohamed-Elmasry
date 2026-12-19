import React, { useState } from 'react';
import type { Locale, ProjectItem } from '../data/types';
import { ArchitecturalFrame } from './ArchitecturalFrame';
import { usePrefersReducedMotion } from './MotionPrimitives';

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
  fallbackAspectClass = 'aspect-[16/10]',
  className = '',
}: ProjectCoverMediaProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const prefersReduced = usePrefersReducedMotion();
  const coverSrc = project.thumbnailImage ?? project.coverImage;

  if (coverSrc && !imageFailed) {
    const altText =
      project.coverAlt?.[locale] ?? `${project.title} — ${caption}`;

    const borderSurfaceClass =
      project.coverBorder === 'light'
        ? 'border-zinc-200 bg-zinc-100'
        : 'border-zinc-800 bg-[#262626]';

    const aspectClass =
      project.slug === '3keys' ? 'aspect-[16/9]' : 'aspect-[16/10]';

    return (
      <div
        data-testid={`project-cover-frame-${project.slug}`}
        className={`relative w-full ${aspectClass} overflow-hidden rounded-lg border ${borderSurfaceClass} ${className}`}
      >
        <img
          src={coverSrc}
          alt={altText}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className={`w-full h-full object-cover object-center rounded-lg ${
            project.slug === '3keys' ? 'brightness-[1.08] ' : ''
          }${
            prefersReduced
              ? ''
              : `${project.slug === 'wessam' || project.slug === '3keys' ? 'group-hover:scale-[1.02]' : 'group-hover:scale-[1.03]'} transition-transform duration-500 ease-out`
          }`}
        />
      </div>
    );
  }

  return (
    <ArchitecturalFrame
      variant={variant}
      size={size}
      hoverScale
      aspectClass={imageFailed ? 'aspect-[16/10]' : fallbackAspectClass}
      schematic={schematic}
      slotLabel={slotLabel}
      caption={caption}
      className={className}
    />
  );
}
