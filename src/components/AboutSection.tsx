import React, { useState } from 'react';
import type { Locale } from '../data/types';
import { portfolioData } from '../utils/portfolio';
import {
  arabicBioParagraphs,
  arabicEducationIntro,
  arabicEducationStages,
  arabicExperienceTranslations,
  bstring,
  uiCopy,
} from '../data/translations';
import { EmployerLogoTile } from './EmployerLogoTile';
import { Reveal } from './MotionPrimitives';

interface AboutSectionProps {
  locale: Locale;
}

export function AboutSection({ locale }: AboutSectionProps) {
  const [portraitMissing, setPortraitMissing] = useState(false);
  const { about, experience, education, person } = portfolioData;
  const bioParagraphs = locale === 'ar' ? arabicBioParagraphs : about.bio.en;
  const educationIntro = locale === 'ar' ? arabicEducationIntro : education.intro.en;

  return (
    <section
      id="about"
      className="bg-white text-[#0D0D0F] py-14 lg:py-24 border-b border-[#E4E4E7]"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        {/* Asymmetric 2-Column Sticky Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-12 items-start">
          {/* Left Column (Right in AR RTL): Sticky About Label + Portrait Photo */}
          <aside
            data-testid="about-sticky-column"
            className="w-full max-w-[320px] lg:sticky lg:top-28 self-start"
          >
            <p
              data-testid="about-eyebrow"
              className="font-mono-label text-xs tracking-tight text-[#52525B] mb-4"
            >
              {uiCopy.sections.aboutEyebrow[locale]}
            </p>

            <figure className="w-full">
              {!portraitMissing ? (
                <img
                  data-testid="about-portrait-img"
                  src={person.photo}
                  alt={bstring(person.name, locale)}
                  onError={() => setPortraitMissing(true)}
                  className="w-full aspect-[3/4] object-cover object-top rounded-2xl border border-zinc-200 bg-[#F7F7F7]"
                />
              ) : (
                <div
                  data-testid="about-portrait-fallback"
                  role="img"
                  aria-label={uiCopy.cards.portraitCaption[locale]}
                  className="relative w-full aspect-[3/4] rounded-2xl border border-zinc-200 bg-[#F7F7F7] arch-grid overflow-hidden flex flex-col items-center justify-center p-6 text-[#52525B]"
                >
                  <svg viewBox="0 0 180 220" className="w-36 h-44" fill="none" aria-hidden="true">
                    <rect x="16" y="16" width="148" height="188" stroke="rgba(13,13,15,0.22)" strokeWidth="1" />
                    <circle cx="90" cy="82" r="28" stroke="rgba(13,13,15,0.4)" strokeWidth="1.2" fill="rgba(13,13,15,0.05)" />
                    <path d="M40 184 C40 144, 140 144, 140 184" stroke="rgba(13,13,15,0.4)" strokeWidth="1.2" fill="rgba(13,13,15,0.05)" />
                    <line x1="16" y1="16" x2="164" y2="204" stroke="rgba(13,13,15,0.22)" strokeWidth="0.6" strokeDasharray="3 4" />
                    <line x1="164" y1="16" x2="16" y2="204" stroke="rgba(13,13,15,0.22)" strokeWidth="0.6" strokeDasharray="3 4" />
                  </svg>
                  <span className="mt-3 text-[11px] font-mono-label text-[#52525B] text-center">
                    {bstring(person.name, locale)} · {person.photo}
                  </span>
                </div>
              )}
            </figure>
          </aside>

          {/* Scrolling Content Stream (Right in LTR, Left in AR RTL) */}
          <div
            data-testid="about-scroll-column"
            className="min-w-0 space-y-14 lg:space-y-16"
          >
            {/* 1. Editorial Lead Intro + Bio Paragraphs */}
            <div className="space-y-6">
              <h2
                data-testid="about-lead-intro"
                className="font-editorial text-lg md:text-xl font-medium leading-relaxed tracking-tight text-[#0D0D0F] max-w-[65ch] mb-6"
              >
                {bstring(about.leadIntro, locale)}
              </h2>

              <Reveal distance={16} className="space-y-8">
                <div className="space-y-4 text-base text-[#0D0D0F] leading-[1.7] max-w-[70ch]">
                  {bioParagraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>

              {/* 2. What I Do + Tools + Languages */}
              <div className="border-t border-[#E4E4E7] pt-8">
                <h3 className="font-mono-label text-xs text-[#52525B] mb-4">
                  {uiCopy.sections.whatIDoTitle[locale]}
                </h3>
                <ul className="space-y-4 text-sm text-[#0D0D0F] max-w-[70ch]">
                  {about.whatIDo.map((item, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <span className="font-mono-label text-xs text-[#52525B] mt-0.5 tabular-nums shrink-0">
                        0{i + 1}
                      </span>
                      <span className="leading-relaxed">{bstring(item, locale)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[#E4E4E7] pt-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-mono-label text-xs text-[#52525B] mb-4">
                    {uiCopy.sections.toolsTitle[locale]}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {about.tools.map((tool) => (
                      <span
                        key={tool}
                        className="border border-[#E4E4E7] bg-[#F7F7F7] px-3 py-1.5 text-xs font-mono-label text-[#0D0D0F]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-mono-label text-xs text-[#52525B] mb-4">
                    {uiCopy.sections.languagesTitle[locale]}
                  </h3>
                  <p className="text-sm text-[#0D0D0F] leading-relaxed max-w-[70ch]">
                    {bstring(about.languages, locale)}
                  </p>
                </div>
              </div>
              </Reveal>
            </div>

            {/* 3. Experience Timeline */}
            <div className="border-t border-[#E4E4E7] pt-14">
              <Reveal distance={16}>
                <h3 className="font-editorial type-h3 font-medium tracking-tight text-[#0D0D0F] mb-10">
                  {uiCopy.sections.experienceTitle[locale]}
                </h3>
              </Reveal>

              <div className="relative border-s border-[#E4E4E7] ms-4 sm:ms-6 space-y-10 ps-8">
                {experience.map((item, idx) => {
                  const localized =
                    locale === 'ar'
                      ? arabicExperienceTranslations[item.company] ?? {
                          role: item.role,
                          summary: item.summary,
                        }
                      : { role: item.role, summary: item.summary };

                  return (
                    <Reveal
                      key={idx}
                      distance={16}
                      delay={Math.min(idx * 0.04, 0.2)}
                      className="relative"
                    >
                      {/* Timeline dot centered on 1px vertical border */}
                      <span
                        aria-hidden="true"
                        className="absolute -start-[37px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#0D0D0F] ring-4 ring-white"
                      />

                      <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6">
                        <EmployerLogoTile company={item.company} logo={item.logo} />

                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                            <h4 className="text-base sm:text-lg font-semibold text-[#0D0D0F]">
                              {item.company}
                            </h4>
                            <span className="font-mono-label text-xs text-[#52525B] tabular-nums">
                              {item.period}
                            </span>
                          </div>
                          <p className="text-sm font-medium text-[#52525B] mb-2">
                            {localized.role}
                          </p>
                          <p className="text-sm text-[#0D0D0F]/85 leading-relaxed max-w-[70ch]">
                            {localized.summary}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>

            {/* 4. Education and Learning Timeline */}
            <div className="border-t border-[#E4E4E7] pt-14">
              <Reveal distance={16} className="mb-8">
                <h3 className="font-editorial type-h3 font-medium tracking-tight text-[#0D0D0F] mb-4">
                  {uiCopy.sections.educationTitle[locale]}
                </h3>
                <p className="text-sm font-semibold text-[#0D0D0F] mb-3 leading-relaxed max-w-[70ch]">
                  {bstring(education.degree, locale)}
                </p>
                <p className="text-sm text-[#52525B] leading-relaxed max-w-[70ch]">
                  {educationIntro}
                </p>
              </Reveal>

              <div className="divide-y divide-[#E4E4E7] border-t border-b border-[#E4E4E7]">
                {education.stages.map((stageObj, idx) => {
                  const arStage = arabicEducationStages[stageObj.stage];
                  const stageTitle =
                    locale === 'ar' && arStage ? arStage.stage : stageObj.stage;
                  const stageItems =
                    locale === 'ar' && arStage ? arStage.items : stageObj.items;

                  return (
                    <Reveal
                      key={idx}
                      distance={16}
                      delay={idx * 0.05}
                      className="py-6"
                    >
                      <h4 className="font-mono-label text-xs font-medium text-[#0D0D0F] mb-3">
                        {stageTitle}
                      </h4>
                      <ul className="space-y-2 text-sm text-[#52525B] max-w-[70ch]">
                        {stageItems.map((entry, i) => (
                          <li key={i} className="leading-relaxed">
                            {entry}
                          </li>
                        ))}
                      </ul>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
