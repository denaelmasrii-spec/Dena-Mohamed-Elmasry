import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Expand } from 'lucide-react';
import type { Locale } from '../data/types';
import type { ProjectMediaItem } from '../data/media';
import { bstring, uiCopy } from '../data/translations';
import { buildResponsiveSrcSet, hasProjectMediaFile } from '../utils/mediaAvailability';
import { ArchitecturalFrame } from './ArchitecturalFrame';
import { WessamPermissionsDiagram } from './WessamPermissionsDiagram';

interface AnnotatedFigureProps {
  item: ProjectMediaItem;
  locale: Locale;
  eager?: boolean;
  alignSubgrid?: boolean;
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
  alignSubgrid = false,
  onOpenLightbox,
  className = '',
}: AnnotatedFigureProps) {
  const [imgError, setImgError] = useState(false);

  const useCustomDiagram = item.diagramId === 'wessam-permissions';
  const useCustomImage = Boolean(item.customSrc) && !imgError;
  const fileExists = useCustomImage || (hasProjectMediaFile(item.src) && !imgError);
  const resolvedSrc = useCustomImage ? item.customSrc! : item.src;
  const isDarkSurface = item.surfaceVariant === 'dark';
  const altText = bstring(item.alt, locale);
  const captionText = bstring(item.caption, locale);
  const decisionText = item.decisionLabel ? bstring(item.decisionLabel, locale) : null;
  const ArrowIcon = locale === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <figure
      className={`${
        alignSubgrid
          ? 'flex flex-col md:row-span-3 md:grid md:grid-rows-subgrid'
          : 'flex flex-col'
      } ${className}`}
      data-slot={item.slot}
    >
      {/* Optional top decision annotation: one arrow and one short sentence */}
      {decisionText && (
        <div
          data-testid={`decision-annotation-${item.slot}`}
          className="flex items-center gap-2.5 border border-b-0 border-[#0D0D0F] dark:border-[#27272A] bg-[#0D0D0F] dark:bg-[#121215] text-white dark:text-[#F4F4F5] px-4 py-2.5 text-xs sm:text-sm font-medium"
        >
          <ArrowIcon className="w-3.5 h-3.5 shrink-0 text-white dark:text-[#F4F4F5]" aria-hidden="true" />
          <span>{decisionText}</span>
        </div>
      )}

      <button
        type="button"
        onClick={(e) => onOpenLightbox(item, e.currentTarget)}
        aria-label={`${uiCopy.caseStudy.lightbox.openLabel[locale]}: ${captionText}`}
        data-testid={`case-study-figure-${item.slot}`}
        className={`group relative block w-full p-0 text-start overflow-hidden border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#0D0D0F] dark:focus-visible:outline-[#F4F4F5] cursor-zoom-in min-h-[44px] ${
          isDarkSurface
            ? decisionText
              ? 'border-[#0D0D0F] dark:border-[#27272A] hover:ring-1 hover:ring-[#0D0D0F] dark:hover:ring-[#F4F4F5]'
              : `rounded-xl ${item.borderClass ?? 'border-[#27272A] hover:border-zinc-500'}`
            : item.surfaceVariant === 'light'
              ? `${item.rounded ? 'rounded-xl ' : ''}border-[#E4E4E7] dark:border-[#27272A] hover:border-[#0D0D0F] dark:hover:border-[#F4F4F5] ${useCustomDiagram ? 'bg-white dark:bg-[#121215]' : 'bg-[#F7F7F7] dark:bg-[#121215]'}`
              : decisionText
                ? 'border-[#0D0D0F] dark:border-[#27272A] hover:ring-1 hover:ring-[#0D0D0F] dark:hover:ring-[#F4F4F5] bg-[#F7F7F7] dark:bg-[#121215]'
                : 'border-[#E4E4E7] dark:border-[#27272A] hover:border-[#0D0D0F] dark:hover:border-[#F4F4F5] bg-[#F7F7F7] dark:bg-[#121215]'
        }`}
        style={{
          ...(useCustomDiagram ? {} : { aspectRatio: `${item.width} / ${item.height}` }),
          ...(isDarkSurface
            ? { backgroundColor: item.surfaceBg ?? '#0B0B0D' }
            : item.surfaceBg
              ? { backgroundColor: item.surfaceBg }
              : {}),
        }}
      >
        {useCustomDiagram ? (
          <div className="w-full md:aspect-[16/9] transition-transform duration-500 ease-out group-hover:scale-[1.02]">
            <WessamPermissionsDiagram />
          </div>
        ) : fileExists ? (
          <img
            src={resolvedSrc}
            srcSet={useCustomImage ? undefined : buildResponsiveSrcSet(item.src)}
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
            className={`w-full h-full ${
              item.imageFit === 'contain'
                ? item.surfaceBg === '#F8FAFC'
                  ? `object-contain bg-[#F8FAFC] ${item.imagePaddingClass ?? 'p-4'}`
                  : item.surfaceBg === '#FAF5FA'
                    ? `object-contain bg-[#FAF5FA] ${item.imagePaddingClass ?? 'p-0'}`
                    : item.surfaceBg === '#FAF4EE'
                      ? `object-contain bg-[#FAF4EE] ${item.imagePaddingClass ?? 'p-0'}`
                      : item.surfaceBg === '#F8F7FC'
                        ? 'object-contain bg-[#F8F7FC] p-3'
                        : item.surfaceBg === '#FAF9F6'
                          ? 'object-contain bg-[#FAF9F6] p-3'
                          : item.surfaceBg === '#F8F7F3'
                            ? 'object-contain bg-[#F8F7F3] p-0'
                            : item.surfaceBg === '#F3F2F8'
                              ? 'object-contain bg-[#F3F2F8] p-0'
                              : 'object-contain bg-[#F4F7F5] p-2'
                : 'object-cover object-center'
            } ${item.brightnessClass ? `${item.brightnessClass} ` : ''}${
              isDarkSurface
                ? `${decisionText ? '' : 'rounded-xl '}transition-transform duration-500 ${
                    item.hoverScale === '1.03'
                      ? 'group-hover:scale-[1.03]'
                      : 'ease-out group-hover:scale-[1.02]'
                  }`
                : item.surfaceVariant === 'light'
                  ? `${item.rounded ? 'rounded-xl ' : ''}transition-transform duration-500 ease-out ${
                      item.hoverScale === '1.03' ? 'group-hover:scale-[1.03]' : 'group-hover:scale-[1.02]'
                    }`
                  : 'transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]'
            }`}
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
          className={`absolute top-3 end-3 inline-flex items-center justify-center w-8 h-8 border transition-all duration-150 ${
            isDarkSurface
              ? 'rounded-lg bg-[#141417]/85 border-[#27272A] text-white backdrop-blur-sm opacity-85 group-hover:opacity-100 group-hover:border-white/50'
              : item.expandBackdrop === 'frosted'
                ? `${item.rounded ? 'rounded-lg ' : ''}bg-white/90 dark:bg-[#121215]/90 backdrop-blur-sm border-zinc-200 dark:border-[#27272A] shadow-sm text-[#0D0D0F] dark:text-[#F4F4F5] opacity-90 group-hover:opacity-100 group-hover:border-[#0D0D0F] dark:group-hover:border-[#F4F4F5]`
                : `${item.rounded ? 'rounded-lg ' : ''}bg-white/90 dark:bg-[#121215]/90 border-[#E4E4E7] dark:border-[#27272A] text-[#0D0D0F] dark:text-[#F4F4F5] opacity-80 group-hover:opacity-100 group-hover:border-[#0D0D0F] dark:group-hover:border-[#F4F4F5]`
          }`}
        >
          <Expand className="w-3.5 h-3.5" />
        </span>
      </button>

      <figcaption className="mt-3 text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed max-w-[70ch]">
        {captionText}
      </figcaption>
    </figure>
  );
}
