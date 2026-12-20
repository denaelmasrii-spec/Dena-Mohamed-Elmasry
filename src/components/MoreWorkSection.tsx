import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { FilterId, Locale, ProjectItem } from '../data/types';
import { filterProjects, getFilterCounts, portfolioData } from '../utils/portfolio';
import {
  computeArchiveProgressCount,
  computeFilterScrollTargetY,
  computeSectionScrollProgress,
  formatArchiveProgressLabel,
} from '../utils/moreWorkProgress';
import {
  bstring,
  localizeField,
  projectIndustryAr,
  uiCopy,
} from '../data/translations';
import { ProjectCoverMedia } from './ProjectCoverMedia';
import { ProjectCursorCard } from './ProjectCursorCard';
import { usePrefersReducedMotion } from './MotionPrimitives';
import { MoreWorkConnector } from './MoreWorkConnector';

interface MoreWorkSectionProps {
  locale: Locale;
  onOpenCaseStudy: (slug: string) => void;
}

function getCardSchematic(project: ProjectItem): 'marketplace' | 'matrix' | 'mobile-split' | 'mobile' | 'website' {
  if (project.category.includes('platforms') && project.category.includes('mobile')) {
    return 'mobile-split';
  }
  if (project.category.includes('platforms')) return 'matrix';
  if (project.category.includes('mobile')) return 'mobile';
  return 'website';
}

function getGridColumnCount(viewportWidth: number): number {
  if (viewportWidth >= 1024) return 3;
  if (viewportWidth >= 768) return 2;
  return 1;
}

interface ProgressiveCardProps {
  index: number;
  prefersReduced: boolean;
  children: React.ReactNode;
}

function ProgressiveCard({ index, prefersReduced, children }: ProgressiveCardProps) {
  const isInitialRow = index < 3;
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<boolean>(prefersReduced || isInitialRow);

  useEffect(() => {
    if (prefersReduced || isInitialRow) {
      setVisible(true);
      return;
    }

    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    // If the user jumped past this card already, reveal immediately
    const rect = el.getBoundingClientRect();
    if (rect.top < 0) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReduced, isInitialRow]);

  if (prefersReduced || isInitialRow) {
    return (
      <div
        data-testid={`more-work-card-${index}`}
        data-revealed="true"
        className="h-full"
      >
        {children}
      </div>
    );
  }

  return (
    <div
      ref={cardRef}
      data-testid={`more-work-card-${index}`}
      data-revealed={visible ? 'true' : 'false'}
      className="h-full"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? 'translate3d(0, 0, 0) scale(1)'
          : 'translate3d(0, 28px, 0) scale(0.98)',
        transitionProperty: 'opacity, transform',
        transitionDuration: '550ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        transitionDelay: `${(index % 3) * 70}ms`,
      }}
    >
      {children}
    </div>
  );
}

export function MoreWorkSection({ locale, onOpenCaseStudy }: MoreWorkSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');
  const [progress, setProgress] = useState(0);
  const [columns, setColumns] = useState<number>(() =>
    typeof window === 'undefined' ? 3 : getGridColumnCount(window.innerWidth)
  );
  const prefersReduced = usePrefersReducedMotion();

  const sectionRef = useRef<HTMLElement | null>(null);
  const stickyHeaderRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const filteredProjects = filterProjects(portfolioData.projects, activeFilter);
  const filterCounts = getFilterCounts(portfolioData.projects);
  const ArrowIcon = locale === 'ar' ? ArrowLeft : ArrowRight;

  const updateScrollProgress = useCallback(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl || typeof window === 'undefined') return;

    const rect = sectionEl.getBoundingClientRect();
    const sectionTop = rect.top + window.scrollY;
    const nextProgress = computeSectionScrollProgress({
      scrollY: window.scrollY,
      sectionTop,
      sectionHeight: rect.height,
      viewportHeight: window.innerHeight,
      navbarHeight: 64,
    });

    setProgress(nextProgress);
    setColumns(getGridColumnCount(window.innerWidth));
  }, []);

  useEffect(() => {
    let rafId = 0;

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateScrollProgress();
      });
    };

    updateScrollProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [updateScrollProgress, activeFilter, filteredProjects.length]);

  const handleFilterChange = (filterId: FilterId) => {
    setActiveFilter(filterId);

    if (typeof window === 'undefined') return;
    window.requestAnimationFrame(() => {
      const targetEl = gridRef.current ?? sectionRef.current;
      if (!targetEl) return;

      const gridTopInDoc = targetEl.getBoundingClientRect().top + window.scrollY;
      const stickyHeight = stickyHeaderRef.current?.getBoundingClientRect().height ?? 0;
      const targetY = computeFilterScrollTargetY(gridTopInDoc, 64, stickyHeight, 24);

      window.scrollTo({
        top: targetY,
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
    });
  };

  const currentArchiveCount = computeArchiveProgressCount(
    progress,
    filteredProjects.length,
    columns
  );
  const progressLabel = formatArchiveProgressLabel(
    currentArchiveCount,
    filteredProjects.length
  );

  return (
    <section
      ref={sectionRef}
      id="more-work"
      className="bg-white dark:bg-[#0B0B0D] text-[#0D0D0F] dark:text-[#F4F4F5] pt-8 lg:pt-16 pb-14 lg:pb-24 border-b border-[#E4E4E7] dark:border-[#27272A] transition-colors duration-300"
    >
      {/* Sticky Section Header, Filter Bar & Hairline Section Scroll Progress Bar */}
      <div
        ref={stickyHeaderRef}
        data-testid="more-work-sticky-header"
        className="sticky top-[64px] z-20 bg-white/[0.97] dark:bg-[#0B0B0D]/[0.95] backdrop-blur-md pt-3.5 sm:pt-6 transition-colors duration-300"
      >
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 pb-3 sm:pb-4">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3.5 lg:gap-8">
            <div>
              <div className="flex items-center gap-2.5 mb-1.5 sm:mb-2.5">
                <p className="font-mono-label text-xs tracking-tight text-[#52525B] dark:text-[#A1A1AA]">
                  {uiCopy.sections.moreWorkEyebrow[locale]}
                </p>
                <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700 select-none">
                  ·
                </span>
                <span
                  dir="ltr"
                  data-testid="more-work-progress-counter"
                  className="font-mono-label text-[11px] tabular-nums text-[#52525B] dark:text-[#A1A1AA]"
                >
                  {progressLabel}
                </span>
              </div>
              <h2 className="font-editorial type-h2 font-medium tracking-tight text-[#0D0D0F] dark:text-[#F4F4F5]">
                {uiCopy.sections.moreWorkTitle[locale]}
              </h2>
            </div>

            {/* Interactive Filter Pills with counts & 44px touch targets */}
            <div
              role="group"
              aria-label={locale === 'en' ? 'Filter projects by category' : 'تصفية المشاريع حسب التصنيف'}
              className="flex flex-wrap items-center gap-2"
            >
              {portfolioData.filters.map((filter) => {
                const isActive = activeFilter === filter.id;
                const count = filterCounts[filter.id];
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleFilterChange(filter.id)}
                    className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 text-xs font-medium border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] ${
                      isActive
                        ? 'bg-[#0D0D0F] dark:bg-[#F4F4F5] text-white dark:text-[#0B0B0D] border-[#0D0D0F] dark:border-[#F4F4F5]'
                        : 'bg-[#F7F7F7] dark:bg-[#121215] text-[#52525B] dark:text-[#A1A1AA] border-[#E4E4E7] dark:border-[#27272A] hover:border-[#0D0D0F] dark:hover:border-[#F4F4F5] hover:text-[#0D0D0F] dark:hover:text-[#F4F4F5]'
                    }`}
                  >
                    <span>{filter[locale]}</span>
                    <span
                      className={`font-mono-label text-[11px] tabular-nums ${
                        isActive ? 'text-zinc-300 dark:text-zinc-600' : 'text-[#52525B] dark:text-[#71717A]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Hairline Section Scroll Progress Bar */}
        <div
          aria-hidden="true"
          data-testid="more-work-progress-track"
          className="h-[2px] w-full bg-zinc-200 dark:bg-[#27272A] overflow-hidden"
        >
          <div
            data-testid="more-work-progress-fill"
            data-progress={progress.toFixed(3)}
            className={`h-full w-full bg-[#0D0D0F] dark:bg-[#F4F4F5] ltr:origin-left rtl:origin-right ${
              prefersReduced ? '' : 'transition-transform duration-100 ease-out'
            }`}
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 pt-8 lg:pt-10">
        {filteredProjects.length === 0 ? (
          <div className="border border-[#E4E4E7] dark:border-[#27272A] bg-[#F7F7F7] dark:bg-[#121215] p-12 text-center">
            <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] mb-4">{uiCopy.cards.noResults[locale]}</p>
            <button
              type="button"
              onClick={() => handleFilterChange('all')}
              className="px-4 py-2 text-xs font-medium bg-[#0D0D0F] dark:bg-[#F4F4F5] text-white dark:text-[#0B0B0D] border border-[#0D0D0F] dark:border-[#F4F4F5] cursor-pointer min-h-[44px]"
            >
              {uiCopy.cards.resetFilter[locale]}
            </button>
          </div>
        ) : (
          <div className="relative">
            <MoreWorkConnector
              gridRef={gridRef}
              itemCount={filteredProjects.length}
              filterKey={activeFilter}
              locale={locale}
            />
            <div
              ref={gridRef}
              data-testid="projects-grid"
              data-filter={activeFilter}
              className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
            {filteredProjects.map((project, index) => {
              const industryLabel = localizeField(project.industry, projectIndustryAr, locale);
              return (
                <ProgressiveCard
                  key={`${activeFilter}-${project.slug}`}
                  index={index}
                  prefersReduced={prefersReduced}
                >
                  <ProjectCursorCard
                    locale={locale}
                    surface="light"
                    className="group h-full border border-[#E4E4E7] dark:border-[#27272A] hover:border-[#0D0D0F] dark:hover:border-[#F4F4F5] hover:ring-1 hover:ring-[#0D0D0F] dark:hover:ring-[#F4F4F5] bg-white dark:bg-[#121215] flex flex-col justify-between transition-all duration-200 hover:-translate-y-1"
                  >
                    <div className="p-6 flex-1 flex flex-col">
                      {/* 1. Image area first (scales 1.03 on card hover) */}
                      <a
                        href={locale === 'ar' ? `/ar/work/${project.slug}` : `/work/${project.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenCaseStudy(project.slug);
                        }}
                        aria-label={`${project.title} — ${uiCopy.cards.readCaseStudy[locale]}`}
                        className="project-thumb-cursor-zone block mb-6"
                      >
                        <ProjectCoverMedia
                          project={project}
                          locale={locale}
                          variant="light"
                          fallbackAspectClass="aspect-[16/9]"
                          schematic={getCardSchematic(project)}
                          slotLabel={String(project.order).padStart(2, '0')}
                          caption={industryLabel}
                        />
                      </a>

                      {/* 2. Newsreader editorial serif title */}
                      <h3 className="font-newsreader font-medium tracking-[-0.015em] text-[#0D0D0F] dark:text-[#F4F4F5] text-[24px] md:text-[26px] leading-[1.15] mb-1.5">
                        <a
                          href={locale === 'ar' ? `/ar/work/${project.slug}` : `/work/${project.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onOpenCaseStudy(project.slug);
                          }}
                          className="hover:underline underline-offset-4"
                        >
                          {project.title}
                        </a>
                      </h3>

                      {/* 3. Category & year eyebrow directly beneath serif title */}
                      <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-wider text-zinc-400 dark:text-[#71717A] font-mono mb-3">
                        <span>{project.business}</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>

                      {/* 4. One-liner description */}
                      <p className="font-sans text-[14px] text-zinc-600 dark:text-[#A1A1AA] leading-relaxed max-w-[70ch] flex-1">
                        {bstring(project.oneLiner, locale)}
                      </p>
                    </div>

                    {/* Card Footer CTA */}
                    <div className="px-6 py-3 border-t border-[#E4E4E7] dark:border-[#27272A] bg-[#F7F7F7]/60 dark:bg-[#18181B]/60 flex items-center justify-between gap-4">
                      <a
                        href={locale === 'ar' ? `/ar/work/${project.slug}` : `/work/${project.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenCaseStudy(project.slug);
                        }}
                        className="inline-flex items-center gap-2 text-xs font-medium text-[#0D0D0F] dark:text-[#F4F4F5] min-h-[44px]"
                      >
                        <span>{uiCopy.cards.readCaseStudy[locale]}</span>
                        <ArrowIcon
                          className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                          aria-hidden="true"
                        />
                      </a>
                      {project.liveUrl && (
                        <span className="text-[11px] font-mono-label text-[#0D0D0F] dark:text-[#F4F4F5]">
                          {uiCopy.cards.liveBadge[locale]}
                        </span>
                      )}
                    </div>
                  </ProjectCursorCard>
                </ProgressiveCard>
              );
            })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
