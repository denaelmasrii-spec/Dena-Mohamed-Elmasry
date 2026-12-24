import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { Locale, ProjectItem } from '../data/types';
import { getNextProject, getPreviousProject } from '../utils/portfolio';
import {
  getFinalMediaGallery,
  getMediaSlot,
  getProjectMedia,
  type ProjectMediaItem,
} from '../data/media';
import {
  bstring,
  getCaseStudyContent,
  localizeField,
  projectClientAr,
  projectDurationAr,
  projectIndustryAr,
  projectRoleAr,
  projectStatusAr,
  uiCopy,
} from '../data/translations';
import { AnnotatedFigure } from './AnnotatedFigure';
import { MediaLightbox } from './MediaLightbox';
import {
  BuyzoApproachExtras,
  BuyzoContextExtras,
  BuyzoOutcomeExtras,
  BuyzoResearchExtras,
  BuyzoSolutionExtras,
} from './BuyzoRichSections';

interface CaseStudyViewProps {
  project: ProjectItem;
  locale: Locale;
  onBackHome: () => void;
  onOpenProject: (slug: string) => void;
}

type SectionKey = 'context' | 'research' | 'approach' | 'solution' | 'outcome' | 'reflection';

const SECTION_KEYS: SectionKey[] = [
  'context',
  'research',
  'approach',
  'solution',
  'outcome',
  'reflection',
];

export function CaseStudyView({
  project,
  locale,
  onBackHome,
  onOpenProject,
}: CaseStudyViewProps) {
  const [activeToc, setActiveToc] = useState<SectionKey>('context');
  const [lightboxItem, setLightboxItem] = useState<ProjectMediaItem | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const content = getCaseStudyContent(project);
  const isBuyzo = project.slug === 'buyzo';
  const prevProject = getPreviousProject(project.slug);
  const nextProject = getNextProject(project.slug);
  const allMedia = getProjectMedia(project.slug);
  const heroMedia = getMediaSlot(project.slug, 'hero');
  const beforeMedia = getMediaSlot(project.slug, 'before');
  const decision1Media = getMediaSlot(project.slug, 'decision-1');
  const decision2Media = getMediaSlot(project.slug, 'decision-2');
  const decision3Media = getMediaSlot(project.slug, 'decision-3');
  const flowMedia = getMediaSlot(project.slug, 'flow');
  const systemMedia = getMediaSlot(project.slug, 'system');
  const finalGallery = getFinalMediaGallery(project.slug);

  const BackArrow = locale === 'ar' ? ArrowRight : ArrowLeft;
  const ForwardArrow = locale === 'ar' ? ArrowLeft : ArrowRight;

  useEffect(() => {
    setLightboxItem(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [project.slug]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveToc(entry.target.id as SectionKey);
          }
        }
      },
      { rootMargin: '-20% 0px -65% 0px' }
    );

    for (const key of SECTION_KEYS) {
      const el = document.getElementById(key);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [project.slug]);

  const handleOpenLightbox = (item: ProjectMediaItem, triggerEl: HTMLButtonElement | null) => {
    lastTriggerRef.current = triggerEl;
    setLightboxItem(item);
  };

  const handleCloseLightbox = () => {
    setLightboxItem(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  const clientLabel = localizeField(project.client, projectClientAr, locale);
  const roleLabel = localizeField(project.role, projectRoleAr, locale);
  const industryLabel = content.industryOverride
    ? bstring(content.industryOverride, locale)
    : localizeField(project.industry, projectIndustryAr, locale);
  const statusLabel = localizeField(project.status, projectStatusAr, locale);
  const durationLabel = project.duration
    ? localizeField(project.duration, projectDurationAr, locale)
    : null;
  const timelineLabel = durationLabel ? `${project.year} · ${durationLabel}` : project.year;

  const approachDecisions = [decision2Media, decision3Media].filter(
    (m): m is ProjectMediaItem => Boolean(m)
  );

  return (
    <article className="bg-white dark:bg-[#0B0B0D] text-[#0D0D0F] dark:text-[#F4F4F5] transition-colors duration-300">
      {/* Header + Hero Image (eager load) */}
      <header className="border-b border-[#E4E4E7] dark:border-[#27272A] pt-10 lg:pt-14 pb-14 lg:pb-24">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-mono-label text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0D0D0F] dark:hover:text-[#F4F4F5] transition-colors mb-8 cursor-pointer min-h-[44px] py-2"
          >
            <BackArrow className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{uiCopy.caseStudy.backToWork[locale]}</span>
          </button>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono-label text-[#52525B] dark:text-[#A1A1AA] mb-4">
            <span className="text-[#0D0D0F] dark:text-[#F4F4F5] font-medium">{project.business}</span>
            <span aria-hidden="true">·</span>
            <span>{industryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{project.company}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 lg:gap-12 mb-10">
            <div className="flex-1 min-w-0 w-full max-w-none">
              <h1 className="font-editorial type-h1 tracking-tight font-medium text-[#0D0D0F] dark:text-[#F4F4F5] mb-4">
                {project.title}
              </h1>
              {content.subtitle && (
                <p className="font-editorial type-h3 text-[#0D0D0F]/85 dark:text-[#D4D4D8] mb-4 w-full max-w-none">
                  {bstring(content.subtitle, locale)}
                </p>
              )}
              <p className="text-[16px] leading-[1.6] text-zinc-600 dark:text-zinc-400 w-full max-w-none">
                {bstring(content.leadOverride ?? project.oneLiner, locale)}
              </p>
            </div>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="view-live-btn"
                className="inline-flex items-center gap-2 bg-[#0D0D0F] dark:bg-[#F4F4F5] text-white dark:text-[#0B0B0D] border-[1.5px] border-[#0D0D0F] dark:border-[#F4F4F5] hover:bg-white hover:text-[#0D0D0F] dark:hover:bg-transparent dark:hover:text-[#F4F4F5] px-6 py-3 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 self-start md:self-end min-h-[44px]"
              >
                <span>{uiCopy.caseStudy.viewLive[locale]}</span>
                <ArrowUpRight className="w-4 h-4 rtl:rotate-270" aria-hidden="true" />
              </a>
            )}
          </div>

          {heroMedia && (
            <AnnotatedFigure
              item={heroMedia}
              locale={locale}
              eager
              onOpenLightbox={handleOpenLightbox}
            />
          )}
        </div>
      </header>

      {/* 4-Column Metadata Strip (collapses to 2 columns on mobile) */}
      <section className="bg-[#F7F7F7] dark:bg-[#121215] border-b border-[#E4E4E7] dark:border-[#27272A] transition-colors duration-300">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
          <dl
            data-testid="case-study-metadata"
            className="grid grid-cols-2 lg:grid-cols-4"
          >
            {content.metaOverrides ? (
              <>
                <div className="py-6 pe-4 lg:pe-6 border-b border-e lg:border-b-0 border-[#E4E4E7] dark:border-[#27272A]">
                  <dt className="font-mono-label text-[11px] text-[#52525B] dark:text-[#71717A] mb-2">
                    {uiCopy.caseStudy.metaBusiness[locale]}
                  </dt>
                  <dd className="text-sm font-medium text-[#0D0D0F] dark:text-[#F4F4F5]">
                    {content.metaOverrides.business
                      ? bstring(content.metaOverrides.business, locale)
                      : project.business}
                  </dd>
                </div>
                <div className="py-6 ps-4 lg:px-6 border-b lg:border-b-0 lg:border-e border-[#E4E4E7] dark:border-[#27272A]">
                  <dt className="font-mono-label text-[11px] text-[#52525B] dark:text-[#71717A] mb-2">
                    {uiCopy.caseStudy.metaRole[locale]}
                  </dt>
                  <dd className="text-sm font-medium text-[#0D0D0F] dark:text-[#F4F4F5]">
                    {content.metaOverrides.role
                      ? bstring(content.metaOverrides.role, locale)
                      : roleLabel}
                  </dd>
                </div>
                <div className="py-6 pe-4 lg:px-6 border-e border-[#E4E4E7] dark:border-[#27272A]">
                  <dt className="font-mono-label text-[11px] text-[#52525B] dark:text-[#71717A] mb-2">
                    {uiCopy.caseStudy.metaPlatforms[locale]}
                  </dt>
                  <dd className="text-sm font-medium text-[#0D0D0F] dark:text-[#F4F4F5]">
                    {content.metaOverrides.platforms
                      ? bstring(content.metaOverrides.platforms, locale)
                      : industryLabel}
                  </dd>
                </div>
                <div className="py-6 ps-4 lg:ps-6">
                  <dt className="font-mono-label text-[11px] text-[#52525B] dark:text-[#71717A] mb-2">
                    {uiCopy.caseStudy.metaScope[locale]}
                  </dt>
                  <dd className="text-sm font-medium text-[#0D0D0F] dark:text-[#F4F4F5]">
                    {content.metaOverrides.scope
                      ? bstring(content.metaOverrides.scope, locale)
                      : timelineLabel}
                  </dd>
                </div>
              </>
            ) : (
              <>
                <div className="py-6 pe-4 lg:pe-6 border-b border-e lg:border-b-0 border-[#E4E4E7] dark:border-[#27272A]">
                  <dt className="font-mono-label text-[11px] text-[#52525B] dark:text-[#71717A] mb-2">
                    {uiCopy.caseStudy.metaClient[locale]}
                  </dt>
                  <dd className="text-sm font-medium text-[#0D0D0F] dark:text-[#F4F4F5]">{clientLabel}</dd>
                </div>
                <div className="py-6 ps-4 lg:px-6 border-b lg:border-b-0 lg:border-e border-[#E4E4E7] dark:border-[#27272A]">
                  <dt className="font-mono-label text-[11px] text-[#52525B] dark:text-[#71717A] mb-2">
                    {uiCopy.caseStudy.metaRole[locale]}
                  </dt>
                  <dd className="text-sm font-medium text-[#0D0D0F] dark:text-[#F4F4F5]">{roleLabel}</dd>
                </div>
                <div className="py-6 pe-4 lg:px-6 border-e border-[#E4E4E7] dark:border-[#27272A]">
                  <dt className="font-mono-label text-[11px] text-[#52525B] dark:text-[#71717A] mb-2">
                    {uiCopy.caseStudy.metaTimeline[locale]}
                  </dt>
                  <dd className="text-sm font-medium text-[#0D0D0F] dark:text-[#F4F4F5] tabular-nums">{timelineLabel}</dd>
                </div>
                <div className="py-6 ps-4 lg:ps-6">
                  <dt className="font-mono-label text-[11px] text-[#52525B] dark:text-[#71717A] mb-2">
                    {uiCopy.caseStudy.metaIndustry[locale]}
                  </dt>
                  <dd className="text-sm font-medium text-[#0D0D0F] dark:text-[#F4F4F5]">{industryLabel}</dd>
                </div>
              </>
            )}
          </dl>
        </div>
      </section>

      {/* 3 Callout Pillars + "The idea" Block */}
      <section className="border-b border-[#E4E4E7] dark:border-[#27272A] py-14 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-[#E4E4E7] dark:border-[#27272A] divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-[#E4E4E7] dark:divide-[#27272A]">
            {[
              {
                label: content.calloutLabels?.pattern
                  ? bstring(content.calloutLabels.pattern, locale)
                  : uiCopy.caseStudy.calloutPattern[locale],
                value: content.callouts.pattern,
              },
              {
                label: content.calloutLabels?.structure
                  ? bstring(content.calloutLabels.structure, locale)
                  : uiCopy.caseStudy.calloutStructure[locale],
                value: content.callouts.structure,
              },
              {
                label: content.calloutLabels?.system
                  ? bstring(content.calloutLabels.system, locale)
                  : uiCopy.caseStudy.calloutSystem[locale],
                value: content.callouts.system,
              },
            ].map((callout, idx) => (
              <div key={idx} className="py-6 md:px-6 first:ps-0 last:pe-0">
                <h2 className="font-mono-label text-xs text-[#52525B] dark:text-[#A1A1AA] mb-3">
                  {callout.label}
                </h2>
                <p className="text-sm text-[#0D0D0F] dark:text-[#D4D4D8] leading-relaxed w-full max-w-none">
                  {bstring(callout.value, locale)}
                </p>
              </div>
            ))}
          </div>

          <div className="w-full max-w-none border-s-2 border-[#0D0D0F] dark:border-[#F4F4F5] bg-[#F7F7F7] dark:bg-[#121215] p-6 sm:p-8 transition-colors duration-300">
            <h2 className="font-mono-label text-xs text-[#52525B] dark:text-[#A1A1AA] mb-3">
              {uiCopy.caseStudy.theIdeaTitle[locale]}
            </h2>
            <p className="font-editorial type-h3 text-[#0D0D0F] dark:text-[#F4F4F5] w-full max-w-none">
              {bstring(content.theIdea, locale)}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content with Sticky "On this page" Sidebar */}
      <section className="py-14 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Sticky Sidebar TOC */}
            <aside className="lg:col-span-3 lg:sticky lg:top-24 border-b lg:border-b-0 pb-6 lg:pb-0 border-[#E4E4E7] dark:border-[#27272A]">
              <h2 className="font-mono-label text-xs text-[#52525B] dark:text-[#A1A1AA] mb-4">
                {uiCopy.caseStudy.onThisPage[locale]}
              </h2>
              <nav
                aria-label={uiCopy.caseStudy.onThisPage[locale]}
                data-testid="case-study-toc"
                className="flex flex-row lg:flex-col flex-wrap gap-2 lg:gap-0 lg:border-s lg:border-[#E4E4E7] dark:lg:border-[#27272A]"
              >
                {SECTION_KEYS.map((key, idx) => {
                  const isActive = activeToc === key;
                  return (
                    <a
                      key={key}
                      href={`#${key}`}
                      aria-current={isActive ? 'location' : undefined}
                      className={`inline-flex items-center text-xs sm:text-sm min-h-[44px] py-2 px-3 lg:ps-4 lg:pe-2 border lg:border-0 lg:-ms-[1px] lg:border-s-2 transition-colors ${
                        isActive
                          ? 'text-[#0D0D0F] dark:text-[#F4F4F5] font-semibold border-[#0D0D0F] dark:border-[#F4F4F5] lg:border-[#0D0D0F] dark:lg:border-[#F4F4F5] bg-[#F7F7F7] dark:bg-[#121215] lg:bg-transparent dark:lg:bg-transparent'
                          : 'text-[#52525B] dark:text-[#A1A1AA] border-[#E4E4E7] dark:border-[#27272A] lg:border-transparent dark:lg:border-transparent hover:text-[#0D0D0F] dark:hover:text-[#F4F4F5]'
                      }`}
                    >
                      <span className="font-mono-label text-[11px] text-[#52525B] dark:text-[#71717A] me-2 tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{uiCopy.caseStudy.toc[key][locale]}</span>
                    </a>
                  );
                })}
              </nav>
            </aside>

            {/* Six Editorial Sections */}
            <div className="lg:col-span-9 space-y-16">
              {/* 01 Context */}
              <section id="context" className="scroll-mt-24 space-y-6">
                <h2 className="font-editorial type-h2 font-medium text-[#0D0D0F] dark:text-[#F4F4F5]">
                  {uiCopy.caseStudy.toc.context[locale]}
                </h2>
                <div className="space-y-4 text-base text-[#0D0D0F]/90 dark:text-[#D4D4D8] leading-[1.7] w-full max-w-none">
                  {content.sections.context
                    .map((p) => bstring(p, locale))
                    .filter((text) => text.trim().length > 0)
                    .map((text, i) => (
                      <p key={i}>{text}</p>
                    ))}
                </div>
                {isBuyzo && <BuyzoContextExtras locale={locale} />}
                {beforeMedia && (
                  <AnnotatedFigure
                    item={beforeMedia}
                    locale={locale}
                    onOpenLightbox={handleOpenLightbox}
                    className="pt-2"
                  />
                )}
              </section>

              {/* 02 Research and discovery */}
              <section id="research" className="scroll-mt-24 space-y-6 border-t border-[#E4E4E7] dark:border-[#27272A] pt-12">
                <h2 className="font-editorial type-h2 font-medium text-[#0D0D0F] dark:text-[#F4F4F5]">
                  {uiCopy.caseStudy.toc.research[locale]}
                </h2>
                <div className="space-y-4 text-base text-[#0D0D0F]/90 dark:text-[#D4D4D8] leading-[1.7] w-full max-w-none">
                  {content.sections.research
                    .map((p) => bstring(p, locale))
                    .filter((text) => text.trim().length > 0)
                    .map((text, i) => (
                      <p key={i}>{text}</p>
                    ))}
                </div>
                {isBuyzo && <BuyzoResearchExtras locale={locale} />}
                {decision1Media && (
                  <AnnotatedFigure
                    item={decision1Media}
                    locale={locale}
                    onOpenLightbox={handleOpenLightbox}
                    className="pt-2"
                  />
                )}
              </section>

              {/* 03 Approach */}
              <section id="approach" className="scroll-mt-24 space-y-6 border-t border-[#E4E4E7] dark:border-[#27272A] pt-12">
                <h2 className="font-editorial type-h2 font-medium text-[#0D0D0F] dark:text-[#F4F4F5]">
                  {uiCopy.caseStudy.toc.approach[locale]}
                </h2>
                <div className="space-y-4 text-base text-[#0D0D0F]/90 dark:text-[#D4D4D8] leading-[1.7] w-full max-w-none">
                  {content.sections.approach
                    .map((p) => bstring(p, locale))
                    .filter((text) => text.trim().length > 0)
                    .map((text, i) => (
                      <p key={i}>{text}</p>
                    ))}
                </div>

                {isBuyzo && <BuyzoApproachExtras locale={locale} />}

                {approachDecisions.length > 0 && (
                  <div
                    className={`grid grid-cols-1 ${
                      approachDecisions.length > 1
                        ? 'md:grid-cols-2 md:grid-rows-[auto_auto_auto]'
                        : ''
                    } gap-x-6 gap-y-6 md:gap-y-0 pt-2`}
                  >
                    {approachDecisions.map((decisionItem) => (
                      <AnnotatedFigure
                        key={decisionItem.slot}
                        item={decisionItem}
                        locale={locale}
                        alignSubgrid={approachDecisions.length > 1}
                        onOpenLightbox={handleOpenLightbox}
                      />
                    ))}
                  </div>
                )}

                {flowMedia && (
                  <AnnotatedFigure
                    item={flowMedia}
                    locale={locale}
                    onOpenLightbox={handleOpenLightbox}
                    className="pt-2"
                  />
                )}
              </section>

              {/* 04 Solution */}
              <section id="solution" className="scroll-mt-24 space-y-6 border-t border-[#E4E4E7] dark:border-[#27272A] pt-12">
                <h2 className="font-editorial type-h2 font-medium text-[#0D0D0F] dark:text-[#F4F4F5]">
                  {uiCopy.caseStudy.toc.solution[locale]}
                </h2>
                <div className="space-y-4 text-base text-[#0D0D0F]/90 dark:text-[#D4D4D8] leading-[1.7] w-full max-w-none">
                  {content.sections.solution
                    .map((p) => bstring(p, locale))
                    .filter((text) => text.trim().length > 0)
                    .map((text, i) => (
                      <p key={i}>{text}</p>
                    ))}
                </div>

                {systemMedia && (
                  <AnnotatedFigure
                    item={systemMedia}
                    locale={locale}
                    onOpenLightbox={handleOpenLightbox}
                    className="pt-2"
                  />
                )}

                {isBuyzo && <BuyzoSolutionExtras locale={locale} />}

                {finalGallery.length > 0 && (
                  <div
                    data-testid="final-screens-gallery"
                    className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2"
                  >
                    {finalGallery.map((screenItem) => (
                      <AnnotatedFigure
                        key={screenItem.slot}
                        item={screenItem}
                        locale={locale}
                        onOpenLightbox={handleOpenLightbox}
                      />
                    ))}
                  </div>
                )}
              </section>

              {/* 05 Outcome */}
              <section id="outcome" className="scroll-mt-24 space-y-6 border-t border-[#E4E4E7] dark:border-[#27272A] pt-12">
                <h2 className="font-editorial type-h2 font-medium text-[#0D0D0F] dark:text-[#F4F4F5]">
                  {uiCopy.caseStudy.toc.outcome[locale]}
                </h2>
                {(() => {
                  const outcomeParagraphs = content.sections.outcome
                    .map((p) => bstring(p, locale))
                    .filter((text) => text.trim().length > 0);
                  const customCallout = content.outcomeCallout;
                  const renderCustomCallout = () =>
                    customCallout ? (
                      <div
                        data-testid="outcome-custom-callout"
                        className="w-full max-w-none bg-[#F4F4F5] dark:bg-[#18181B] border-l-2 rtl:border-l-0 rtl:border-r-2 border-[#0D0D0F] dark:border-[#F4F4F5] p-6 transition-colors duration-300"
                      >
                        <p className="text-[14px] font-semibold text-[#0D0D0F] dark:text-[#F4F4F5] mb-1.5">
                          {bstring(customCallout.title, locale)}
                        </p>
                        <p className="text-[14px] leading-relaxed text-zinc-600 dark:text-zinc-400 mb-3">
                          {bstring(customCallout.body, locale)}
                        </p>
                        <p className="text-[12px] font-mono text-zinc-400 dark:text-zinc-500">
                          {bstring(customCallout.footer, locale)}
                        </p>
                      </div>
                    ) : null;

                  if (customCallout && customCallout.placement === 'afterFirst' && outcomeParagraphs.length > 0) {
                    const [firstParagraph, ...restParagraphs] = outcomeParagraphs;
                    return (
                      <>
                        <div className="space-y-4 text-base text-[#0D0D0F]/90 dark:text-[#D4D4D8] leading-[1.7] w-full max-w-none">
                          <p>{firstParagraph}</p>
                        </div>
                        {renderCustomCallout()}
                        {restParagraphs.length > 0 && (
                          <div className="space-y-4 text-base text-[#0D0D0F]/90 dark:text-[#D4D4D8] leading-[1.7] w-full max-w-none">
                            {restParagraphs.map((text, i) => (
                              <p key={i}>{text}</p>
                            ))}
                          </div>
                        )}
                      </>
                    );
                  }

                  return (
                    <>
                      <div className="space-y-4 text-base text-[#0D0D0F]/90 dark:text-[#D4D4D8] leading-[1.7] w-full max-w-none">
                        {outcomeParagraphs.map((text, i) => (
                          <p key={i}>{text}</p>
                        ))}
                      </div>
                      {customCallout && customCallout.placement !== 'afterExtras' && renderCustomCallout()}
                      {isBuyzo && <BuyzoOutcomeExtras locale={locale} />}
                      {customCallout && customCallout.placement === 'afterExtras' && renderCustomCallout()}
                    </>
                  );
                })()}

                {/* Honest outcome notice (zero invented metrics) */}
                {!content.hideOutcomeNotice && !content.outcomeCallout && (
                  <div
                    data-testid="outcome-honesty-notice"
                    className="w-full max-w-none border-s-2 border-[#0D0D0F] dark:border-[#F4F4F5] bg-[#F7F7F7] dark:bg-[#121215] p-6 transition-colors duration-300"
                  >
                    <p className="font-mono-label text-xs text-[#0D0D0F] dark:text-[#F4F4F5] font-medium mb-2">
                      {uiCopy.caseStudy.noMetricsBadge[locale]}
                    </p>
                    <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed w-full max-w-none">
                      {bstring(content.outcomeNotice, locale)}
                    </p>
                    <p className="text-xs font-mono-label text-[#52525B] dark:text-[#71717A] mt-3">
                      {uiCopy.caseStudy.metaStatus[locale]}: {statusLabel}
                    </p>
                  </div>
                )}
              </section>

              {/* 06 Reflection */}
              <section id="reflection" className="scroll-mt-24 space-y-6 border-t border-[#E4E4E7] dark:border-[#27272A] pt-12">
                <h2 className="font-editorial type-h2 font-medium text-[#0D0D0F] dark:text-[#F4F4F5]">
                  {uiCopy.caseStudy.toc.reflection[locale]}
                </h2>
                <div className="space-y-4 text-base text-[#0D0D0F]/90 dark:text-[#D4D4D8] leading-[1.7] w-full max-w-none">
                  {content.sections.reflection
                    .map((p) => bstring(p, locale))
                    .filter((text) => text.trim().length > 0)
                    .map((text, i) => (
                      <p key={i}>{text}</p>
                    ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>

      {/* Previous / Next Project Footer Strip */}
      <section className="border-t border-[#E4E4E7] dark:border-[#27272A] bg-[#F7F7F7] dark:bg-[#121215] py-14 lg:py-24 transition-colors duration-300">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="font-mono-label text-xs text-[#52525B] dark:text-[#A1A1AA] mb-2">
                {uiCopy.caseStudy.nextProject[locale]}
              </p>
              <h2 className="font-editorial type-h2 font-medium text-[#0D0D0F] dark:text-[#F4F4F5]">
                {nextProject.title}
              </h2>
              <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] mt-2 max-w-[70ch]">
                {bstring(nextProject.oneLiner, locale)}
              </p>
            </div>

            <a
              href={locale === 'ar' ? `/ar/work/${nextProject.slug}` : `/work/${nextProject.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onOpenProject(nextProject.slug);
              }}
              data-testid="next-project-link"
              className="group inline-flex items-center gap-2 bg-[#0D0D0F] dark:bg-[#F4F4F5] text-white dark:text-[#0B0B0D] border-[1.5px] border-[#0D0D0F] dark:border-[#F4F4F5] hover:bg-white hover:text-[#0D0D0F] dark:hover:bg-transparent dark:hover:text-[#F4F4F5] px-6 py-3 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 self-start sm:self-center min-h-[44px]"
            >
              <span>{uiCopy.cards.readCaseStudy[locale]}</span>
              <ForwardArrow
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="pt-6 border-t border-[#E4E4E7] dark:border-[#27272A] flex flex-wrap items-center justify-between gap-4">
            <a
              href={locale === 'ar' ? `/ar/work/${prevProject.slug}` : `/work/${prevProject.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onOpenProject(prevProject.slug);
              }}
              data-testid="prev-project-link"
              className="group inline-flex items-center gap-2 text-xs sm:text-sm font-mono-label text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0D0D0F] dark:hover:text-[#F4F4F5] transition-colors min-h-[44px]"
            >
              <BackArrow
                className="w-3.5 h-3.5 transition-transform duration-150 group-hover:-translate-x-1 rtl:group-hover:translate-x-1"
                aria-hidden="true"
              />
              <span>
                {uiCopy.caseStudy.prevProject[locale]}: {prevProject.title}
              </span>
            </a>
          </div>
        </div>
      </section>

      <MediaLightbox
        items={allMedia}
        activeItem={lightboxItem}
        locale={locale}
        onSelect={setLightboxItem}
        onClose={handleCloseLightbox}
      />
    </article>
  );
}
