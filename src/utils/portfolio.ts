import portfolioRaw from '../data/portfolio_content.json';
import type {
  FilterId,
  Locale,
  PortfolioContent,
  ProjectItem,
  RoleId,
  WidgetId,
} from '../data/types';

export const portfolioData = portfolioRaw as PortfolioContent;

export type AppRoute =
  | { view: 'home'; locale: Locale }
  | { view: 'contact'; locale: Locale }
  | { view: 'case-study'; slug: string; locale: Locale };

const FEATURED_ORDER = ['mini-market', '3keys', 'wessam'];

export function getFeaturedProjects(projects: ProjectItem[] = portfolioData.projects): ProjectItem[] {
  return projects
    .filter((p) => p.featured)
    .sort((a, b) => {
      const idxA = FEATURED_ORDER.indexOf(a.slug);
      const idxB = FEATURED_ORDER.indexOf(b.slug);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.order - b.order;
    });
}

export function filterProjects(
  projects: ProjectItem[],
  filter: FilterId
): ProjectItem[] {
  const sorted = [...projects].sort((a, b) => a.order - b.order);
  if (filter === 'all') {
    return sorted;
  }
  return sorted.filter((project) => project.category.includes(filter));
}

export function getFilterCounts(
  projects: ProjectItem[] = portfolioData.projects
): Record<FilterId, number> {
  return {
    all: projects.length,
    platforms: projects.filter((p) => p.category.includes('platforms')).length,
    mobile: projects.filter((p) => p.category.includes('mobile')).length,
    websites: projects.filter((p) => p.category.includes('websites')).length,
    research: projects.filter((p) => p.category.includes('research')).length,
  };
}

export function getVisibleWidgetsForRole(roleId: RoleId): WidgetId[] {
  const role = portfolioData.hero.diagram.roles.find((r) => r.id === roleId);
  return role ? role.sees : [];
}

export function getProjectBySlug(
  slug: string,
  projects: ProjectItem[] = portfolioData.projects
): ProjectItem | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getPreviousProject(
  currentSlug: string,
  projects: ProjectItem[] = portfolioData.projects
): ProjectItem {
  const sorted = [...projects].sort((a, b) => a.order - b.order);
  const idx = sorted.findIndex((p) => p.slug === currentSlug);
  if (idx === -1) return sorted[sorted.length - 1];
  return sorted[(idx - 1 + sorted.length) % sorted.length];
}

export function getNextProject(
  currentSlug: string,
  projects: ProjectItem[] = portfolioData.projects
): ProjectItem {
  const sorted = [...projects].sort((a, b) => a.order - b.order);
  const idx = sorted.findIndex((p) => p.slug === currentSlug);
  if (idx === -1) return sorted[0];
  return sorted[(idx + 1) % sorted.length];
}

export function parseRoute(pathname: string, fallbackLocale: Locale = 'en'): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const isArPrefix = clean === '/ar' || clean.startsWith('/ar/');
  const locale: Locale = isArPrefix ? 'ar' : fallbackLocale;
  const withoutLocale = isArPrefix ? clean.replace(/^\/ar/, '') || '/' : clean;

  if (withoutLocale === '/contact') {
    return { view: 'contact', locale };
  }

  const workMatch = withoutLocale.match(/^\/(?:work|projects)\/([^/]+)$/);
  if (workMatch) {
    return { view: 'case-study', slug: decodeURIComponent(workMatch[1]), locale };
  }

  return { view: 'home', locale };
}

export function buildPath(route: AppRoute): string {
  const prefix = route.locale === 'ar' ? '/ar' : '';
  if (route.view === 'contact') {
    return `${prefix}/contact`;
  }
  if (route.view === 'case-study') {
    return `${prefix}/work/${encodeURIComponent(route.slug)}`;
  }
  return prefix || '/';
}
