import type { BilingualString } from './types';

export interface DesignBrainTreeEntry {
  id: string;
  label: string;
  kind: 'root' | 'branch' | 'folder' | 'skill';
  connector?: '├──' | '└──';
  indent: 0 | 1 | 2;
  /** Primary items render in crisp white; secondary items render in muted silver. */
  isPrimary?: boolean;
  /** Interactive tooltip copy explaining the rule or skill in action. */
  tooltip?: BilingualString;
}

export const designBrainContent: {
  eyebrow: BilingualString;
  title: BilingualString;
  paragraphs: { en: [string, string]; ar: [string, string] };
  pillars: BilingualString[];
  inspectHint: BilingualString;
} = {
  eyebrow: {
    en: 'SYSTEMS & METHODOLOGY',
    ar: 'الأنظمة والمنهجية',
  },
  title: {
    en: 'Design Brain',
    ar: 'العقل التصميمي',
  },
  paragraphs: {
    en: [
      "Great product design isn't guesswork—it is a structured operating system of repeatable rules, scalable tokens, and multi-disciplinary craft.",
      'My Design Brain connects core UX governance and bilingual RTL/LTR architecture with hands-on execution across Product UI, Design Systems, Art Direction, and UX Copywriting—allowing teams to move from complex requirements to developer-ready builds without losing clarity.',
    ],
    ar: [
      'التصميم المتميز للمنتجات ليس تخمينًا، بل هو نظام تشغيل متكامل يجمع بين القواعد القابلة للتكرار، والرموز التصميمية القابلة للتوسع، والحِرفية متعددة التخصصات.',
      'يربط العقل التصميمي لديّ بين حوكمة تجربة المستخدم وبنية الواجهات ثنائية اللغة (RTL/LTR) والتنفيذ العملي عبر واجهات المنتجات، وأنظمة التصميم، والتوجيه الفني، وكتابة نصوص تجربة المستخدم—لتمكين الفرق من الانتقال من المتطلبات المعقدة إلى تسليمات جاهزة للتطوير دون فقدان الوضوح.',
    ],
  },
  pillars: [
    {
      en: 'Governance & Rules',
      ar: 'الحوكمة والقواعد',
    },
    {
      en: 'Bilingual Design Systems',
      ar: 'أنظمة تصميم ثنائية اللغة',
    },
    {
      en: 'AI-Assisted Workflows',
      ar: 'سير عمل مدعوم بالذكاء الاصطناعي',
    },
  ],
  inspectHint: {
    en: 'Hover any node to inspect',
    ar: 'مرّر أو انقر على أي عنصر للاستكشاف',
  },
};

export const DESIGN_BRAIN_TREE: DesignBrainTreeEntry[] = [
  { id: 'root', label: 'design-brain/', kind: 'root', indent: 0, isPrimary: true },
  {
    id: 'rules',
    label: 'rules',
    kind: 'branch',
    connector: '├──',
    indent: 1,
    isPrimary: false,
    tooltip: {
      en: 'Accessibility contrast, role-based permissions, and strict RTL/LTR layout parity.',
      ar: 'تباين إمكانية الوصول، وصلاحيات الأدوار، وتطابق دقيق لتخطيط RTL/LTR.',
    },
  },
  { id: 'skills', label: 'skills/', kind: 'folder', connector: '└──', indent: 1, isPrimary: true },
  {
    id: 'product-ui',
    label: 'product-ui',
    kind: 'skill',
    connector: '├──',
    indent: 2,
    isPrimary: true,
    tooltip: {
      en: 'End-to-end SaaS dashboards, B2B/B2C workflows, and high-density data tables.',
      ar: 'لوحات تحكم SaaS متكاملة، وتدفقات عمل B2B/B2C، وجداول بيانات عالية الكثافة.',
    },
  },
  {
    id: 'design-systems',
    label: 'design-systems',
    kind: 'skill',
    connector: '├──',
    indent: 2,
    isPrimary: true,
    tooltip: {
      en: 'Semantic color tokens, modular typography scales, and reusable Figma component libraries.',
      ar: 'رموز ألوان دلالية، ومقاييس خطوط معيارية، ومكتبات مكوّنات Figma قابلة لإعادة الاستخدام.',
    },
  },
  {
    id: 'rtl-ltr-architecture',
    label: 'rtl-ltr-architecture',
    kind: 'skill',
    connector: '├──',
    indent: 2,
    isPrimary: true,
    tooltip: {
      en: 'Native Arabic & English bidirectional mirroring designed from the wireframe stage.',
      ar: 'انعكاس أصيل ثنائي الاتجاه للعربية والإنجليزية مُصمَّم منذ مرحلة الإطارات السلكية.',
    },
  },
  {
    id: 'art-direction',
    label: 'art-direction',
    kind: 'skill',
    connector: '├──',
    indent: 2,
    isPrimary: false,
    tooltip: {
      en: 'Cohesive visual hierarchy, editorial framing, and domain-tailored product atmospheres.',
      ar: 'تسلسل بصري متماسك، وتأطير تحريري، وطابع بصري مُصمَّم لطبيعة كل منتج.',
    },
  },
  {
    id: 'ux-copywriting',
    label: 'ux-copywriting',
    kind: 'skill',
    connector: '├──',
    indent: 2,
    isPrimary: false,
    tooltip: {
      en: 'Clear microcopy, empty states, error recovery, and structured B2B onboarding flows.',
      ar: 'نصوص واجهة واضحة، وحالات فارغة، ومعالجة الأخطاء، ومسارات تأهيل B2B منظّمة.',
    },
  },
  {
    id: 'ai-workflows',
    label: 'ai-workflows',
    kind: 'skill',
    connector: '└──',
    indent: 2,
    isPrimary: false,
    tooltip: {
      en: 'AI-assisted prototyping, rapid user-flow validation, and developer handoff automation.',
      ar: 'نمذجة مدعومة بالذكاء الاصطناعي، وتحقق سريع من تدفقات المستخدم، وأتمتة التسليم للمطوّرين.',
    },
  },
];

export function formatTreeLine(entry: DesignBrainTreeEntry): string {
  if (entry.indent === 0) return entry.label;
  if (entry.indent === 1) return `${entry.connector} ${entry.label}`;
  return `    ${entry.connector} ${entry.label}`;
}
