import type { BilingualString, CaseStudyContent, Locale, ProjectItem } from './types';

export const uiCopy = {
  skipToContent: { en: 'Skip to main content', ar: 'انتقل إلى المحتوى الرئيسي' },
  menuOpen: { en: 'Open navigation menu', ar: 'فتح قائمة التنقل' },
  menuClose: { en: 'Close navigation menu', ar: 'إغلاق قائمة التنقل' },
  langSwitchLabel: { en: 'Switch language to Arabic', ar: 'التبديل إلى اللغة الإنجليزية' },
  sections: {
    selectedWorkEyebrow: { en: 'Selected work', ar: 'أعمال مختارة' },
    selectedWorkTitle: { en: 'Three products, structured from roles out.', ar: 'ثلاثة منتجات، بُنيت انطلاقاً من الأدوار.' },
    moreWorkEyebrow: { en: 'Archive · 16 case studies', ar: 'الأرشيف · ١٦ دراسة حالة' },
    moreWorkTitle: { en: 'More work', ar: 'المزيد من الأعمال' },
    approachEyebrow: { en: 'Approach', ar: 'منهجية العمل' },
    approachTitle: { en: 'How complexity becomes clear.', ar: 'كيف يتحوّل التعقيد إلى وضوح.' },
    aboutEyebrow: { en: 'About', ar: 'عني' },
    whatIDoTitle: { en: 'What I do', ar: 'ما أقدّمه' },
    toolsTitle: { en: 'Tools', ar: 'الأدوات' },
    languagesTitle: { en: 'Languages', ar: 'اللغات' },
    experienceTitle: { en: 'Experience', ar: 'الخبرات المهنية' },
    educationTitle: { en: 'Education and learning', ar: 'التعليم والتعلّم المستمر' },
    contactEyebrow: { en: 'Contact', ar: 'تواصل' },
  },
  diagram: {
    title: { en: 'Roles-by-permissions matrix', ar: 'مصفوفة الأدوار والصلاحيات' },
    subtitle: { en: 'Select or hover a role to inspect visible workspace modules.', ar: 'اختر دوراً أو مرّر فوقه لمعاينة الوحدات المرئية له.' },
    roleColumn: { en: 'Role', ar: 'الدور' },
    visibleLabel: { en: 'Visible', ar: 'مرئي' },
    restrictedLabel: { en: 'Hidden', ar: 'مخفي' },
    modulesShown: { en: 'modules accessible', ar: 'وحدات متاحة' },
  },
  cards: {
    readCaseStudy: { en: 'Read case study', ar: 'اقرأ دراسة الحالة' },
    liveBadge: { en: 'Live', ar: 'مُطلق' },
    noResults: { en: 'No projects match this filter.', ar: 'لا توجد مشاريع مطابقة لهذا التصنيف.' },
    resetFilter: { en: 'Show all projects', ar: 'عرض كل المشاريع' },
    portraitCaption: {
      en: 'Portrait · Dena Mohamed Elmasry · Alexandria, Egypt (/dena.jpg)',
      ar: 'صورة شخصية · دينا محمد المصري · الإسكندرية، مصر (/dena.jpg)',
    },
  },
  contact: {
    copyEmail: { en: 'Copy email', ar: 'نسخ البريد' },
    copied: { en: 'Copied!', ar: 'تم النسخ!' },
    emailLabel: { en: 'Email', ar: 'البريد الإلكتروني' },
    linksLabel: { en: 'Profiles', ar: 'الروابط المهنية' },
    copyright: {
      en: 'Dena Mohamed Elmasry · Senior UX/UI & Product Designer',
      ar: 'دينا محمد المصري · مصممة UX/UI ومنتجات رقمية',
    },
  },
  caseStudy: {
    backToWork: { en: 'Back to all work', ar: 'العودة إلى كل الأعمال' },
    viewLive: { en: 'View live', ar: 'معاينة المنتج الحي' },
    metaClient: { en: 'Client', ar: 'العميل' },
    metaBusiness: { en: 'Business', ar: 'النشاط' },
    metaRole: { en: 'My role', ar: 'دوري' },
    metaPlatforms: { en: 'Platforms', ar: 'المنصات' },
    metaScope: { en: 'Scope', ar: 'النطاق' },
    metaTimeline: { en: 'Timeline', ar: 'المدة الزمنية' },
    metaIndustry: { en: 'Industry', ar: 'المجال' },
    metaCompany: { en: 'Company', ar: 'الشركة' },
    metaStatus: { en: 'Status', ar: 'الحالة' },
    calloutPattern: { en: 'Pattern', ar: 'النمط' },
    calloutStructure: { en: 'Structure', ar: 'الهيكل' },
    calloutSystem: { en: 'System', ar: 'النظام' },
    theIdeaTitle: { en: 'The idea', ar: 'الفكرة الأساسية' },
    onThisPage: { en: 'On this page', ar: 'في هذه الصفحة' },
    prevProject: { en: 'Previous project', ar: 'المشروع السابق' },
    nextProject: { en: 'Next project', ar: 'المشروع التالي' },
    toc: {
      context: { en: 'Context', ar: 'السياق' },
      research: { en: 'Research and discovery', ar: 'البحث والاستكشاف' },
      approach: { en: 'Approach', ar: 'المنهجية' },
      solution: { en: 'Solution', ar: 'الحل التصميمي' },
      outcome: { en: 'Outcome', ar: 'النتيجة' },
      reflection: { en: 'Reflection', ar: 'التأمّل والدروس' },
    },
    noMetricsBadge: {
      en: 'No performance metrics reported',
      ar: 'لا توجد مؤشرات أداء منشورة',
    },
    lightbox: {
      openLabel: { en: 'Open full view', ar: 'عرض الصورة بالحجم الكامل' },
      closeLabel: { en: 'Close lightbox', ar: 'إغلاق العارض' },
      prevLabel: { en: 'Previous figure', ar: 'الشكل السابق' },
      nextLabel: { en: 'Next figure', ar: 'الشكل التالي' },
      escapeHint: { en: 'Esc to close', ar: 'Esc للإغلاق' },
      awaitingExport: {
        en: 'Export slot ready · Place .webp asset to preview live',
        ar: 'مساحة التصدير جاهزة · أضف ملف .webp للمعاينة الحية',
      },
    },
  },
} as const;

export const arabicBioParagraphs: string[] = [
  'تتنوع أعمالي بين نظام حكومي للجان القانونية، ومنصة صحية لتجربة المرضى، إلى متاجر إلكترونية، وتطبيق مجتمعي، ومنصة عقارية. أعمل كثيراً كمصممة وحيدة على المنتج، فأتولى الرحلة كاملةً من تحليل المتطلبات وتدفقات المستخدمين إلى نظام التصميم والشاشات النهائية والتسليم للمطوّرين.',
  'انتقلت إلى التصميم من خلفية علمية: درست الميكروبيولوجي والكيمياء، ثم تعلّمت تجربة المستخدم عبر تدريب منظّم شمل شهادة Google UX Design الاحترافية قبل أول وظيفة لي في المجال. ومنذ ذلك الحين واصلت التعلّم، بدءاً من أساسيات الواجهات الأمامية لأتعاون بشكل أفضل مع المطوّرين، وصولاً إلى أدوات الذكاء الاصطناعي التي تسرّع عملي مع بقاء قرارات التصميم بيدي.',
  'لغتي الأم هي العربية، وأعمل باحترافية باللغة الإنجليزية.',
];

export const arabicEducationIntro =
  'دخلت مجال التصميم من خلفية علمية. تعلّمت تجربة المستخدم عبر تدريب منهجي قبل وظيفتي الأولى، ثم واصلت التعلّم مع توسّع عملي: أساسيات التطوير الأمامي للتعاون الأفضل مع المطوّرين، والذكاء الاصطناعي لتسريع الإنجاز دون التنازل عن الحكم التصميمي.';

export const arabicExperienceTranslations: Record<string, { role: string; summary: string }> = {
  'AL Master': {
    role: 'مصممة تجربة مستخدم أولى',
    summary: 'تصميم منصة 3KEYS العقارية السعودية بالعربية (RTL) والإنجليزية، من تدفقات المستخدم إلى النماذج عالية الدقة، مع التوثيق والتسليم للمطوّرين.',
  },
  'Mixed Miles (for Mihsad Company)': {
    role: 'مصممة منتجات رقمية',
    summary: 'تصميم تطبيق الهاتف للنسخة الأولية MVP1 ونظام التصميم الخاص به: متغيّرات ألوان دلالية، ومقياس خطوط، و١١ مكوّناً أساسياً.',
  },
  'United Diamond Technology': {
    role: 'مصممة منتجات رقمية (دوام جزئي)',
    summary: 'منصة PEIP الصحية بثلاثة أدوار ونظام تصميم مبني على المتغيّرات مع نسخة عاملة بأدوات الذكاء الاصطناعي؛ وتطبيق Smart Shopping للتجزئة المُختبر مع المستخدمين؛ ومنصة لوجستية بلوحات تحكم حسب الدور؛ ولوحة إدارة Petarea.',
  },
  ProCrew: {
    role: 'مصممة UX/UI أولى',
    summary: 'منصة Qa3aa لقاعات المناسبات؛ وتطبيقا Mini Market وGlimsy المتاحان على App Store؛ ونظام Wessam للخدمات القانونية لوزارة سعودية، كمصممة وحيدة في سباقات أسبوعية على مدار ٣.٥ أشهر.',
  },
  'Skills Bank Middle East': {
    role: 'مصممة منتجات رقمية (عمل حر)',
    summary: 'تصميم الموقع الكامل لشركة Skills Bank بالإنجليزية والعربية والعمل مع المطوّرين حتى الإطلاق.',
  },
  'Blue Holding Co': {
    role: 'مصممة UI/UX',
    summary: 'العمل ضمن فريق متعدد التخصصات على Vocacy (جميع الصفحات ونظام التصميم v1.0)، وJeddahderm، وIntelligencia، ومشاريع عملاء أخرى.',
  },
  Freelance: {
    role: 'مصممة UI/UX',
    summary: 'تصميم مواقع وتطبيقات جوال لعملاء دوليين عبر Upwork والتوصيات.',
  },
};

export const arabicEducationStages: Record<string, { stage: string; items: string[] }> = {
  'Foundations · 2022–2023': {
    stage: 'التأسيس · ٢٠٢٢–٢٠٢٣',
    items: [
      'شهادة Google UX Design الاحترافية (٧ مساقات، أُتمّت في يناير ٢٠٢٣)',
      'معهد CalArts (٤ مساقات): أساسيات تصميم UX؛ تصميم الويب: الاستراتيجية وهندسة المعلومات؛ من الإطارات السلكية إلى النماذج؛ العناصر البصرية لواجهة المستخدم',
      'Meta: مبادئ تصميم UX/UI',
      'مشروع موجّه: البداية مع Figma',
    ],
  },
  'Front-end · 2024': {
    stage: 'الواجهات الأمامية · ٢٠٢٤',
    items: [
      'Meta: HTML وCSS بعمق',
      'Meta: مقدمة في تطوير الواجهات الأمامية',
      'مشروع: بناء موقع متكامل باستخدام WordPress',
    ],
  },
  'Going deeper · 2025': {
    stage: 'التعمّق · ٢٠٢٥',
    items: [
      'Microsoft: التصميم لتجربة المستخدم (فبراير ٢٠٢٥)',
      'UX والذكاء الاصطناعي (ديسمبر ٢٠٢٥): استراتيجيات UX متقدمة لمديري المنتجات؛ تصميم UX: البحث والنماذج والتفاعلات الميسّرة؛ الذكاء الاصطناعي التوليدي لمصممي UX؛ أساسيات الذكاء الاصطناعي والتفكير التصميمي',
    ],
  },
};

export const projectStatusAr: Record<string, string> = {
  Live: 'حي ومُطلق',
  'Design handed over; implementation status not confirmed': 'تم تسليم التصميم؛ حالة التنفيذ غير مؤكدة',
  'Live on the iOS App Store': 'حي على متجر iOS App Store',
  'Live on App Store, Google Play and AppGallery': 'حي على App Store وGoogle Play وAppGallery',
  'Not live': 'غير مُطلق',
  'Design handed over to developers; I also made a working build with Lovable and Codex': 'تم تسليم التصميم للمطوّرين؛ وأنشأت أيضاً نسخة عاملة عبر Lovable وCodex',
  'Design being finalised; not launched': 'التصميم قيد اللمسات الأخيرة؛ لم يُطلق بعد',
  'Interactive prototype, tested with 3 to 5 users': 'نموذج تفاعلي مُختبَر مع ٣ إلى ٥ مستخدمين',
  'Delivered to the client; no access to the final product': 'تم التسليم للعميل؛ دون صلاحية وصول للمنتج النهائي',
  'Design delivered; no public link': 'تم تسليم التصميم؛ لا يوجد رابط عام',
  'No public link': 'لا يوجد رابط عام',
  'Implemented after handoff; no public link': 'تم التنفيذ بعد التسليم؛ لا يوجد رابط عام',
  'Concept, tested with 3 users': 'مفهوم أولي مُختبَر مع ٣ مستخدمين',
};

export const projectRoleAr: Record<string, string> = {
  'Senior UX/UI Designer, end-to-end': 'مصممة UX/UI أولى، من البداية حتى التسليم',
  'Sole UX/UI Designer and Researcher': 'مصممة وباحثة UX/UI وحيدة',
  'Sole UX/UI Product Designer': 'مصممة منتجات UX/UI وحيدة',
  'UX/UI Product Designer': 'مصممة منتجات UX/UI',
  'UX/UI Designer': 'مصممة UX/UI',
  'Lead freelance UX/UI Designer': 'مصممة UX/UI رئيسية (عمل حر)',
  'UI Designer, in a team': 'مصممة واجهات UI ضمن فريق',
  'UX/UI Designer, sole designer': 'مصممة UX/UI وحيدة',
  'UI/UX Designer': 'مصممة UI/UX',
  'Junior UI/UX Designer, UX team': 'مصممة UI/UX مبتدئة ضمن فريق UX',
  'UX/UI Designer, full process': 'مصممة UX/UI، العملية الكاملة',
  'Product Designer': 'مصممة منتجات رقمية',
};

export const projectIndustryAr: Record<string, string> = {
  'Real estate marketplace': 'سوق عقاري',
  'Legal services · multi-role': 'خدمات قانونية · متعددة الأدوار',
  'Grocery e-commerce': 'تجارة البقالة الإلكترونية',
  Social: 'تطبيق اجتماعي',
  'Events marketplace': 'سوق قاعات المناسبات',
  Healthcare: 'الرعاية الصحية',
  'Community and events': 'مجتمع وفعاليات',
  Training: 'التدريب المؤسسي',
  'Corporate L&D': 'تطوير المواهب والتعلّم المؤسسي',
  Retail: 'التجزئة والتسوق',
  Logistics: 'اللوجستيات والشحن',
  'Pet care and e-commerce': 'رعاية الحيوانات الأليفة والتجارة الإلكترونية',
  'Medical events': 'فعاليات ومؤتمرات طبية',
  'IT solutions': 'حلول تقنية المعلومات',
  Banking: 'الخدمات المصرفية',
  'Procurement / E-Tendering': 'المشتريات والمناقصات الإلكترونية',
};

export const projectClientAr: Record<string, string> = {
  'Saudi real estate client': 'عميل عقاري في السعودية',
  'A Saudi government ministry': 'وزارة حكومية سعودية',
  Amami: 'Amami',
  'A healthcare client (name not known)': 'عميل في القطاع الصحي (الاسم غير مُعلن)',
  Mihsad: 'Mihsad',
  'Skills Bank': 'Skills Bank',
  Vocacy: 'Vocacy',
  'United Diamond Technology': 'United Diamond Technology',
  'Global Company': 'شركة عالمية',
  Petarea: 'Petarea',
  'Jeddah Dermatology & Cosmetics Conference': 'مؤتمر جدة للأمراض الجلدية والتجميل',
  Intelligencia: 'Intelligencia',
  Concept: 'مشروع مفاهيمي',
  Buyzo: 'Buyzo',
};

export const projectDurationAr: Record<string, string> = {
  '2 months': 'شهران',
  '3.5 months, in weekly sprints': '٣.٥ أشهر · سباقات أسبوعية',
  '90 days': '٩٠ يوماً',
  '3 weeks': '٣ أسابيع',
  'Under 2 months': 'أقل من شهرين',
  '1.5 months': '١.٥ شهر',
  '1 month': 'شهر واحد',
  '4+ months': '+٤ أشهر',
};

export function localizeField(value: string, map: Record<string, string>, locale: Locale): string {
  if (locale === 'en') return value;
  return map[value] ?? value;
}

const detailedCaseStudies: Record<string, CaseStudyContent> = {
  '3keys': {
    callouts: {
      pattern: {
        en: 'Lead-capture marketplace flow where every contact action registers structured buyer intent.',
        ar: 'تدفق سوق عقاري يلتقط الاهتمام، بحيث يسجّل كل إجراء تواصل نية المشتري بشكل منظم.',
      },
      structure: {
        en: 'B2B and B2C real estate directory with high-trust listing detail pages and inquiry routing.',
        ar: 'دليل عقاري لقطاعي B2B وB2C بصفحات تفاصيل موثوقة وتوجيه مباشر للاستفسارات.',
      },
      system: {
        en: 'Bilingual Arabic (RTL) and English interface specifications handed off with interactive prototypes.',
        ar: 'واجهات ثنائية اللغة بالعربية (RTL) والإنجليزية مع نماذج تفاعلية ومواصفات تسليم للمطوّرين.',
      },
    },
    theIdea: {
      en: 'Every contact tap in a luxury property journey should feel effortless to the buyer while giving sales teams an actionable, structured lead.',
      ar: 'كل نقرة تواصل في رحلة البحث عن عقار فاخر يجب أن تبدو سلسة للمشتري، وفي الوقت نفسه تمنح فريق المبيعات عميلاً محتملاً منظّماً وقابلاً للمتابعة.',
    },
    sections: {
      context: [
        {
          en: '3KEYS is a Saudi luxury real estate marketplace built for AL Master over a focused two-month engagement in 2026.',
          ar: '3KEYS هي منصة عقارات فاخرة سعودية صُمّمت لصالح AL Master خلال شهرين من العمل المركز في ٢٠٢٦.',
        },
        {
          en: 'Serving both B2B and B2C real estate journeys, the platform needed to present high-value listings clearly in Arabic (RTL) and English and route contact actions directly into qualified leads.',
          ar: 'تخدم المنصة مسارات B2B وB2C، وكان المطلوب عرض العقارات الفاخرة بوضوح بالعربية (RTL) والإنجليزية وتحويل إجراءات التواصل إلى عملاء محتملين.',
        },
      ],
      research: [
        {
          en: 'I worked end-to-end as the Senior UX/UI Designer, starting from business requirements and property discovery flows.',
          ar: 'عملت كمصممة UX/UI أولى من البداية حتى التسليم، بدءاً من تحليل المتطلبات ومسارات استكشاف العقارات.',
        },
        {
          en: 'Mapping how buyers evaluate luxury listings highlighted friction around fragmented contact points and inconsistent bilingual layouts.',
          ar: 'كشف تتبع رحلة المشتري عند تقييم العقارات الفاخرة عن تشتت نقاط التواصل وعدم اتساق التخطيطات ثنائية اللغة.',
        },
      ],
      approach: [
        {
          en: 'I mapped user flows first so property browsing, comparison, and lead submission stayed tightly connected.',
          ar: 'رسمت تدفقات المستخدم أولاً ليبقى تصفّح العقارات والمقارنة وإرسال طلب التواصل مترابطة دون انقطاع.',
        },
        {
          en: 'Arabic RTL layout rules and English LTR parity were defined together from the wireframe stage onward.',
          ar: 'حددت قواعد التخطيط العربي RTL وتوازي الإنجليزية LTR معاً منذ مرحلة الإطارات السلكية.',
        },
      ],
      solution: [
        {
          en: 'High-fidelity prototypes covered listing discovery, property detail pages, and unified contact triggers that capture lead context automatically.',
          ar: 'غطّت النماذج عالية الدقة استكشاف القوائم وصفحات تفاصيل العقار وأزرار التواصل الموحدة التي تلتقط سياق الطلب تلقائياً.',
        },
        {
          en: 'Complete specifications and developer handoff documentation supported engineering through to live launch on 3keysco.com.',
          ar: 'تم تسليم المواصفات الكاملة ووثائق التسليم للمطوّرين لدعم التنفيذ حتى الإطلاق الحي على 3keysco.com.',
        },
      ],
      outcome: [
        {
          en: '3KEYS is live at 3keysco.com/ar as a bilingual real estate marketplace.',
          ar: 'المنصة حيّة حالياً على 3keysco.com/ar كسوق عقاري ثنائي اللغة.',
        },
      ],
      reflection: [
        {
          en: 'Treating contact triggers as structured product states rather than afterthought forms kept the editorial property presentation calm and conversion-ready.',
          ar: 'التعامل مع نقاط التواصل كحالات منتج مهيكلة وليس كنماذج إضافية حافظ على هدوء العرض العقاري وجاهزيته للتحويل.',
        },
      ],
    },
    hasPerformanceMetrics: false,
    outcomeNotice: {
      en: 'No performance metrics reported. The product is live, and no post-launch analytics figures are published here.',
      ar: 'لا توجد مؤشرات أداء منشورة. المنتج متاح بشكل حي، ولا تُعرض هنا أرقام تحليلات بعد الإطلاق.',
    },
    imageCaptions: {
      hero: { en: 'Hero frame · 3KEYS bilingual luxury real estate marketplace', ar: 'لقطة رئيسية · منصة 3KEYS العقارية الفاخرة ثنائية اللغة' },
      problemOrBefore: { en: 'Flow audit · Fragmented buyer contact paths before unification', ar: 'تدقيق التدفق · تشتت مسارات تواصل المشتري قبل التوحيد' },
      decision1: { en: 'Decision 01 · Property discovery grid & bilingual filtering', ar: 'القرار ٠١ · شبكة استكشاف العقارات والتصفية ثنائية اللغة' },
      decision2: { en: 'Decision 02 · High-trust listing detail & lead capture trigger', ar: 'القرار ٠٢ · صفحة تفاصيل العقار ونقطة التقاط العميل المحتمل' },
      decision3: { en: 'Decision 03 · RTL / LTR parity across responsive breakpoints', ar: 'القرار ٠٣ · توازن RTL وLTR عبر المقاسات المتجاوبة' },
      flow: { en: 'User flow · Discovery to structured lead handoff', ar: 'تدفق المستخدم · من الاستكشاف إلى تسجيل الطلب' },
      designSystem: { en: 'Specifications · Bilingual components & developer handoff notes', ar: 'المواصفات · مكوّنات ثنائية اللغة وملاحظات التسليم للمطوّرين' },
      finalScreens: [
        { en: 'Final screen 01 · Arabic RTL marketplace home', ar: 'الشاشة النهائية ٠١ · الصفحة الرئيسية بالعربية RTL' },
        { en: 'Final screen 02 · Property detail & contact sheet', ar: 'الشاشة النهائية ٠٢ · تفاصيل العقار وبطاقة التواصل' },
        { en: 'Final screen 03 · English LTR responsive view', ar: 'الشاشة النهائية ٠٣ · العرض المتجاوب بالإنجليزية LTR' },
      ],
    },
  },
  wessam: {
    callouts: {
      pattern: {
        en: 'Strict role-scoped visibility where each legal actor sees only its assigned cases and actions.',
        ar: 'رؤية محكومة بالدور بصرامة، حيث يرى كل طرف قانوني القضايا والإجراءات المخصّصة له فقط.',
      },
      structure: {
        en: 'Multi-role government legal-services system supporting competitive bidding between law firms.',
        ar: 'نظام خدمات قانونية حكومي متعدد الأدوار يدعم التنافس بين مكاتب المحاماة.',
      },
      system: {
        en: 'Weekly sprint design delivery across 3.5 months as sole UX/UI Designer and Researcher.',
        ar: 'تسليم تصميمي عبر سباقات أسبوعية لمدة ٣.٥ أشهر كمصممة وباحثة UX/UI وحيدة.',
      },
    },
    theIdea: {
      en: 'Before drawing a single screen, map exactly who can see, bid on, review, and approve each legal case.',
      ar: 'قبل رسم أي شاشة، نحدّد بدقة من يحق له رؤية كل قضية قانونية، أو التقدّم بعرض لها، أو مراجعتها، أو اعتمادها.',
    },
    sections: {
      context: [
        {
          en: 'Wessam is a legal-services platform designed at ProCrew for a Saudi government ministry over 3.5 months in 2025.',
          ar: 'Wessam هو نظام خدمات قانونية صُمّم في ProCrew لصالح وزارة حكومية سعودية على مدار ٣.٥ أشهر في ٢٠٢٥.',
        },
        {
          en: 'The system coordinates external law firms competing for assignments alongside internal ministry roles.',
          ar: 'ينسّق النظام عمل مكاتب المحاماة الخارجية المتنافسة على المهام إلى جانب الأدوار الداخلية في الوزارة.',
        },
      ],
      research: [
        {
          en: 'As the sole UX/UI Designer and Researcher, I started by analyzing ministry requirements and separating permissions across distinct actor roles.',
          ar: 'بصفتي المصممة والباحثة الوحيدة، بدأت بتحليل متطلبات الوزارة وفصل الصلاحيات عبر الأدوار المختلفة.',
        },
        {
          en: 'Confidentiality boundaries meant role isolation was a primary usability and trust requirement, not a secondary setting.',
          ar: 'حتمت حدود السرية أن يكون عزل الأدوار متطلباً أساسياً للثقة وسهولة الاستخدام وليس إعداداً ثانوياً.',
        },
      ],
      approach: [
        {
          en: 'Working in weekly sprints, I mapped the roles-and-permissions matrix first before structuring case queues, bidding workflows, and review states.',
          ar: 'بالعمل في سباقات أسبوعية، رسمت مصفوفة الأدوار والصلاحيات أولاً قبل هيكلة قوائم القضايا ومسارات المنافسة وحالات المراجعة.',
        },
      ],
      solution: [
        {
          en: 'Each role enters a tailored workspace showing only the cases, proposals, and approvals belonging to its scope.',
          ar: 'يدخل كل دور إلى مساحة عمل مخصّصة تعرض له فقط القضايا والعروض والاعتمادات التابعة لنطاقه.',
        },
        {
          en: 'Complete design specifications were handed over at the end of the 3.5-month sprint cycle.',
          ar: 'تم تسليم كامل مواصفات التصميم في نهاية دورة العمل التي استمرت ٣.٥ أشهر.',
        },
      ],
      outcome: [
        {
          en: 'Design handed over after 3.5 months of weekly sprints; implementation status is not confirmed.',
          ar: 'تم تسليم التصميم بعد ٣.٥ أشهر من السباقات الأسبوعية؛ وحالة التنفيذ النهائي غير مؤكدة.',
        },
      ],
      reflection: [
        {
          en: 'Establishing the permissions model up front eliminated ambiguity in weekly stakeholder reviews and kept complex legal states scannable.',
          ar: 'إرساء نموذج الصلاحيات مبكراً أزال الغموض أثناء المراجعات الأسبوعية وأبقى الحالات القانونية المعقدة سهلة المسح البصري.',
        },
      ],
    },
    hasPerformanceMetrics: false,
    outcomeNotice: {
      en: 'No performance metrics reported. Design was handed over; implementation status is not confirmed.',
      ar: 'لا توجد مؤشرات أداء منشورة. تم تسليم التصميم، وحالة التنفيذ غير مؤكدة.',
    },
    imageCaptions: {
      hero: { en: 'Hero frame · Wessam multi-role government legal workspace', ar: 'لقطة رئيسية · مساحة عمل Wessam الحكومية متعددة الأدوار' },
      problemOrBefore: { en: 'Permissions boundary · Mapping actor isolation across ministry & law firms', ar: 'حدود الصلاحيات · عزل البيانات بين الوزارة ومكاتب المحاماة' },
      decision1: { en: 'Decision 01 · Role-based workspace scoping', ar: 'القرار ٠١ · تخصيص مساحة العمل حسب الدور' },
      decision2: { en: 'Decision 02 · Law firm competitive bidding flow', ar: 'القرار ٠٢ · مسار تنافس مكاتب المحاماة' },
      decision3: { en: 'Decision 03 · Case status tracking & audit clarity', ar: 'القرار ٠٣ · تتبع حالة القضايا ووضوح المراجعة' },
      flow: { en: 'System flow · End-to-end legal assignment lifecycle', ar: 'تدفق النظام · دورة حياة التكليف القانوني كاملة' },
      designSystem: { en: 'UI architecture · Dense tables, status badges & Arabic RTL hierarchy', ar: 'معمارية الواجهة · جداول البيانات والتسلسل البصري العربي' },
      finalScreens: [
        { en: 'Final screen 01 · Ministry oversight queue', ar: 'الشاشة النهائية ٠١ · قائمة متابعة الوزارة' },
        { en: 'Final screen 02 · Law firm bid submission view', ar: 'الشاشة النهائية ٠٢ · واجهة تقديم عرض مكتب المحاماة' },
        { en: 'Final screen 03 · Role permissions matrix', ar: 'الشاشة النهائية ٠٣ · مصفوفة صلاحيات الأدوار' },
      ],
    },
  },
  'mini-market': {
    callouts: {
      pattern: {
        en: 'Two-sided grocery ordering paired with direct customer-to-shop chat.',
        ar: 'طلب بقالة ثنائي الطرف مقترن بمحادثة مباشرة بين العميل وصاحب المتجر.',
      },
      structure: {
        en: 'Customer mobile app connected to a store operations dashboard tracking stock and product expiry.',
        ar: 'تطبيق عملاء مترابط مع لوحة تشغيل للمتجر تتابع المخزون وتواريخ الصلاحية.',
      },
      system: {
        en: 'Delivered end-to-end in 90 days as Sole UX/UI Product Designer and shipped live on iOS.',
        ar: 'نُفّذ من البداية للنهاية خلال ٩٠ يوماً كمصممة منتجات وحيدة، وأُطلق على متجر iOS.',
      },
    },
    theIdea: {
      en: 'Connecting neighborhood grocery ordering directly with live shop-owner chat and expiry-aware stock control.',
      ar: 'ربط طلبات البقالة المحلية مباشرةً بمحادثة فورية مع صاحب المتجر وإدارة للمخزون تراقب تواريخ الصلاحية.',
    },
    sections: {
      context: [
        {
          en: 'Mini Market is a B2C grocery e-commerce product designed at ProCrew for client Amami over 90 days in 2025.',
          ar: 'Mini Market هو منتج تجارة بقالة إلكترونية B2C صُمّم في ProCrew لصالح العميل Amami خلال ٩٠ يوماً في ٢٠٢٥.',
        },
        {
          en: 'It brings together a mobile shopping app for customers and shop owners with an operational dashboard for stock and expiry dates.',
          ar: 'يجمع بين تطبيق جوال للعملاء وأصحاب المتاجر للطلب والمحادثة، ولوحة تحكم لمتابعة المخزون وتواريخ الصلاحية.',
        },
      ],
      research: [
        {
          en: 'As the sole UX/UI Product Designer, I structured both the consumer ordering journey and the merchant inventory requirements within a 90-day timeline.',
          ar: 'بصفتي مصممة المنتجات الوحيدة، نظّمت رحلة طلب المستهلك ومتطلبات جرد التاجر ضمن جدول زمني مدته ٩٠ يوماً.',
        },
      ],
      approach: [
        {
          en: 'I kept communication inside the order lifecycle so substitutions and availability questions happen directly between customer and shop owner.',
          ar: 'أدمجت التواصل داخل دورة الطلب حتى تتم استفسارات البدائل والتوفّر مباشرة بين العميل وصاحب المتجر.',
        },
      ],
      solution: [
        {
          en: 'The mobile app handles browsing, ordering, and real-time chat, while the companion dashboard surfaces stock levels and upcoming expiry alerts clearly.',
          ar: 'يتولى التطبيق التصفح والطلب والمحادثة الفورية، بينما تبرز لوحة التحكم مستويات المخزون وتنبيهات انتهاء الصلاحية بوضوح.',
        },
      ],
      outcome: [
        {
          en: 'Mini Market shipped and is live on the iOS App Store.',
          ar: 'أُطلق Mini Market وهو متاح حالياً على متجر iOS App Store.',
        },
      ],
      reflection: [
        {
          en: 'Designing the mobile app and merchant dashboard as one connected system prevented gaps between what customers order and what stores track.',
          ar: 'تصميم تطبيق الهاتف ولوحة التاجر كمنظومة واحدة متصلة منع الفجوات بين ما يطلبه العميل وما يتابعه المتجر.',
        },
      ],
    },
    hasPerformanceMetrics: false,
    outcomeNotice: {
      en: 'No performance metrics reported. App is live on the iOS App Store; placeholder pitch statistics are intentionally excluded.',
      ar: 'لا توجد مؤشرات أداء منشورة. التطبيق متاح على iOS App Store، وتم استبعاد أي أرقام تقديرية غير موثقة.',
    },
    imageCaptions: {
      hero: { en: 'Hero frame · Mini Market mobile app & operations dashboard', ar: 'لقطة رئيسية · تطبيق Mini Market ولوحة العمليات' },
      problemOrBefore: { en: 'System scope · Bridging customer orders with merchant stock state', ar: 'نطاق النظام · ربط طلبات العملاء بحالة مخزون المتجر' },
      decision1: { en: 'Decision 01 · Grocery browsing & basket flow', ar: 'القرار ٠١ · تصفح البقالة وتدفق السلة' },
      decision2: { en: 'Decision 02 · Integrated customer & shop-owner chat', ar: 'القرار ٠٢ · المحادثة المدمجة بين العميل وصاحب المتجر' },
      decision3: { en: 'Decision 03 · Stock & expiry monitoring dashboard', ar: 'القرار ٠٣ · لوحة مراقبة المخزون وتواريخ الصلاحية' },
      flow: { en: 'Dual flow · Order lifecycle from cart to merchant fulfillment', ar: 'التدفق المزدوج · دورة الطلب من السلة حتى تجهيز المتجر' },
      designSystem: { en: 'Component kit · Shared mobile & web dashboard primitives', ar: 'مجموعة المكوّنات · عناصر مشتركة لتطبيق الجوال ولوحة الويب' },
      finalScreens: [
        { en: 'Final screen 01 · Mobile storefront & categories', ar: 'الشاشة النهائية ٠١ · واجهة المتجر والتصنيفات' },
        { en: 'Final screen 02 · Order chat thread', ar: 'الشاشة النهائية ٠٢ · محادثة الطلب' },
        { en: 'Final screen 03 · Expiry-tracking table view', ar: 'الشاشة النهائية ٠٣ · جدول تتبع الصلاحية' },
      ],
    },
  },
  'mixed-miles': {
    callouts: {
      pattern: {
        en: 'Community membership architecture connecting expats via local events, gatherings, and perks.',
        ar: 'هيكلة عضوية مجتمعية تربط المغتربين عبر الفعاليات المحلية واللقاءات وخصومات الأعضاء.',
      },
      structure: {
        en: 'MVP1 mobile app focused on discovery, event participation, and member discount redemption.',
        ar: 'تطبيق جوال للنسخة الأولية MVP1 يركّز على الاستكشاف والمشاركة في الفعاليات واستفادة الأعضاء من الخصومات.',
      },
      system: {
        en: 'Foundational design system with semantic color tokens, a defined type scale, and 11 core components.',
        ar: 'نظام تصميم تأسيسي يضم متغيّرات ألوان دلالية، ومقياس خطوط واضح، و١١ مكوّناً أساسياً.',
      },
    },
    theIdea: {
      en: 'A clean, token-driven MVP1 foundation so expats discover gatherings effortlessly and the product scales cleanly past launch.',
      ar: 'أساس MVP1 نظيف ومبني على المتغيّرات يتيح للمغتربين اكتشاف اللقاءات بسلاسة ويهيّئ المنتج للتوسّع بعد الإطلاق.',
    },
    sections: {
      context: [
        {
          en: 'Mixed Miles is a B2C community membership app designed for Mihsad Company across 1.5 months in 2026.',
          ar: 'Mixed Miles هو تطبيق عضوية مجتمعية B2C صُمّم لشركة Mihsad خلال شهر ونصف في ٢٠٢٦.',
        },
      ],
      research: [
        {
          en: 'Focusing on MVP1 scope meant prioritizing core member journeys—finding nearby events, joining gatherings, and accessing discounts—without feature bloat.',
          ar: 'التركيز على نطاق MVP1 عنى منح الأولوية لرحلات العضو الأساسية—اكتشاف الفعاليات القريبة والانضمام للقاءات والوصول للخصومات—دون تضخم في الميزات.',
        },
      ],
      approach: [
        {
          en: 'Alongside the mobile screens, I built the design system early using semantic color tokens, a consistent type scale, and 11 core reusable components.',
          ar: 'بالتوازي مع شاشات التطبيق، بنيت نظام التصميم مبكراً بمتغيّرات ألوان دلالية ومقياس خطوط متناسق و١١ مكوّناً أساسياً قابلاً لإعادة الاستخدام.',
        },
      ],
      solution: [
        {
          en: 'The MVP1 mobile experience balances event cards, gathering details, and member perks inside a cohesive component library.',
          ar: 'توازن تجربة MVP1 بين بطاقات الفعاليات وتفاصيل اللقاءات ومزايا الأعضاء ضمن مكتبة مكوّنات متماسكة.',
        },
      ],
      outcome: [
        {
          en: 'Design is currently being finalised prior to launch.',
          ar: 'التصميم حالياً في مرحلة اللمسات النهائية قبل الإطلاق.',
        },
      ],
      reflection: [
        {
          en: 'Keeping MVP1 disciplined around 11 core components gave engineering a clean, predictable starting point.',
          ar: 'إبقاء نطاق MVP1 منضبطاً حول ١١ مكوّناً أساسياً منح فريق التطوير نقطة انطلاق واضحة وقابلة للتنبؤ.',
        },
      ],
    },
    hasPerformanceMetrics: false,
    outcomeNotice: {
      en: 'No performance metrics reported. Design is being finalised and has not yet launched.',
      ar: 'لا توجد مؤشرات أداء منشورة. التصميم قيد اللمسات الأخيرة ولم يُطلق بعد.',
    },
    imageCaptions: {
      hero: { en: 'Hero frame · Mixed Miles MVP1 community membership app', ar: 'لقطة رئيسية · تطبيق Mixed Miles للعضوية المجتمعية' },
      problemOrBefore: { en: 'MVP1 scoping · Prioritising events, gatherings & member perks', ar: 'تحديد نطاق MVP1 · ترتيب أولويات الفعاليات واللقاءات والخصومات' },
      decision1: { en: 'Decision 01 · Local events & gathering discovery', ar: 'القرار ٠١ · استكشاف الفعاليات واللقاءات المحلية' },
      decision2: { en: 'Decision 02 · Member discount pass & redemption', ar: 'القرار ٠٢ · بطاقة خصومات الأعضاء وتفعيلها' },
      decision3: { en: 'Decision 03 · 11 core components & semantic tokens', ar: 'القرار ٠٣ · ١١ مكوّناً أساسياً ومتغيّرات لونية دلالية' },
      flow: { en: 'Member flow · Onboarding to event RSVP', ar: 'تدفق العضو · من التسجيل حتى تأكيد حضور الفعالية' },
      designSystem: { en: 'Design system · Semantic color tokens, type scale & 11 components', ar: 'نظام التصميم · متغيّرات الألوان ومقياس الخطوط و١١ مكوّناً' },
      finalScreens: [
        { en: 'Final screen 01 · Events feed', ar: 'الشاشة النهائية ٠١ · خلاصة الفعاليات' },
        { en: 'Final screen 02 · Gathering details', ar: 'الشاشة النهائية ٠٢ · تفاصيل اللقاء' },
        { en: 'Final screen 03 · Member perks directory', ar: 'الشاشة النهائية ٠٣ · دليل خصومات الأعضاء' },
      ],
    },
  },
  buyzo: {
    subtitle: {
      en: 'Designing a Connected Tender Management Experience',
      ar: 'تصميم تجربة متكاملة لإدارة المناقصات الإلكترونية',
    },
    metaOverrides: {
      business: { en: 'B2B Procurement / E-Tendering', ar: 'المشتريات والمناقصات الإلكترونية B2B' },
      role: { en: 'Product Designer', ar: 'مصممة منتجات رقمية' },
      platforms: { en: 'Web Platform & Mobile Application', ar: 'منصة ويب وتطبيق جوال' },
      scope: {
        en: 'Product UX/UI Design, User Flows, Interface Design, Design System',
        ar: 'تصميم تجربة وواجهة المنتج، تدفقات المستخدم، تصميم الواجهات، نظام التصميم',
      },
    },
    callouts: {
      pattern: {
        en: 'Connected multi-role e-tendering lifecycle spanning discovery, authoring, inquiry, payment, proposal submission, and award.',
        ar: 'دورة حياة مترابطة للمناقصات الإلكترونية متعددة الأدوار تشمل الاستكشاف والإنشاء والاستفسار والدفع وتقديم العروض والترسية.',
      },
      structure: {
        en: 'Role-separated web workspaces paired with a focused mobile companion app for suppliers and individuals.',
        ar: 'مساحات عمل ويب مفصولة حسب الدور مدعومة بتطبيق جوال مركّز للموردين والأفراد.',
      },
      system: {
        en: 'Reusable design tokens and cross-platform UI primitives built for dense tables, statuses, and guided multi-step flows.',
        ar: 'متغيّرات تصميم وعناصر قابلة لإعادة الاستخدام مصمّمة للجداول الكثيفة والحالات والتدفقات متعددة الخطوات.',
      },
    },
    theIdea: {
      en: 'A B2B e-tendering platform designed to connect issuing entities with suppliers through a structured digital journey — from tender discovery and participation to proposal submission, evaluation, and award.',
      ar: 'منصة مناقصات إلكترونية B2B مصمّمة لربط الجهات الطارحة بالموردين عبر رحلة رقمية منظّمة — من استكشاف المناقصة والمشاركة حتى تقديم العروض والتقييم والترسية.',
    },
    sections: {
      context: [
        {
          en: 'Buyzo brings issuing entities and suppliers together inside a single digital procurement ecosystem serving three primary user groups: organizations publishing tenders, supplier companies competing for opportunities, and individual professionals participating independently without a company account.',
          ar: 'تجمع منصة Buyzo الجهات الطارحة والموردين في منظومة مشتريات رقمية واحدة تخدم ثلاث فئات رئيسية من المستخدمين: المؤسسات التي تطرح المناقصات، وشركات الموردين المتنافسة على الفرص، والمتخصصين الأفراد المشاركين بشكل مستقل.',
        },
        {
          en: 'Rather than treating procurement as isolated forms, the platform structures every stage into a connected sequence spanning discovery, clarification, participation, compliant submission, evaluation, and timely updates across web and mobile.',
          ar: 'بدلاً من التعامل مع المشتريات كنماذج متفرقة، تنظّم المنصة كل مرحلة ضمن تسلسل مترابط يشمل الاستكشاف والتوضيح والمشاركة والتقديم المطابق والتقييم والتحديثات الفورية عبر الويب والجوال.',
        },
      ],
      research: [
        {
          en: 'Before designing screens, I mapped the distinct responsibilities, information needs, and decision checkpoints of every participant across the tender lifecycle to eliminate ambiguity between authoring and bidding.',
          ar: 'قبل تصميم الشاشات، قمت برسم المسؤوليات واحتياجات المعلومات ونقاط القرار لكل مشارك عبر دورة حياة المناقصة لإزالة اللبس بين مهام الطرح ومهام التنافس.',
        },
      ],
      approach: [
        {
          en: 'I approached Buyzo as a multi-role product ecosystem rather than a collection of independent screens. The design decisions focused on simplifying complex workflows, making important information easier to understand, and ensuring that actions remained contextual to each stage of the process.',
          ar: 'تعاملت مع Buyzo كمنظومة منتج متعددة الأدوار وليس كمجموعة شاشات مستقلة. ركّزت قرارات التصميم على تبسيط التدفقات المعقّدة وجعل المعلومات المهمة أسهل للفهم وضمان بقاء الإجراءات مرتبطة بسياق كل مرحلة.',
        },
      ],
      solution: [
        {
          en: 'A connected web and mobile experience: the web platform anchors complex tender authoring, compliance submissions, and proposal evaluation, while the mobile application keeps suppliers informed with discovery, quick inquiries, and deadline alerts.',
          ar: 'تجربة ويب وجوال مترابطة: تحتضن منصة الويب مهام إنشاء المناقصات وتقديم الملفات وتقييم العروض، بينما يُبقي تطبيق الجوال الموردين على اطلاع عبر الاستكشاف والاستفسارات السريعة وتنبيهات المواعيد النهائية.',
        },
      ],
      outcome: [
        {
          en: 'The resulting experience replaces fragmented manual coordination with a clear, role-aware digital tender lifecycle designed for speed, transparency, and procurement compliance.',
          ar: 'تستبدل التجربة الناتجة التنسيق اليدوي المتفرّق بدورة حياة رقمية واضحة قائمة على الأدوار ومصمّمة للسرعة والشفافية والامتثال.',
        },
      ],
      reflection: [
        {
          en: 'Designing Buyzo reinforced that complex B2B workflows rarely fail because a single button is hidden — they fail when too many roles, requirements, and lifecycle states compete for attention on the same screen.',
          ar: 'أكّد تصميم Buyzo أن تدفقات B2B المعقّدة لا تفشل غالباً بسبب زر واحد مخفي، بل عندما تتنافس عدة أدوار ومتطلبات وحالات على انتباه المستخدم في الشاشة نفسها.',
        },
        {
          en: 'Separating entity authoring from supplier participation, introducing reviewable AI-assisted extraction instead of opaque automation, and anchoring status and deadlines everywhere made a dense multi-platform system feel approachable and trustworthy.',
          ar: 'إن فصل مهام الجهات الطارحة عن مشاركة الموردين، وتقديم الاستخراج بالذكاء الاصطناعي بشكل قابل للمراجعة بدلاً من الأتمتة المبهمة، وتثبيت الحالات والمواعيد في كل شاشة جعل نظاماً كثيفاً متعدد المنصات يبدو واضحاً وموثوقاً.',
        },
      ],
    },
    hasPerformanceMetrics: false,
    outcomeNotice: {
      en: 'These are intended product benefits based on the designed experience, not measured post-launch results.',
      ar: 'هذه فوائد منتج مستهدفة مبنية على التجربة المصمّمة، وليست نتائج مقيسة بعد الإطلاق.',
    },
    imageCaptions: {
      hero: {
        en: 'Hero frame · Buyzo (Web Platform & Mobile App)',
        ar: 'لقطة رئيسية · Buyzo (منصة الويب وتطبيق الجوال)',
      },
      problemOrBefore: {
        en: 'Problem framing · Buyzo multi-role scope and tender ecosystem',
        ar: 'تأطير المشكلة · نطاق Buyzo متعدد الأدوار ومنظومة المناقصات',
      },
      decision1: {
        en: 'Decision 01 · Role-based product architecture',
        ar: 'القرار ٠١ · معمارية منتج قائمة على الأدوار',
      },
      decision2: {
        en: 'Decision 02 · Structured tender information & status visibility',
        ar: 'القرار ٠٢ · هيكلة بيانات المناقصة ووضوح الحالات',
      },
      decision3: {
        en: 'Decision 03 · AI-assisted tender creation & proposal submission',
        ar: 'القرار ٠٣ · إنشاء المناقصات بالذكاء الاصطناعي وتقديم العروض',
      },
      flow: {
        en: 'User flow · End-to-end tender lifecycle across web and mobile',
        ar: 'تدفق المستخدم · دورة حياة المناقصة الكاملة عبر الويب والجوال',
      },
      designSystem: {
        en: 'Design system · Reusable tokens and multi-platform UI primitives',
        ar: 'نظام التصميم · المتغيّرات والعناصر القابلة لإعادة الاستخدام متعددة المنصات',
      },
      finalScreens: [
        {
          en: 'Final screen 01 · Buyzo web tender discovery & details',
          ar: 'الشاشة النهائية ٠١ · استكشاف المناقصات وتفاصيلها على الويب',
        },
        {
          en: 'Final screen 02 · AI-assisted tender creation & evaluation workspace',
          ar: 'الشاشة النهائية ٠٢ · مساحة إنشاء المناقصات بالذكاء الاصطناعي والتقييم',
        },
        {
          en: 'Final screen 03 · Buyzo supplier mobile application',
          ar: 'الشاشة النهائية ٠٣ · تطبيق الموردين للجوال',
        },
      ],
    },
  },
};

export function getCaseStudyContent(project: ProjectItem): CaseStudyContent {
  if (detailedCaseStudies[project.slug]) {
    return detailedCaseStudies[project.slug];
  }

  const industryAr = localizeField(project.industry, projectIndustryAr, 'ar');
  const roleAr = localizeField(project.role, projectRoleAr, 'ar');
  const statusAr = localizeField(project.status, projectStatusAr, 'ar');
  const clientAr = localizeField(project.client, projectClientAr, 'ar');
  const durationTextEn = project.duration ? ` over ${project.duration}` : '';
  const durationTextAr = project.duration ? ` خلال مدة ${project.duration}` : '';

  return {
    callouts: {
      pattern: {
        en: `${project.business} workflow tailored for ${project.industry.toLowerCase()}.`,
        ar: `تدفق عمل ${project.business} مصمّم خصيصاً لمجال ${industryAr}.`,
      },
      structure: {
        en: `Designed at ${project.company} (${project.year}) with clear role and information hierarchy.`,
        ar: `صُمّم في ${project.company} (${project.year}) بهيكل واضح للمعلومات والأدوار.`,
      },
      system: {
        en: `Role: ${project.role}. Status: ${project.status}.`,
        ar: `الدور: ${roleAr}. الحالة: ${statusAr}.`,
      },
    },
    theIdea: {
      en: project.oneLiner.en,
      ar: project.oneLiner.ar,
    },
    sections: {
      context: [
        {
          en: `${project.title} is a ${project.business} ${project.industry.toLowerCase()} project for ${project.client}, designed during my work with ${project.company} in ${project.year}${durationTextEn}.`,
          ar: `${project.title} هو مشروع في مجال ${industryAr} (${project.business}) لصالح ${clientAr}، صُمّم خلال عملي مع ${project.company} في ${project.year}${durationTextAr}.`,
        },
        {
          en: project.oneLiner.en,
          ar: project.oneLiner.ar,
        },
      ],
      research: [
        {
          en: `Working as ${project.role}, the discovery phase focused on structuring user journeys, content clarity, and domain requirements for ${project.industry.toLowerCase()}.`,
          ar: `بصفتي ${roleAr}، ركّزت مرحلة الاستكشاف على هيكلة رحلات المستخدم ووضوح المحتوى ومتطلبات مجال ${industryAr}.`,
        },
      ],
      approach: [
        {
          en: `Full written narrative for ${project.title} is being prepared from the project documentation. Every structural decision followed a clear hierarchy before visual styling.`,
          ar: `التفاصيل السردية الكاملة لمشروع ${project.title} قيد الإعداد من وثائق المشروع. اعتمدت كل خطوة تصميمية على وضوح الهيكل قبل التفاصيل البصرية.`,
        },
      ],
      solution: [
        {
          en: `Delivered end-to-end interface architecture covering key workflows for ${project.title} (${project.business}).`,
          ar: `تم تسليم معمارية الواجهات الكاملة التي تغطي التدفقات الأساسية لمشروع ${project.title} (${project.business}).`,
        },
      ],
      outcome: [
        {
          en: `Current status: ${project.status}.`,
          ar: `الحالة الحالية: ${statusAr}.`,
        },
      ],
      reflection: [
        {
          en: `Clear structure and reusable system decisions kept ${project.title} consistent across screens and handoff deliverables.`,
          ar: `ساعدت البنية الواضحة وقرارات النظام القابلة لإعادة الاستخدام على اتساق مشروع ${project.title} عبر الشاشات والتسليم.`,
        },
      ],
    },
    hasPerformanceMetrics: false,
    outcomeNotice: {
      en: 'No performance metrics reported. Only verified project metadata and status are presented.',
      ar: 'لا توجد مؤشرات أداء منشورة. تُعرض هنا فقط البيانات والحالة الموثّقة للمشروع.',
    },
    imageCaptions: {
      hero: { en: `Hero frame · ${project.title} (${project.industry})`, ar: `لقطة رئيسية · ${project.title} (${industryAr})` },
      problemOrBefore: { en: `Problem framing · ${project.title} scope and user structure`, ar: `تأطير المشكلة · نطاق ${project.title} وبنية المستخدمين` },
      decision1: { en: `Decision 01 · Primary workflow architecture`, ar: `القرار ٠١ · معمارية التدفق الأساسي` },
      decision2: { en: `Decision 02 · Information hierarchy and navigation`, ar: `القرار ٠٢ · تسلسل المعلومات والتنقل` },
      decision3: { en: `Decision 03 · Component consistency across states`, ar: `القرار ٠٣ · اتساق المكوّنات عبر الحالات` },
      flow: { en: `User flow · Core ${project.title} journeys`, ar: `تدفق المستخدم · الرحلات الأساسية في ${project.title}` },
      designSystem: { en: `Design system · Reusable tokens and UI primitives`, ar: `نظام التصميم · المتغيّرات والعناصر القابلة لإعادة الاستخدام` },
      finalScreens: [
        { en: `Final screen 01 · ${project.title} primary view`, ar: `الشاشة النهائية ٠١ · الواجهة الرئيسية لـ ${project.title}` },
        { en: `Final screen 02 · ${project.title} detail workflow`, ar: `الشاشة النهائية ٠٢ · مسار التفاصيل في ${project.title}` },
        { en: `Final screen 03 · ${project.title} responsive state`, ar: `الشاشة النهائية ٠٣ · الحالة المتجاوبة لـ ${project.title}` },
      ],
    },
  };
}

export const bstring = (val: BilingualString, locale: Locale): string => val[locale];
