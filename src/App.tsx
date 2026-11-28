import React, { useEffect, useState } from 'react';
import type { Locale } from './data/types';
import {
  AppRoute,
  buildPath,
  getProjectBySlug,
  parseRoute,
  portfolioData,
} from './utils/portfolio';
import { bstring, uiCopy } from './data/translations';
import { ScrollProgressBar } from './components/MotionPrimitives';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { GlanceStrip } from './components/GlanceStrip';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { MoreWorkSection } from './components/MoreWorkSection';
import { ApproachSection } from './components/ApproachSection';
import { AboutSection } from './components/AboutSection';
import { ContactFooter } from './components/ContactFooter';
import { CaseStudyView } from './components/CaseStudyView';

const LOCALE_STORAGE_KEY = 'dena-portfolio-locale';

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en';
  const pathname = window.location.pathname;
  if (pathname === '/ar' || pathname.startsWith('/ar/')) return 'ar';
  const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
  return stored === 'ar' ? 'ar' : 'en';
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseRoute(
      typeof window !== 'undefined' ? window.location.pathname : '/',
      getInitialLocale()
    )
  );
  const [activeSection, setActiveSection] = useState<string>('work');

  const locale = route.locale;

  // Sync HTML dir, lang, document.title, and localStorage
  useEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = locale === 'ar' ? 'rtl' : 'ltr';
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);

    if (route.view === 'case-study') {
      const proj = getProjectBySlug(route.slug);
      document.title = proj
        ? `${proj.title} · ${bstring(portfolioData.person.shortName, locale)}`
        : bstring(portfolioData.meta.siteTitle, locale);
    } else {
      document.title = bstring(portfolioData.meta.siteTitle, locale);
    }
  }, [locale, route]);

  // Listen to browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname, getInitialLocale()));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Track active section on Home scroll
  useEffect(() => {
    if (route.view !== 'home') return;
    const sectionIds = ['work', 'approach', 'about', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-25% 0px -60% 0px' }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [route.view]);

  const navigate = (nextRoute: AppRoute, hash?: string) => {
    const nextPath = buildPath(nextRoute);
    const fullUrl = hash ? `${nextPath}#${hash}` : nextPath;
    window.history.pushState(null, '', fullUrl);
    setRoute(nextRoute);

    if (hash) {
      requestAnimationFrame(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleToggleLocale = () => {
    const nextLocale: Locale = locale === 'en' ? 'ar' : 'en';
    const nextRoute: AppRoute =
      route.view === 'case-study'
        ? { view: 'case-study', slug: route.slug, locale: nextLocale }
        : { view: 'home', locale: nextLocale };
    const nextPath = buildPath(nextRoute);
    window.history.replaceState(null, '', nextPath + window.location.hash);
    setRoute(nextRoute);
  };

  const handleNavigateHome = (anchor?: string) => {
    navigate({ view: 'home', locale }, anchor);
  };

  const handleOpenCaseStudy = (slug: string) => {
    navigate({ view: 'case-study', slug, locale });
  };

  const currentProject =
    route.view === 'case-study'
      ? getProjectBySlug(route.slug) ?? portfolioData.projects[0]
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0D0D0F]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-50 focus:bg-[#0D0D0F] focus:text-white focus:px-4 focus:py-2 focus:text-xs"
      >
        {uiCopy.skipToContent[locale]}
      </a>

      <ScrollProgressBar />

      <Header
        locale={locale}
        activeSection={activeSection}
        isHome={route.view === 'home'}
        onToggleLocale={handleToggleLocale}
        onNavigateHome={handleNavigateHome}
      />

      <main id="main-content" className="flex-1">
        {route.view === 'case-study' && currentProject ? (
          <CaseStudyView
            project={currentProject}
            locale={locale}
            onBackHome={() => handleNavigateHome('work')}
            onOpenProject={handleOpenCaseStudy}
          />
        ) : (
          <>
            <HeroSection
              locale={locale}
              onJumpToWork={() => handleNavigateHome('work')}
            />
            <GlanceStrip locale={locale} />
            <SelectedWorkSection
              locale={locale}
              onOpenCaseStudy={handleOpenCaseStudy}
            />
            <MoreWorkSection
              locale={locale}
              onOpenCaseStudy={handleOpenCaseStudy}
            />
            <ApproachSection locale={locale} />
            <AboutSection locale={locale} />
          </>
        )}
      </main>

      <ContactFooter locale={locale} />
    </div>
  );
}
