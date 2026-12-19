import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Locale } from '../data/types';
import type { ProjectMediaItem } from '../data/media';
import { bstring, uiCopy } from '../data/translations';
import { buildResponsiveSrcSet, hasProjectMediaFile } from '../utils/mediaAvailability';
import { ArchitecturalFrame } from './ArchitecturalFrame';
import { WessamPermissionsDiagram } from './WessamPermissionsDiagram';

interface MediaLightboxProps {
  items: ProjectMediaItem[];
  activeItem: ProjectMediaItem | null;
  locale: Locale;
  onSelect: (item: ProjectMediaItem) => void;
  onClose: () => void;
}

export function MediaLightbox({
  items,
  activeItem,
  locale,
  onSelect,
  onClose,
}: MediaLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [activeItem?.slot, activeItem?.src, activeItem?.customSrc]);

  const activeIndex = activeItem
    ? items.findIndex((entry) => entry.slot === activeItem.slot)
    : -1;

  useEffect(() => {
    if (!activeItem) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move keyboard focus into the dialog
    requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (items.length <= 1 || activeIndex === -1) return;

      const isRtl = locale === 'ar';
      const nextStep = e.key === 'ArrowRight' ? (isRtl ? -1 : 1) : e.key === 'ArrowLeft' ? (isRtl ? 1 : -1) : 0;

      if (nextStep !== 0) {
        e.preventDefault();
        const nextIndex = (activeIndex + nextStep + items.length) % items.length;
        onSelect(items[nextIndex]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeItem, activeIndex, items, locale, onClose, onSelect]);

  if (!activeItem) return null;

  const useCustomDiagram = activeItem.diagramId === 'wessam-permissions';
  const useCustomImage = Boolean(activeItem.customSrc) && !imgError;
  const fileExists = useCustomImage || (hasProjectMediaFile(activeItem.src) && !imgError);
  const resolvedSrc = useCustomImage ? activeItem.customSrc! : activeItem.src;
  const isDarkSurface = activeItem.surfaceVariant === 'dark';
  const altText = bstring(activeItem.alt, locale);
  const captionText = bstring(activeItem.caption, locale);
  const decisionText = activeItem.decisionLabel
    ? bstring(activeItem.decisionLabel, locale)
    : null;

  const ArrowIcon = locale === 'ar' ? ArrowLeft : ArrowRight;
  const PrevIcon = locale === 'ar' ? ChevronRight : ChevronLeft;
  const NextIcon = locale === 'ar' ? ChevronLeft : ChevronRight;

  const goPrev = () => {
    if (items.length <= 1 || activeIndex === -1) return;
    onSelect(items[(activeIndex - 1 + items.length) % items.length]);
  };

  const goNext = () => {
    if (items.length <= 1 || activeIndex === -1) return;
    onSelect(items[(activeIndex + 1) % items.length]);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={altText}
      data-testid="media-lightbox"
      className="fixed inset-0 z-50 bg-[#0D0D0F]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[1080px] bg-white border border-[#0D0D0F] text-[#0D0D0F] flex flex-col max-h-[92vh] overflow-hidden">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3 border-b border-[#E4E4E7] bg-[#F7F7F7]">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-mono-label text-xs text-[#0D0D0F] font-medium uppercase">
              {activeItem.slot.replace('-', ' ')}
            </span>
            {activeIndex !== -1 && (
              <span className="font-mono-label text-xs text-[#52525B] tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
            )}
            <span className="hidden sm:inline font-mono-label text-[11px] text-[#52525B]">
              · {uiCopy.caseStudy.lightbox.escapeHint[locale]}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={uiCopy.caseStudy.lightbox.prevLabel[locale]}
                  className="inline-flex items-center justify-center w-11 h-11 border border-[#E4E4E7] bg-white hover:border-[#0D0D0F] text-[#0D0D0F] transition-colors cursor-pointer"
                >
                  <PrevIcon className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={uiCopy.caseStudy.lightbox.nextLabel[locale]}
                  className="inline-flex items-center justify-center w-11 h-11 border border-[#E4E4E7] bg-white hover:border-[#0D0D0F] text-[#0D0D0F] transition-colors cursor-pointer"
                >
                  <NextIcon className="w-4 h-4" aria-hidden="true" />
                </button>
              </>
            )}

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={uiCopy.caseStudy.lightbox.closeLabel[locale]}
              data-testid="lightbox-close-btn"
              className="inline-flex items-center justify-center w-11 h-11 bg-[#0D0D0F] text-white border border-[#0D0D0F] hover:bg-white hover:text-[#0D0D0F] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Decision annotation bar if present */}
        {decisionText && (
          <div className="flex items-center gap-2.5 bg-[#0D0D0F] text-white px-4 sm:px-6 py-2.5 text-sm font-medium border-b border-[#27272A]">
            <ArrowIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{decisionText}</span>
          </div>
        )}

        {/* Main Media Canvas */}
        <div
          className={`flex-1 overflow-auto flex items-center justify-center p-4 sm:p-6 ${
            isDarkSurface ? '' : 'bg-[#F7F7F7]'
          }`}
          style={
            isDarkSurface
              ? { backgroundColor: activeItem.surfaceBg ?? '#0B0B0D' }
              : activeItem.surfaceBg
                ? { backgroundColor: activeItem.surfaceBg }
                : undefined
          }
        >
          {useCustomDiagram ? (
            <div className="w-full max-w-[920px] rounded-xl border border-[#E4E4E7] bg-white overflow-hidden">
              <WessamPermissionsDiagram />
            </div>
          ) : fileExists ? (
            <img
              src={resolvedSrc}
              srcSet={useCustomImage ? undefined : buildResponsiveSrcSet(activeItem.src)}
              sizes="90vw"
              width={activeItem.width}
              height={activeItem.height}
              alt={altText}
              onError={() => setImgError(true)}
              className={`max-w-full max-h-[68vh] w-auto h-auto object-contain border ${
                activeItem.brightnessClass ? `${activeItem.brightnessClass} ` : ''
              }${
                isDarkSurface
                  ? `${activeItem.borderClass ? 'border-[#2E2C2A]' : 'border-[#27272A]'} ${decisionText ? '' : 'rounded-xl'}`
                  : `border-[#E4E4E7] bg-white${activeItem.rounded ? ' rounded-xl' : ''}`
              }`}
              style={
                isDarkSurface
                  ? { backgroundColor: activeItem.surfaceBg ?? '#0B0B0D' }
                  : activeItem.surfaceBg
                    ? { backgroundColor: activeItem.surfaceBg }
                    : undefined
              }
            />
          ) : (
            <div className="w-full max-w-[820px]">
              <ArchitecturalFrame
                variant="light"
                size="lg"
                aspectClass="aspect-[16/10]"
                schematic={activeItem.schematic ?? 'marketplace'}
                slotLabel={activeItem.slot.toUpperCase()}
                caption={uiCopy.caseStudy.lightbox.awaitingExport[locale]}
              />
            </div>
          )}
        </div>

        {/* Footer Caption */}
        <div className="px-4 sm:px-6 py-4 border-t border-[#E4E4E7] bg-white">
          <p className="text-sm text-[#0D0D0F] leading-relaxed max-w-[70ch]">
            {captionText}
          </p>
        </div>
      </div>
    </div>
  );
}
