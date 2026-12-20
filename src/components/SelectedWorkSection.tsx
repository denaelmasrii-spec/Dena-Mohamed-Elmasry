import React, { useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Locale, ProjectItem } from '../data/types';
import { getFeaturedProjects } from '../utils/portfolio';
import {
  bstring,
  localizeField,
  projectDurationAr,
  projectIndustryAr,
  projectStatusAr,
  uiCopy,
} from '../data/translations';
import { ProjectCoverMedia } from './ProjectCoverMedia';
import { ProjectCursorCard } from './ProjectCursorCard';
import { Reveal } from './MotionPrimitives';
import { SelectedWorkConnector } from './SelectedWorkConnector';

interface SelectedWorkSectionProps {
  locale: Locale;
  onOpenCaseStudy: (slug: string) => void;
}

function getSchematicForProject(slug: string): 'marketplace' | 'matrix' | 'mobile-split' {
  if (slug === 'wessam') return 'matrix';
  if (slug === 'mini-market') return 'mobile-split';
  return 'marketplace';
}

export function SelectedWorkSection({
  locale,
  onOpenCaseStudy,
}: SelectedWorkSectionProps) {
  const featured = getFeaturedProjects();
  const ArrowIcon = locale === 'ar' ? ArrowLeft : ArrowRight;
  const stackRef = useRef<HTMLDivElement | null>(null);
  const slotRefs = useRef<Array<HTMLDivElement | null>>([]);

  return (
    <section
      id="work"
      className="dark-section bg-[#0D0D0F] dark:bg-[#0B0B0D] text-white dark:text-[#F4F4F5] py-14 lg:py-24 border-b border-[#27272A] transition-colors duration-300"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        <Reveal className="mb-12 lg:mb-16 max-w-[70ch]">
          <p className="font-mono-label text-xs tracking-tight text-[#A1A1AA] mb-4">
            {uiCopy.sections.selectedWorkEyebrow[locale]}
          </p>
          <h2
            className="font-editorial type-h2 tracking-tight font-medium text-white"
            style={{ textWrap: 'balance' }}
          >
            {uiCopy.sections.selectedWorkTitle[locale]}
          </h2>
        </Reveal>

        <div ref={stackRef} className="relative space-y-8 lg:space-y-12">
          <SelectedWorkConnector
            stackRef={stackRef}
            slotRefs={slotRefs}
            cardCount={featured.length}
            locale={locale}
          />
          {featured.map((project: ProjectItem, index: number) => {
            const industryLabel = localizeField(project.industry, projectIndustryAr, locale);
            const statusLabel = localizeField(project.status, projectStatusAr, locale);

            return (
              <div
                key={project.slug}
                ref={(el) => {
                  slotRefs.current[index] = el;
                }}
                className="relative z-10"
              >
              <Reveal delay={index * 0.08}>
                <ProjectCursorCard
                  locale={locale}
                  surface="dark"
                  className="group border border-[#27272A] bg-[#141417] dark:bg-[#121215] hover:border-white dark:hover:border-[#F4F4F5] hover:ring-1 hover:ring-white/60 transition-all duration-200 hover:-translate-y-1"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    {/* Media Slot */}
                    <div className="lg:col-span-6 p-6 border-b lg:border-b-0 lg:border-e border-[#27272A] flex items-center">
                      <a
                        href={locale === 'ar' ? `/ar/work/${project.slug}` : `/work/${project.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenCaseStudy(project.slug);
                        }}
                        aria-label={`${project.title} — ${uiCopy.cards.readCaseStudy[locale]}`}
                        className="project-thumb-cursor-zone block w-full"
                      >
                        <ProjectCoverMedia
                          project={project}
                          locale={locale}
                          variant="dark"
                          size="lg"
                          fallbackAspectClass="aspect-[16/10]"
                          schematic={getSchematicForProject(project.slug)}
                          slotLabel={`0${index + 1} · ${project.year}`}
                          caption={`${project.title} — ${industryLabel}`}
                          className="w-full"
                        />
                      </a>
                    </div>

                    {/* Content */}
                    <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8">
                      <div>
                        <h3 className="font-newsreader font-medium tracking-[-0.015em] text-white text-[32px] md:text-[36px] leading-[1.1] mb-2.5">
                          <a
                            href={locale === 'ar' ? `/ar/work/${project.slug}` : `/work/${project.slug}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onOpenCaseStudy(project.slug);
                            }}
                            className="hover:underline underline-offset-4 decoration-zinc-600 hover:decoration-white transition-colors"
                          >
                            {project.title}
                          </a>
                        </h3>

                        {/* Metadata eyebrow directly beneath editorial serif title */}
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] uppercase tracking-wider font-mono text-zinc-400 mb-4">
                          <span>{project.business}</span>
                          <span aria-hidden="true">·</span>
                          <span>{industryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.company}</span>
                        </div>

                        <p className="font-sans text-[14px] text-zinc-300 leading-relaxed max-w-[70ch] mb-6">
                          {bstring(project.oneLiner, locale)}
                        </p>

                        <p className="text-xs font-mono-label text-[#A1A1AA]">
                          {uiCopy.caseStudy.metaStatus[locale]}: <span className="text-zinc-200">{statusLabel}</span>
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#27272A] flex items-center justify-between gap-4">
                        <a
                          href={locale === 'ar' ? `/ar/work/${project.slug}` : `/work/${project.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onOpenCaseStudy(project.slug);
                          }}
                          className="inline-flex items-center gap-2.5 text-sm font-medium text-white hover:text-zinc-300 transition-colors min-h-[44px]"
                        >
                          <span className="underline underline-offset-4 decoration-zinc-600 group-hover:decoration-white transition-colors">
                            {uiCopy.cards.readCaseStudy[locale]}
                          </span>
                          <ArrowIcon
                            className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                            aria-hidden="true"
                          />
                        </a>

                        {project.duration && (
                          <span className="text-xs font-mono-label text-[#A1A1AA]">
                            {localizeField(project.duration, projectDurationAr, locale)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </ProjectCursorCard>
              </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
