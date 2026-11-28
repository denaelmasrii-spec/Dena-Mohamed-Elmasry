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

  if (project.coverImage && !imageFailed) {
    const altText =
      project.coverAlt?.[locale] ?? `${project.title} — ${caption}`;

    const borderSurfaceClass =
      project.coverBorder === 'light'
        ? 'border-zinc-200 bg-zinc-100'
        : 'border-zinc-800 bg-[#262626]';

    return (
      <div
        data-testid={`project-cover-frame-${project.slug}`}
        className={`relative w-full aspect-[16/10] overflow-hidden rounded-lg border ${borderSurfaceClass} ${className}`}
      >
        <img
          src={project.coverImage}
          alt={altText}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className={`w-full h-full object-cover object-center rounded-lg ${
            prefersReduced
              ? ''
              : 'group-hover:scale-[1.03] transition-transform duration-500 ease-out'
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
