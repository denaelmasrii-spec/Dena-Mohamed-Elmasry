import React, { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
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
import { DesignBrainSection } from './components/DesignBrainSection';
import { ApproachSection } from './components/ApproachSection';
import { AboutSection } from './components/AboutSection';
import { ContactFooter } from './components/ContactFooter';
import { ContactPage } from './components/ContactPage';
import { CaseStudyView } from './components/CaseStudyView';

const LOCALE_STORAGE_KEY = 'dena-portfolio-locale';
const THEME_STORAGE_KEY = 'dena-portfolio-theme';

export type Theme = 'light' | 'dark';

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en';
  const pathname = window.location.pathname;
  if (pathname === '/ar' || pathname.startsWith('/ar/')) return 'ar';
  const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
  return stored === 'ar' ? 'ar' : 'en';
}

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  return stored === 'dark' ? 'dark' : 'light';
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseRoute(
      typeof window !== 'undefined' ? window.location.pathname : '/',
      getInitialLocale()
    )
  );
  const [activeSection, setActiveSection] = useState<string>('work');
  const [theme, setTheme] = useState<Theme>(() => getInitialTheme());

  const locale = route.locale;

  // Sync html.dark class and localStorage
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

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
    } else if (route.view === 'contact') {
      document.title =
        locale === 'ar'
          ? `تواصل · ${bstring(portfolioData.person.shortName, locale)}`
          : `Contact · ${bstring(portfolioData.person.shortName, locale)}`;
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
    const leavingSubpage = route.view !== 'home' && nextRoute.view === 'home';
    const nextPath = buildPath(nextRoute);
    const fullUrl = hash ? `${nextPath}#${hash}` : nextPath;
    window.history.pushState(null, '', fullUrl);
    setRoute(nextRoute);

    if (hash) {
      const scrollToTarget = () => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      };
      if (leavingSubpage) {
        window.setTimeout(scrollToTarget, 480);
      } else {
        requestAnimationFrame(scrollToTarget);
      }
    } else {
      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  const handleToggleLocale = () => {
    const nextLocale: Locale = locale === 'en' ? 'ar' : 'en';
    const nextRoute: AppRoute =
      route.view === 'case-study'
        ? { view: 'case-study', slug: route.slug, locale: nextLocale }
        : route.view === 'contact'
          ? { view: 'contact', locale: nextLocale }
          : { view: 'home', locale: nextLocale };
    const nextPath = buildPath(nextRoute);
    window.history.replaceState(null, '', nextPath + window.location.hash);
    setRoute(nextRoute);
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleNavigateHome = (anchor?: string) => {
    navigate({ view: 'home', locale }, anchor);
  };

  const handleNavigateContact = () => {
    navigate({ view: 'contact', locale });
  };

  const handleOpenCaseStudy = (slug: string) => {
    navigate({ view: 'case-study', slug, locale });
  };

  const currentProject =
    route.view === 'case-study'
      ? getProjectBySlug(route.slug) ?? portfolioData.projects[0]
      : null;

  const routeKey =
    route.view === 'case-study' ? `case-study:${route.slug}` : route.view;
  const slideOffset = locale === 'ar' ? -40 : 40;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#0D0D0F] dark:bg-[#0B0B0D] dark:text-[#F4F4F5] transition-colors duration-300">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-50 focus:bg-[#0D0D0F] focus:text-white dark:focus:bg-[#F4F4F5] dark:focus:text-[#0B0B0D] focus:px-4 focus:py-2 focus:text-xs"
      >
        {uiCopy.skipToContent[locale]}
      </a>

      <ScrollProgressBar />

      <Header
        locale={locale}
        theme={theme}
        activeSection={activeSection}
        isHome={route.view === 'home'}
        isContact={route.view === 'contact'}
        onToggleLocale={handleToggleLocale}
        onToggleTheme={handleToggleTheme}
        onNavigateHome={handleNavigateHome}
        onNavigateContact={handleNavigateContact}
      />

      <main id="main-content" className="flex-1 overflow-x-clip">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={routeKey}
            initial={{ opacity: 0, x: slideOffset }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -slideOffset }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            data-testid={`route-transition-${route.view}`}
          >
            {route.view === 'contact' ? (
              <ContactPage locale={locale} onBackHome={() => handleNavigateHome()} />
            ) : route.view === 'case-study' && currentProject ? (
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
                  theme={theme}
                  onJumpToWork={() => handleNavigateHome('work')}
                  onNavigateContact={handleNavigateContact}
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
                <DesignBrainSection locale={locale} />
                <ApproachSection locale={locale} />
                <AboutSection locale={locale} />
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <ContactFooter locale={locale} onNavigateContact={handleNavigateContact} />
      </div>
    </MotionConfig>
  );
}
