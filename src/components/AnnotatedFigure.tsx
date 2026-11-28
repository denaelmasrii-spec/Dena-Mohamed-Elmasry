import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Expand } from 'lucide-react';
import type { Locale } from '../data/types';
import type { ProjectMediaItem } from '../data/media';
import { bstring, uiCopy } from '../data/translations';
import { buildResponsiveSrcSet, hasProjectMediaFile } from '../utils/mediaAvailability';
import { ArchitecturalFrame } from './ArchitecturalFrame';

interface AnnotatedFigureProps {
  item: ProjectMediaItem;
  locale: Locale;
  eager?: boolean;
  onOpenLightbox: (item: ProjectMediaItem, triggerEl: HTMLButtonElement | null) => void;
  className?: string;
}

function getSlotLabel(slot: string): string {
  return slot.toUpperCase().replace('-', ' ');
}

export function AnnotatedFigure({
  item,
  locale,
  eager = false,
  onOpenLightbox,
  className = '',
}: AnnotatedFigureProps) {
  const [imgError, setImgError] = useState(false);

  const fileExists = hasProjectMediaFile(item.src) && !imgError;
  const altText = bstring(item.alt, locale);
  const captionText = bstring(item.caption, locale);
  const decisionText = item.decisionLabel ? bstring(item.decisionLabel, locale) : null;
  const ArrowIcon = locale === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <figure className={`flex flex-col ${className}`} data-slot={item.slot}>
      {/* Optional top decision annotation: one arrow and one short sentence */}
      {decisionText && (
        <div
          data-testid={`decision-annotation-${item.slot}`}
          className="flex items-center gap-2.5 border border-b-0 border-[#0D0D0F] bg-[#0D0D0F] text-white px-4 py-2.5 text-xs sm:text-sm font-medium"
        >
          <ArrowIcon className="w-3.5 h-3.5 shrink-0 text-white" aria-hidden="true" />
          <span>{decisionText}</span>
        </div>
      )}

      <button
        type="button"
        onClick={(e) => onOpenLightbox(item, e.currentTarget)}
        aria-label={`${uiCopy.caseStudy.lightbox.openLabel[locale]}: ${captionText}`}
        className={`group relative block w-full text-start overflow-hidden border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#0D0D0F] cursor-zoom-in min-h-[44px] ${
          decisionText
            ? 'border-[#0D0D0F] hover:ring-1 hover:ring-[#0D0D0F]'
            : 'border-[#E4E4E7] hover:border-[#0D0D0F]'
        } bg-[#F7F7F7]`}
        style={{ aspectRatio: `${item.width} / ${item.height}` }}
      >
        {fileExists ? (
          <img
            src={item.src}
            srcSet={buildResponsiveSrcSet(item.src)}
            sizes={
              item.slot.startsWith('final-')
                ? '(max-width: 767px) 100vw, 33vw'
                : '(max-width: 1023px) 100vw, 900px'
            }
            width={item.width}
            height={item.height}
            alt={altText}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full">
            <ArchitecturalFrame
              variant="light"
              size={item.slot === 'hero' ? 'lg' : 'md'}
              hoverScale
              aspectClass="h-full w-full"
              schematic={item.schematic ?? 'marketplace'}
              slotLabel={getSlotLabel(item.slot)}
              caption={captionText}
              hideCaption
              className="h-full w-full [&>div]:border-0"
            />
          </div>
        )}

        {/* Subtle corner expand cue */}
        <span
          aria-hidden="true"
          className="absolute top-3 end-3 inline-flex items-center justify-center w-8 h-8 bg-white/90 border border-[#E4E4E7] text-[#0D0D0F] opacity-80 group-hover:opacity-100 group-hover:border-[#0D0D0F] transition-all duration-150"
        >
          <Expand className="w-3.5 h-3.5" />
        </span>
      </button>

      <figcaption className="mt-3 text-xs sm:text-sm text-[#52525B] leading-relaxed max-w-[70ch]">
        {captionText}
      </figcaption>
    </figure>
  );
}
