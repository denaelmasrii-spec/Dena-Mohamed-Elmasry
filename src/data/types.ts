export type Locale = 'en' | 'ar';

export interface BilingualString {
  en: string;
  ar: string;
}

export interface BilingualStringList {
  en: string[];
  ar: string[];
}

export type RoleId = 'admin' | 'owner' | 'head';
export type WidgetId = 'orders' | 'users' | 'reports' | 'billing' | 'settings';
export type FilterId = 'all' | 'platforms' | 'mobile' | 'websites' | 'research';

export interface DiagramRole {
  id: RoleId;
  en: string;
  ar: string;
  sees: WidgetId[];
}

export interface DiagramWidget {
  id: WidgetId;
  en: string;
  ar: string;
}

export interface ProjectItem {
  slug: string;
  order: number;
  featured: boolean;
  category: Exclude<FilterId, 'all'>[];
  title: string;
  oneLiner: BilingualString;
  business: string;
  industry: string;
  company: string;
  client: string;
  role: string;
  year: string;
  duration: string | null;
  status: string;
  liveUrl: string | null;
  figma?: string;
  caseStudy: string;
  thumbnailImage?: string;
  coverImage?: string;
  coverAlt?: BilingualString;
  coverBorder?: 'light' | 'dark';
  doNotUse?: string;
  note?: string;
}

export interface ExperienceItem {
  company: string;
  logo: string | null;
  role: string;
  period: string;
  summary: string;
  projects: string[];
}

export interface EducationStage {
  stage: string;
  items: string[];
}

export interface ApproachItem {
  n: string;
  title: BilingualString;
  body: BilingualString;
  evidence: string[];
}

export interface CaseStudyContent {
  subtitle?: BilingualString;
  leadOverride?: BilingualString;
  industryOverride?: BilingualString;
  metaOverrides?: {
    business?: BilingualString;
    role?: BilingualString;
    platforms?: BilingualString;
    scope?: BilingualString;
  };
  calloutLabels?: {
    pattern?: BilingualString;
    structure?: BilingualString;
    system?: BilingualString;
  };
  callouts: {
    pattern: BilingualString;
    structure: BilingualString;
    system: BilingualString;
  };
  theIdea: BilingualString;
  sections: {
    context: BilingualString[];
    research: BilingualString[];
    approach: BilingualString[];
    solution: BilingualString[];
    outcome: BilingualString[];
    reflection: BilingualString[];
  };
  hasPerformanceMetrics: false;
  outcomeNotice: BilingualString;
  hideOutcomeNotice?: boolean;
  outcomeCallout?: {
    title: BilingualString;
    body: BilingualString;
    footer: BilingualString;
    placement?: 'afterFirst' | 'afterAll' | 'afterExtras';
  };
  imageCaptions: {
    hero: BilingualString;
    problemOrBefore: BilingualString;
    decision1: BilingualString;
    decision2: BilingualString;
    decision3: BilingualString;
    flow: BilingualString;
    designSystem: BilingualString;
    finalScreens: BilingualString[];
  };
}

export interface PortfolioContent {
  meta: {
    siteTitle: BilingualString;
    description: BilingualString;
    defaultLocale: Locale;
    locales: Locale[];
    domainNote: string;
  };
  person: {
    name: BilingualString;
    shortName: BilingualString;
    title: BilingualString;
    location: BilingualString;
    email: string;
    links: {
      linkedin: string;
      behance: string;
      upwork: string;
    };
    cv: string;
    photo: string;
  };
  nav: {
    items: Array<{ id: string; en: string; ar: string }>;
    cvButton: BilingualString;
  };
  hero: {
    eyebrow: BilingualString;
    headlineOptions: Record<'A' | 'B' | 'C', BilingualString>;
    headlineDefault: 'A' | 'B' | 'C';
    sub: BilingualString;
    openToWork: BilingualString;
    buttons: {
      primary: BilingualString & { target: string };
      secondary: BilingualString & { target: string };
    };
    diagram: {
      description: string;
      roles: DiagramRole[];
      widgets: DiagramWidget[];
    };
  };
  glance: Array<{
    value: BilingualString;
    label: BilingualString;
  }>;
  approach: ApproachItem[];
  about: {
    headline: BilingualString;
    leadIntro: BilingualString;
    bio: BilingualStringList;
    whatIDo: BilingualString[];
    tools: string[];
    languages: BilingualString;
  };
  experience: ExperienceItem[];
  education: {
    degree: BilingualString;
    intro: BilingualString;
    stages: EducationStage[];
    certificatesNote: string;
  };
  contact: {
    headline: BilingualString;
    availability: BilingualString;
    channels: string[];
  };
  filters: Array<{ id: FilterId; en: string; ar: string }>;
  projects: ProjectItem[];
  assets: {
    logos: string[];
    logoNote: string;
    imageSlots: {
      'per-case-study': string[];
    };
  };
}
