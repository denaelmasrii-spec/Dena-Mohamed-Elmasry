import React, { useState } from 'react';
import type { Locale } from '../data/types';
import { DESIGN_BRAIN_TREE, designBrainContent } from '../data/designBrain';
import { Reveal } from './MotionPrimitives';

interface DesignBrainSectionProps {
  locale: Locale;
}

export function DesignBrainSection({ locale }: DesignBrainSectionProps) {
  const paragraphs = designBrainContent.paragraphs[locale];
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);

  const activeId = hoveredId ?? pinnedId;

  const handleKeyDown = (event: React.KeyboardEvent, id: string) => {
    if (event.key === 'Escape') {
      setHoveredId(null);
      setPinnedId(null);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setPinnedId((prev) => (prev === id ? null : id));
    }
  };

  return (
    <section
      id="design-brain"
      aria-labelledby="design-brain-heading"
      className="scroll-mt-20 bg-white dark:bg-[#0B0B0D] text-[#0D0D0F] dark:text-[#F4F4F5] py-16 lg:py-24 border-b border-[#E4E4E7] dark:border-[#27272A] transition-colors duration-300"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column (Right in AR RTL): Editorial Copy */}
          <Reveal className="lg:col-span-7">
            <p className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 ltr:uppercase ltr:tracking-wider rtl:tracking-normal rtl:font-sans rtl:text-xs mb-3">
              {designBrainContent.eyebrow[locale]}
            </p>

            <h2
              id="design-brain-heading"
              className="font-newsreader text-[36px] md:text-[44px] leading-[1.1] font-semibold tracking-tight text-[#0D0D0F] dark:text-[#F4F4F5] mb-6"
              style={{ textWrap: 'balance' }}
            >
              {designBrainContent.title[locale]}
            </h2>

            <div className="space-y-4 max-w-[62ch] text-[15px] md:text-[16px] leading-[1.7] text-[#52525B] dark:text-[#A1A1AA]">
              {paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* 3 Minimalist Monochrome Pillar Tags */}
            <ul
              aria-label={locale === 'en' ? 'Design Brain pillars' : 'ركائز العقل التصميمي'}
              className="mt-8 flex flex-wrap items-center gap-2.5"
            >
              {designBrainContent.pillars.map((pillar) => (
                <li
                  key={pillar.en}
                  className="rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 px-3.5 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 whitespace-nowrap shrink-0 transition-colors duration-150"
                >
                  {pillar[locale]}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Right Column (Left in AR RTL): Interactive Monochrome Directory-Tree Card with Tooltips */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="bg-[#F4F4F5] dark:bg-[#18181B] p-6 rounded-3xl transition-colors duration-300">
              <div
                dir="ltr"
                data-testid="design-brain-tree-card"
                aria-label="Design Brain directory tree"
                onMouseLeave={() => setHoveredId(null)}
                className="relative bg-[#121215] text-white rounded-2xl p-8 border border-zinc-800 shadow-xl text-left"
              >
                <ul className="font-mono text-[14px] leading-relaxed space-y-1">
                  {DESIGN_BRAIN_TREE.map((entry) => {
                    const hasTooltip = Boolean(entry.tooltip);
                    const isActive = hasTooltip && activeId === entry.id;
                    const isPrimary = Boolean(entry.isPrimary);
                    const baseLabelColor = isPrimary
                      ? 'text-white font-medium'
                      : 'text-zinc-400';
                    const tooltipId = `design-brain-tooltip-${entry.id}`;

                    if (!hasTooltip) {
                      return (
                        <li
                          key={entry.id}
                          data-tree-node={entry.id}
                          className="flex items-center whitespace-pre px-2 -mx-2 py-0.5 text-zinc-200"
                        >
                          {entry.connector && (
                            <span
                              aria-hidden="true"
                              className="text-zinc-600 mr-[0.75ch] select-none shrink-0"
                            >
                              {entry.connector}
                            </span>
                          )}
                          <span className={baseLabelColor}>{entry.label}</span>
                        </li>
                      );
                    }

                    return (
                      <li
                        key={entry.id}
                        data-tree-node={entry.id}
                        data-active={isActive ? 'true' : 'false'}
                        className="relative"
                      >
                        {/* Interactive Row Button */}
                        <button
                          type="button"
                          aria-describedby={isActive ? tooltipId : undefined}
                          aria-expanded={pinnedId === entry.id}
                          onMouseEnter={() => setHoveredId(entry.id)}
                          onMouseLeave={() =>
                            setHoveredId((prev) => (prev === entry.id ? null : prev))
                          }
                          onFocus={() => setHoveredId(entry.id)}
                          onBlur={() => {
                            setHoveredId((prev) => (prev === entry.id ? null : prev));
                            setPinnedId((prev) => (prev === entry.id ? null : prev));
                          }}
                          onClick={() =>
                            setPinnedId((prev) => (prev === entry.id ? null : entry.id))
                          }
                          onKeyDown={(e) => handleKeyDown(e, entry.id)}
                          className={`group/row w-full flex items-center whitespace-pre rounded-md -mx-2 px-2 py-1 text-left cursor-pointer transition-all duration-150 ease-out focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-500 ${
                            isActive ? 'translate-x-1' : 'hover:translate-x-1'
                          }`}
                        >
                          {entry.indent === 2 && (
                            <span
                              aria-hidden="true"
                              className="inline-block w-[3ch] shrink-0"
                            />
                          )}
                          {entry.connector && (
                            <span
                              aria-hidden="true"
                              className={`mr-[0.75ch] select-none shrink-0 transition-colors duration-150 ${
                                isActive
                                  ? 'text-zinc-400'
                                  : 'text-zinc-600 group-hover/row:text-zinc-400'
                              }`}
                            >
                              {entry.connector}
                            </span>
                          )}
                          <span
                            className={`transition-colors duration-150 ${
                              isActive
                                ? 'text-white font-medium'
                                : `${baseLabelColor} group-hover/row:text-white`
                            }`}
                          >
                            {entry.label}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`ml-auto pl-2 text-[9px] leading-none text-white transition-all duration-150 ${
                              isActive
                                ? 'opacity-100 scale-100'
                                : 'opacity-0 scale-75'
                            }`}
                          >
                            ●
                          </span>
                        </button>

                        {/* Compact Monochrome Tooltip Pill */}
                        <div
                          id={tooltipId}
                          role="tooltip"
                          dir={locale === 'ar' ? 'rtl' : 'ltr'}
                          className={`pointer-events-none absolute left-0 right-0 sm:right-auto bottom-full mb-2 z-30 w-full sm:w-[290px] transition-all duration-150 ease-out ${
                            isActive
                              ? 'opacity-100 translate-y-0 visible'
                              : 'opacity-0 translate-y-1 invisible'
                          }`}
                        >
                          <div className="relative bg-white text-[#0D0D0F] text-[12px] font-sans leading-snug px-3 py-2 rounded-lg shadow-lg border border-zinc-200 ltr:text-left rtl:text-right">
                            {entry.tooltip?.[locale]}
                            <span
                              aria-hidden="true"
                              className="absolute -bottom-[5px] left-6 w-2.5 h-2.5 rotate-45 bg-white border-r border-b border-zinc-200"
                            />
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                {/* Subtle Inspection Hint */}
                <p
                  dir={locale === 'ar' ? 'rtl' : 'ltr'}
                  className="mt-6 pt-4 border-t border-zinc-800/80 text-[11px] font-mono ltr:tracking-tight rtl:font-sans rtl:tracking-normal text-zinc-500 ltr:text-left rtl:text-right"
                >
                  {designBrainContent.inspectHint[locale]}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
